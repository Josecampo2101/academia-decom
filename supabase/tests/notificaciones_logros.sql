-- T64: avisos de logros (lección, entrega, calificación, evaluación, curso, nivel, Escuela e insignias).
-- Autocontenido: crea datos de prueba dentro de una transacción y la revierte. SOLO Staging.
-- Uso: psql "$STAGING_URL" -v ON_ERROR_STOP=1 -f supabase/tests/notificaciones_logros.sql
begin;

-- Ejecuta una consulta (que devuelve un solo valor) como un usuario concreto; devuelve el valor como texto.
-- Si falla, devuelve 'ERROR: <mensaje>'.
create or replace function pg_temp.como(uid text, consulta text) returns text language plpgsql as $f$
declare r text;
begin
  execute 'set local role authenticated';
  perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, true);
  begin
    execute consulta into r;
  exception when others then
    execute 'reset role';
    return 'ERROR: ' || sqlerrm;
  end;
  execute 'reset role';
  return r;
end $f$;

do $$
declare
  fails text[] := '{}'; total int := 0;
  d uuid; cg uuid; prog uuid; crs uuid; modl uuid; l1 uuid; l2 uuid; act uuid; exam uuid; enr uuid; asg uuid; sid uuid;
  u_coord text := gen_random_uuid()::text; u_est text := gen_random_uuid()::text; u_otro text := gen_random_uuid()::text;
  r record; v text;
begin
  -- ===== Datos de prueba =====
  insert into public.districts(name,code) values ('N-D','N64') returning id into d;
  insert into public.congregations(district_id,name,code) values (d,'N-C','N64A') returning id into cg;
  for r in select * from (values (u_coord,'district_coordinator',null::uuid),(u_est,'member',cg),(u_otro,'member',cg)) t(uid,rk,cid) loop
    insert into auth.users(instance_id,id,aud,role,email,raw_user_meta_data,created_at,updated_at)
    values('00000000-0000-0000-0000-000000000000',r.uid::uuid,'authenticated','authenticated',r.uid||'@prueba.test',jsonb_build_object('full_name','Aviso '||r.rk),now(),now());
    insert into public.user_role_assignments(user_id,role_id,district_id,congregation_id)
      select r.uid::uuid, id, d, r.cid from public.roles where role_key=r.rk;
    -- Integrante activo (requisito para entregar). Va antes de crear cursos para no matricular solo.
    if r.rk = 'member' then insert into public.memberships(user_id,congregation_id,member_status) values (r.uid::uuid,cg,'active'); end if;
  end loop;

  alter table public.academic_programs disable trigger user; alter table public.courses disable trigger user;
  alter table public.course_modules disable trigger user; alter table public.lessons disable trigger user;
  alter table public.academic_activities disable trigger user; alter table public.academic_assessments disable trigger user;
  insert into public.academic_programs(district_id,code,title,status,published_at) values (d,'AVI','Programa de avisos','published',now()) returning id into prog;
  insert into public.courses(district_id,program_id,code,title,level,status,sort_order,published_at)
    values (d,prog,'AVI-101','Curso de avisos','Nivel I · Prueba de avisos','published',1,now()) returning id into crs;
  insert into public.course_modules(district_id,course_id,title,status,sort_order,published_at) values (d,crs,'Unidad 1','published',1,now()) returning id into modl;
  insert into public.lessons(district_id,module_id,title,status,sort_order,published_at) values (d,modl,'Primera clase','published',1,now()) returning id into l1;
  insert into public.lessons(district_id,module_id,title,status,sort_order,published_at) values (d,modl,'Segunda clase','published',2,now()) returning id into l2;
  insert into public.academic_activities(district_id,course_id,module_id,lesson_id,title,instructions,response_type,total_points,max_attempts,due_at,status,published_at,created_by)
    values (d,crs,modl,l1,'Guion de anuncio','Instrucciones de prueba: escribe un guion breve para comprobar los avisos de entrega y calificación.','text',100,3,now()+interval '2 days','published',now(),u_coord::uuid) returning id into act;
  insert into public.academic_assessments(district_id,course_id,title,assessment_type,status,passing_score,max_attempts,published_at,created_by)
    values (d,crs,'Evaluación de avisos','final','published',60,3,now(),u_coord::uuid) returning id into exam;
  alter table public.academic_programs enable trigger user; alter table public.courses enable trigger user;
  alter table public.course_modules enable trigger user; alter table public.lessons enable trigger user;
  alter table public.academic_activities enable trigger user; alter table public.academic_assessments enable trigger user;

  insert into public.course_enrollments(district_id,course_id,user_id,status) values (d,crs,u_est::uuid,'active') returning id into enr;
  select id into asg from public.academic_activity_assignments where enrollment_id=enr;

  create temp table _t(paso text, actual text, esperado text) on commit drop;

  -- 1) Primera lección: aviso de lección + primera insignia.
  perform pg_temp.como(u_est, format(
    'insert into public.lesson_progress(enrollment_id,lesson_id,status,completed_at) values (%L,%L,''completed'',now()) returning ''x''', enr, l1));
  insert into _t values ('lección 1: aviso de lección terminada',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and kind='lesson_completed'), '1');
  insert into _t values ('lección 1: el texto nombra la lección',
    (select (body like '%Primera clase%AVI-101%')::text from public.student_notifications where user_id=u_est::uuid and kind='lesson_completed'), 'true');
  insert into _t values ('lección 1: la insignia se otorga sola',
    (select count(*)::text from public.student_badges where user_id=u_est::uuid and badge_id='first-lesson'), '1');
  insert into _t values ('lección 1: aviso de primera insignia',
    (select title from public.student_notifications where user_id=u_est::uuid and kind='badge_earned' and payload->>'badge_id'='first-lesson'), '¡Ganaste tu primera insignia!');
  insert into _t values ('lección 1: todavía no avisa que leyó todo el curso',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and kind='course_lessons_done'), '0');

  -- 2) Repetir la misma lección no duplica avisos.
  perform pg_temp.como(u_est, format(
    'update public.lesson_progress set status=''completed'', completed_at=now() where enrollment_id=%L and lesson_id=%L returning ''x''', enr, l1));
  insert into _t values ('repetir la lección no duplica el aviso',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and kind='lesson_completed'), '1');

  -- 3) Última lección: aviso de "leíste todo" con enlace a evaluaciones.
  perform pg_temp.como(u_est, format(
    'insert into public.lesson_progress(enrollment_id,lesson_id,status,completed_at) values (%L,%L,''completed'',now()) returning ''x''', enr, l2));
  insert into _t values ('lección 2: segundo aviso de lección',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and kind='lesson_completed'), '2');
  insert into _t values ('última lección: avisa que ya puede presentar la evaluación',
    (select link from public.student_notifications where user_id=u_est::uuid and kind='course_lessons_done'), '/dashboard/estudiante/evaluaciones');

  -- 4) Entrega de actividad: aviso de entrega + insignia de primera entrega.
  v := pg_temp.como(u_est, format('select public.start_academic_activity_submission(%L)::text', asg));
  sid := v::uuid;
  execute 'set local role authenticated'; perform set_config('request.jwt.claims', json_build_object('sub',u_est,'role','authenticated')::text, true);
  update public.academic_activity_submissions set response_text='Mi guion de prueba' where id=sid;
  perform public.submit_academic_activity_submission(sid);
  execute 'reset role';
  insert into _t values ('entrega: aviso de actividad entregada',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and kind='activity_submitted'), '1');
  insert into _t values ('entrega: la insignia de primera entrega se otorga sola',
    (select count(*)::text from public.student_badges where user_id=u_est::uuid and badge_id='first-delivery'), '1');
  insert into _t values ('entrega: la segunda insignia dice "nueva", no "primera"',
    (select title from public.student_notifications where user_id=u_est::uuid and kind='badge_earned' and payload->>'badge_id'='first-delivery'), '¡Ganaste una nueva insignia!');

  -- 5) La coordinación califica: aviso con la nota sobre 5,0 (85/100 = 4,3).
  perform pg_temp.como(u_coord, format('select public.review_academic_activity_submission(%L,85,''Buen trabajo'',''graded'',''[]''::jsonb)::text', sid));
  insert into _t values ('calificación: aviso con la nota sobre 5,0',
    (select body from public.student_notifications where user_id=u_est::uuid and kind='activity_graded'), '«Guion de anuncio» recibió 4,3 sobre 5,0.');

  -- 6) Evaluación aprobada (84 % = 4,2).
  insert into public.academic_assessment_attempts(assessment_id,enrollment_id,district_id,user_id,attempt_number,status,objective_earned,total_possible,manual_pending,score_percent,passed,submitted_at,graded_at)
    values (exam,enr,d,u_est::uuid,1,'graded',84,100,0,84,true,now(),now());
  insert into _t values ('evaluación: aviso de aprobada con nota',
    (select body from public.student_notifications where user_id=u_est::uuid and kind='assessment_passed'), 'Obtuviste 4,2 sobre 5,0 en la evaluación de AVI-101.');
  insert into _t values ('evaluación: insignia de evaluación superada',
    (select count(*)::text from public.student_badges where user_id=u_est::uuid and badge_id='first-assessment'), '1');

  -- 7) Curso completo: aviso de curso, de nivel y de Escuela (el programa de prueba tiene un solo curso).
  update public.course_enrollments set status='completed', completed_at=now() where id=enr;
  insert into _t values ('curso: aviso de curso completado',
    (select title from public.student_notifications where user_id=u_est::uuid and kind='course_completed'), '¡Completaste AVI-101!');
  insert into _t values ('nivel: aviso de nivel completado',
    (select title from public.student_notifications where user_id=u_est::uuid and kind='level_completed'), '¡Completaste el Nivel I!');
  insert into _t values ('escuela: aviso de Escuela completa',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and kind='program_completed'), '1');
  insert into _t values ('curso: insignia de curso completado',
    (select count(*)::text from public.student_badges where user_id=u_est::uuid and badge_id='course-complete'), '1');

  -- 8) Permisos: cada quien ve solo lo suyo; nadie crea, edita ni borra avisos a mano.
  insert into _t values ('el estudiante ve sus avisos',
    pg_temp.como(u_est, 'select (count(*) > 0)::text from public.student_notifications'), 'true');
  insert into _t values ('otra persona no ve avisos ajenos',
    pg_temp.como(u_otro, 'select count(*)::text from public.student_notifications'), '0');
  insert into _t values ('la coordinación no ve avisos del estudiante',
    pg_temp.como(u_coord, 'select count(*)::text from public.student_notifications'), '0');
  insert into _t values ('el estudiante no crea avisos a mano',
    case when pg_temp.como(u_est, 'insert into public.student_notifications(user_id,kind,title,dedupe_key) values (auth.uid(),''badge_earned'',''Falso'',''x'') returning ''x''') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('el estudiante no edita avisos directamente',
    case when pg_temp.como(u_est, 'update public.student_notifications set title=''Cambiado'' returning ''x''') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('el estudiante no borra avisos',
    case when pg_temp.como(u_est, 'delete from public.student_notifications returning ''x''') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('los avisos siguen intactos tras los intentos',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and title='Cambiado'), '0');

  -- 9) Marcar como vistos y leídos (solo los propios).
  insert into _t values ('otra persona no marca avisos ajenos',
    pg_temp.como(u_otro, 'select public.mark_my_notifications_read()::text'), '0');
  insert into _t values ('marcar vistos devuelve cuántos cambió',
    pg_temp.como(u_est, 'select (public.mark_my_notifications_shown() > 0)::text'), 'true');
  insert into _t values ('después de verlos no quedan pendientes de mostrar',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and shown_at is null), '0');
  insert into _t values ('siguen sin leer en la campana',
    (select (count(*) > 0)::text from public.student_notifications where user_id=u_est::uuid and read_at is null), 'true');
  perform pg_temp.como(u_est, 'select public.mark_my_notifications_read()::text');
  insert into _t values ('marcar todo leído deja la campana en cero',
    (select count(*)::text from public.student_notifications where user_id=u_est::uuid and read_at is null), '0');
  insert into _t values ('visitante sin sesión no marca avisos',
    (select case when has_function_privilege('anon','public.mark_my_notifications_read(uuid[])','execute') then 'PERMITIDO' else 'bloqueado' end), 'bloqueado');
  insert into _t values ('nadie llama directamente a la función interna de avisos',
    (select case when has_function_privilege('authenticated','private.notify_student(uuid,text,text,text,text,jsonb,text)','execute') then 'PERMITIDO' else 'bloqueado' end), 'bloqueado');

  for r in select * from _t loop
    total := total + 1;
    if r.actual is distinct from r.esperado then
      fails := array_append(fails, format('%s: esperado %s, obtenido %s', r.paso, r.esperado, r.actual));
    end if;
  end loop;
  if array_length(fails,1) > 0 then
    raise exception E'AVISOS DE LOGROS FALLIDO (% de %):\n%', array_length(fails,1), total, array_to_string(fails, E'\n');
  end if;
  raise notice 'Avisos de logros OK: % comprobaciones', total;
end $$;

rollback;
