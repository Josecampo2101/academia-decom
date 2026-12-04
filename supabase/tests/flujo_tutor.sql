-- Flujo de punta a punta del tutor (T15-T19): entrega -> bandeja -> pedir cambios -> reenvío -> nota.
-- Autocontenido: crea datos de prueba dentro de una transacción y la revierte. SOLO Staging.
-- Uso: psql "$STAGING_URL" -v ON_ERROR_STOP=1 -f supabase/tests/flujo_tutor.sql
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

-- Igual que "como", pero como visitante sin sesión (rol anon).
create or replace function pg_temp.visitante(consulta text) returns text language plpgsql as $f$
declare r text;
begin
  execute 'set local role anon';
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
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
  d uuid; cg uuid; prog uuid; crs uuid; modl uuid; lsn uuid; act uuid; enr uuid; asg uuid; sid uuid;
  u_coord text := gen_random_uuid()::text; u_tut text := gen_random_uuid()::text;
  u_tut2 text := gen_random_uuid()::text; u_est text := gen_random_uuid()::text;
  r record; v text;
begin
  -- ===== Datos de prueba =====
  insert into public.districts(name,code) values ('F-D','F34') returning id into d;
  insert into public.congregations(district_id,name,code) values (d,'F-C','F34A') returning id into cg;
  for r in select * from (values (u_coord,'district_coordinator',null::uuid),(u_tut,'tutor',null),(u_tut2,'tutor',null),(u_est,'member',cg)) t(uid,rk,cid) loop
    insert into auth.users(instance_id,id,aud,role,email,raw_user_meta_data,created_at,updated_at)
    values('00000000-0000-0000-0000-000000000000',r.uid::uuid,'authenticated','authenticated',r.uid||'@prueba.test',jsonb_build_object('full_name','Flujo '||r.rk),now(),now());
    insert into public.user_role_assignments(user_id,role_id,district_id,congregation_id)
      select r.uid::uuid, id, d, r.cid from public.roles where role_key=r.rk;
    if r.rk = 'member' then insert into public.memberships(user_id,congregation_id,member_status) values (r.uid::uuid,cg,'active'); end if;
  end loop;
  update public.profiles set phone='+57 300 000 0000' where id in (u_coord::uuid,u_tut::uuid,u_tut2::uuid,u_est::uuid);

  alter table public.academic_programs disable trigger user; alter table public.courses disable trigger user;
  alter table public.course_modules disable trigger user; alter table public.lessons disable trigger user;
  alter table public.academic_activities disable trigger user;
  insert into public.academic_programs(district_id,code,title,status,published_at) values (d,'FLU','Programa de flujo','published',now()) returning id into prog;
  insert into public.courses(district_id,program_id,code,title,status,published_at) values (d,prog,'FLU1','Curso de flujo','published',now()) returning id into crs;
  insert into public.course_modules(district_id,course_id,title,status,published_at) values (d,crs,'Modulo de flujo','published',now()) returning id into modl;
  insert into public.lessons(district_id,module_id,title,status,published_at) values (d,modl,'Leccion de flujo','published',now()) returning id into lsn;
  insert into public.academic_activities(district_id,course_id,module_id,lesson_id,title,instructions,response_type,total_points,max_attempts,due_at,status,published_at,created_by)
    values (d,crs,modl,lsn,'Actividad de flujo','Instrucciones de prueba: escribe una respuesta breve sobre la leccion para comprobar el flujo completo.','text',100,3,now()+interval '2 days','published',now(),u_coord::uuid) returning id into act;
  insert into public.course_enrollments(district_id,course_id,user_id,status) values (d,crs,u_est::uuid,'active') returning id into enr;
  select id into asg from public.academic_activity_assignments where enrollment_id=enr;
  insert into public.academic_course_tutor_assignments(district_id,course_id,tutor_user_id,assigned_by,status) values (d,crs,u_tut::uuid,u_coord::uuid,'active');

  create temp table _t(paso text, actual text, esperado text) on commit drop;

  -- Migración 16: el coordinador de distrito revisa sin asignación por curso.
  insert into _t values ('M16 el coordinador ve a los inscritos de su distrito sin asignación',
    pg_temp.como(u_coord, 'select count(*)::text from public.get_tutor_course_roster()'), '1');
  insert into _t values ('M16 un tutor sin asignación a ese curso no ve inscritos',
    pg_temp.como(u_tut2, 'select count(*)::text from public.get_tutor_course_roster()'), '0');
  insert into _t values ('M16 el tutor asignado (vía heredada) sigue viendo inscritos',
    pg_temp.como(u_tut, 'select count(*)::text from public.get_tutor_course_roster()'), '1');
  insert into _t values ('M16 el estudiante no ve la lista de revisión',
    pg_temp.como(u_est, 'select count(*)::text from public.get_tutor_course_roster()'), '0');
  insert into _t values ('M16 el coordinador abre la ficha del estudiante',
    pg_temp.como(u_coord, format('select (public.get_tutor_student_academic_detail(%L)->''student''->>''name'') is not null', u_est::uuid)), 'true');
  insert into _t values ('M16 el estudiante no abre la ficha de revisión',
    case when pg_temp.como(u_est, format('select public.get_tutor_student_academic_detail(%L)::text', u_est::uuid)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('M16 el tutor sin asignación no abre la ficha',
    case when pg_temp.como(u_tut2, format('select public.get_tutor_student_academic_detail(%L)::text', u_est::uuid)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('M16 el coordinador deja una nota',
    case when pg_temp.como(u_coord, format('select public.add_tutor_student_note(%L,%L)::text', enr, 'Nota del coordinador')) like 'ERROR:%' then 'FALLO' else 'ok' end, 'ok');
  insert into _t values ('M16 el coordinador lee la nota',
    pg_temp.como(u_coord, format('select jsonb_array_length(public.get_tutor_student_notes(%L))::text', u_est::uuid)), '1');
  insert into _t values ('M16 el tutor sin asignación no deja notas',
    case when pg_temp.como(u_tut2, format('select public.add_tutor_student_note(%L,%L)::text', enr, 'No debe')) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('M16 el coordinador lee las claves de examen',
    case when pg_temp.como(u_coord, format('select public.get_course_assessment_answer_keys(%L)::text', crs)) like 'ERROR:%' then 'FALLO' else 'ok' end, 'ok');

  -- T16: el estudiante entrega y la entrega aparece en la bandeja del tutor.
  v := pg_temp.como(u_est, format('select public.start_academic_activity_submission(%L)::text', asg));
  sid := v::uuid;
  perform pg_temp.como(u_est, format('select count(*)::text from (select 1 from public.academic_activity_submissions where id=%L for update) x', sid));
  execute 'set local role authenticated'; perform set_config('request.jwt.claims', json_build_object('sub',u_est,'role','authenticated')::text, true);
  update public.academic_activity_submissions set response_text='Primera respuesta' where id=sid;
  perform public.submit_academic_activity_submission(sid);
  execute 'reset role';
  insert into _t values ('estudiante: entrega enviada', (select status from public.academic_activity_submissions where id=sid), 'submitted');
  insert into _t values ('T16 tutor asignado ve la entrega', pg_temp.como(u_tut,'select count(*)::text from public.academic_activity_submissions'), '1');
  insert into _t values ('T16 tutor sin curso no la ve', pg_temp.como(u_tut2,'select count(*)::text from public.academic_activity_submissions'), '0');
  insert into _t values ('T15 tutor asignado ve al estudiante en su lista', pg_temp.como(u_tut,'select count(*)::text from public.get_tutor_course_roster()'), '1');
  insert into _t values ('T15 tutor sin curso: lista vacía', pg_temp.como(u_tut2,'select count(*)::text from public.get_tutor_course_roster()'), '0');

  -- T17: un tutor sin curso no puede calificar.
  insert into _t values ('T17 tutor sin curso no califica',
    case when pg_temp.como(u_tut2, format('select public.review_academic_activity_submission(%L,80,''x'',''graded'',''[]''::jsonb)::text', sid)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  -- T17/T19: pedir cambios exige comentario.
  insert into _t values ('T19 pedir cambios sin comentario se rechaza',
    case when pg_temp.como(u_tut, format('select public.review_academic_activity_submission(%L,null,'''',''changes_requested'',''[]''::jsonb)::text', sid)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  -- T19: pedir cambios con comentario.
  perform pg_temp.como(u_tut, format('select public.review_academic_activity_submission(%L,null,''Falta detalle'',''changes_requested'',''[]''::jsonb)::text', sid));
  insert into _t values ('T19 estado: cambios solicitados', (select status from public.academic_activity_submissions where id=sid), 'changes_requested');
  insert into _t values ('T19 estudiante ve el comentario', pg_temp.como(u_est, format('select feedback from public.academic_activity_submissions where id=%L', sid)), 'Falta detalle');
  -- T19: el estudiante reabre y reenvía.
  perform pg_temp.como(u_est, format('select public.reopen_academic_activity_submission(%L)::text', sid));
  insert into _t values ('T19 reabrir: vuelve a borrador', (select status from public.academic_activity_submissions where id=sid), 'draft');
  execute 'set local role authenticated'; perform set_config('request.jwt.claims', json_build_object('sub',u_est,'role','authenticated')::text, true);
  update public.academic_activity_submissions set response_text='Respuesta corregida' where id=sid;
  perform public.submit_academic_activity_submission(sid);
  execute 'reset role';
  insert into _t values ('T19 reenviado', (select status from public.academic_activity_submissions where id=sid), 'submitted');
  insert into _t values ('T19 historial conserva la revisión anterior', (select count(*)::text from public.academic_activity_submission_reviews where submission_id=sid), '1');
  -- T17: el estudiante no puede calificarse; el tutor califica y el estudiante ve nota y comentario.
  insert into _t values ('T17 estudiante no se califica',
    case when pg_temp.como(u_est, format('select public.review_academic_activity_submission(%L,100,''x'',''graded'',''[]''::jsonb)::text', sid)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('T17 nota fuera de rango se rechaza',
    case when pg_temp.como(u_tut, format('select public.review_academic_activity_submission(%L,101,''x'',''graded'',''[]''::jsonb)::text', sid)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  perform pg_temp.como(u_tut, format('select public.review_academic_activity_submission(%L,85,''Buen trabajo'',''graded'',''[]''::jsonb)::text', sid));
  insert into _t values ('T17 estado: calificada', (select status from public.academic_activity_submissions where id=sid), 'graded');
  insert into _t values ('T17 estudiante ve la nota', pg_temp.como(u_est, format('select awarded_points::text from public.academic_activity_submissions where id=%L', sid)), '85.00');
  insert into _t values ('T17 estudiante ve el comentario final', pg_temp.como(u_est, format('select feedback from public.academic_activity_submissions where id=%L', sid)), 'Buen trabajo');
  insert into _t values ('T19 historial: dos revisiones', (select count(*)::text from public.academic_activity_submission_reviews where submission_id=sid), '2');
  -- Una entrega ya calificada no se puede reabrir.
  insert into _t values ('estudiante no reabre una entrega calificada',
    case when pg_temp.como(u_est, format('select public.reopen_academic_activity_submission(%L)::text', sid)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');

  -- T29: insignias guardadas con fecha; el servidor verifica el progreso real (no se confía en el navegador).
  insert into _t values ('T29 sincronizar otorga la insignia de primera entrega', pg_temp.como(u_est,'select public.sync_my_badges()::text'), '1');
  insert into _t values ('T29 sincronizar de nuevo no duplica', pg_temp.como(u_est,'select public.sync_my_badges()::text'), '0');
  insert into _t values ('T29 el estudiante ve su insignia', pg_temp.como(u_est,'select count(*)::text from public.student_badges'), '1');
  insert into _t values ('T29 otra persona no ve insignias ajenas', pg_temp.como(u_tut,'select count(*)::text from public.student_badges'), '0');
  insert into _t values ('T29 no se pueden crear insignias a mano',
    case when pg_temp.como(u_est,'insert into public.student_badges(user_id,badge_id,metric_value) values (auth.uid(),''streak-21'',21) returning ''x''') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  v := 'PERMITIDO';
  begin update public.student_badges set metric_value = 99; exception when others then v := 'bloqueado'; end;
  insert into _t values ('T29 una insignia obtenida no se modifica', v, 'bloqueado');

  insert into _t values ('T29 visitante sin sesion no sincroniza', (select case when has_function_privilege('anon','public.sync_my_badges()','execute') then 'PERMITIDO' else 'bloqueado' end), 'bloqueado');

  -- T31: certificados (PROVISIONAL hasta T30): solo quien gestiona el distrito emite; curso completado; código único; revocación.
  insert into _t values ('T31 no se certifica un curso sin completar', case when pg_temp.como(u_coord, format('select public.issue_certificate(%L)::text', enr)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  update public.course_enrollments set status = 'completed', completed_at = now() where id = enr;
  insert into _t values ('T31 el estudiante no se autocertifica', case when pg_temp.como(u_est, format('select public.issue_certificate(%L)::text', enr)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('T31 el tutor no emite certificados', case when pg_temp.como(u_tut, format('select public.issue_certificate(%L)::text', enr)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('T31 el coordinador emite el certificado', case when pg_temp.como(u_coord, format('select public.issue_certificate(%L)::text', enr)) like 'ERROR:%' then 'ERROR' else 'emitido' end, 'emitido');
  insert into _t values ('T31 no se emite dos veces', case when pg_temp.como(u_coord, format('select public.issue_certificate(%L)::text', enr)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('T31 el codigo tiene 16 caracteres', (select length(code)::text from public.certificates where enrollment_id = enr), '16');
  -- T32: verificación pública por código (visitante sin sesión).
  insert into _t values ('T32 el visitante verifica un certificado vigente', pg_temp.visitante(format('select status from public.verify_certificate(%L)', (select code from public.certificates where enrollment_id = enr))), 'issued');
  insert into _t values ('T32 el codigo sirve en minusculas y con espacios', pg_temp.visitante(format('select status from public.verify_certificate(%L)', ' ' || lower((select code from public.certificates where enrollment_id = enr)) || ' ')), 'issued');
  insert into _t values ('T32 el nombre se muestra abreviado', pg_temp.visitante(format('select holder_name_masked from public.verify_certificate(%L)', (select code from public.certificates where enrollment_id = enr))), 'Flujo m.');
  insert into _t values ('T32 un codigo inexistente no devuelve nada', pg_temp.visitante('select count(*)::text from public.verify_certificate(''AAAAAAAAAAAAAAAA'')'), '0');
  insert into _t values ('T32 el visitante no lee la tabla de certificados', case when pg_temp.visitante('select count(*)::text from public.certificates') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('T31 el estudiante ve su certificado', pg_temp.como(u_est, 'select count(*)::text from public.certificates'), '1');
  insert into _t values ('T31 el otro tutor no ve certificados ajenos', pg_temp.como(u_tut2, 'select count(*)::text from public.certificates'), '0');
  insert into _t values ('T31 no se crean certificados a mano', case when pg_temp.como(u_coord, format('insert into public.certificates(enrollment_id,user_id,course_id,district_id,holder_name,course_title,issued_by) values (%L,%L,%L,%L,''x'',''x'',%L) returning ''x''', enr, u_est, crs, d, u_coord)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('T31 el estudiante no revoca', case when pg_temp.como(u_est, format('select public.revoke_certificate(%L,''quiero quitarlo'')::text', (select id from public.certificates where enrollment_id = enr))) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('T31 revocar exige motivo', case when pg_temp.como(u_coord, format('select public.revoke_certificate(%L,''no'')::text', (select id from public.certificates where enrollment_id = enr))) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  perform pg_temp.como(u_coord, format('select public.revoke_certificate(%L,''Emitido por error de prueba'')::text', (select id from public.certificates where enrollment_id = enr)));
  insert into _t values ('T31 el certificado queda revocado', (select status from public.certificates where enrollment_id = enr), 'revoked');
  insert into _t values ('T32 un certificado revocado se ve como revocado', pg_temp.visitante(format('select status from public.verify_certificate(%L)', (select code from public.certificates where enrollment_id = enr))), 'revoked');
  v := 'PERMITIDO';
  begin update public.certificates set holder_name = 'Otro nombre'; exception when others then v := 'bloqueado'; end;
  insert into _t values ('T31 un certificado revocado no se modifica', v, 'bloqueado');
  v := 'PERMITIDO';
  begin delete from public.certificates; exception when others then v := 'bloqueado'; end;
  insert into _t values ('T31 los certificados no se borran', v, 'bloqueado');
  insert into _t values ('T31 emision y revocacion quedan en el registro', (select count(*)::text from public.critical_action_log where action in ('certificate_issued','certificate_revoked') and district_id = d), '2');
  insert into _t values ('T31 visitante sin sesion no emite', (select case when has_function_privilege('anon','public.issue_certificate(uuid)','execute') then 'PERMITIDO' else 'bloqueado' end), 'bloqueado');

  -- T34: registro de entradas por día y conteo semanal por alcance.
  perform pg_temp.como(u_est, 'select public.record_my_access()::text');
  perform pg_temp.como(u_est, 'select public.record_my_access()::text');
  insert into _t values ('T34 una persona cuenta una vez por dia', (select count(*)::text from public.user_access_days where user_id = u_est::uuid), '1');
  insert into _t values ('T34 la coordinacion ve cuantas personas entraron esta semana', pg_temp.como(u_coord, 'select people::text from public.weekly_access_counts(1)'), '1');
  insert into _t values ('T34 un tutor no ve conteos de otros', pg_temp.como(u_tut, 'select people::text from public.weekly_access_counts(1)'), '0');
  insert into _t values ('T34 nadie lee la tabla de entradas', case when pg_temp.como(u_est, 'select count(*)::text from public.user_access_days') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('T34 visitante sin sesion no registra entradas', (select case when has_function_privilege('anon','public.record_my_access()','execute') then 'PERMITIDO' else 'bloqueado' end), 'bloqueado');

  -- T08: enlace reutilizable (solo tipo guest): varias personas lo usan; el enlace de un solo uso se cierra con la primera.
  declare
    role_member uuid; ua text := gen_random_uuid()::text; ub text := gen_random_uuid()::text;
    inv_multi uuid; inv_single uuid; req_a uuid; req_b uuid; req_c uuid; req_d uuid;
  begin
    select id into role_member from public.roles where role_key = 'member';
    for r in select * from (values (ua),(ub)) t(uid) loop
      insert into auth.users(instance_id,id,aud,role,email,email_confirmed_at,raw_user_meta_data,created_at,updated_at)
      values('00000000-0000-0000-0000-000000000000',r.uid::uuid,'authenticated','authenticated',r.uid||'@prueba.test',now(),jsonb_build_object('full_name','Solicitante '||left(r.uid,4)),now(),now());
    end loop;
    insert into public.invitations(district_id,invitation_type,role_id,token_hash,expires_at,invited_by,reusable)
      values (d,'guest',role_member,repeat('a',64),now()+interval '7 days',u_coord::uuid,true) returning id into inv_multi;
    insert into public.invitations(district_id,invitation_type,role_id,token_hash,expires_at,invited_by,reusable)
      values (d,'guest',role_member,repeat('b',64),now()+interval '7 days',u_coord::uuid,false) returning id into inv_single;
    insert into public.invitation_requests(invitation_id,full_name,email,phone,status,reviewed_by,reviewed_at,date_of_birth,requested_congregation_id,requested_role_id)
      values (inv_multi,'Solicitante A',ua||'@prueba.test','3000000001','approved',u_coord::uuid,now(),'1990-01-01',cg,role_member) returning id into req_a;
    insert into public.invitation_requests(invitation_id,full_name,email,phone,status,reviewed_by,reviewed_at,date_of_birth,requested_congregation_id,requested_role_id)
      values (inv_multi,'Solicitante B',ub||'@prueba.test','3000000002','approved',u_coord::uuid,now(),'1990-01-01',cg,role_member) returning id into req_b;
    insert into public.invitation_requests(invitation_id,full_name,email,phone,status,reviewed_by,reviewed_at,date_of_birth,requested_congregation_id,requested_role_id)
      values (inv_single,'Solicitante C',ua||'@prueba.test','3000000003','approved',u_coord::uuid,now(),'1990-01-01',cg,role_member) returning id into req_c;
    insert into public.invitation_requests(invitation_id,full_name,email,phone,status,reviewed_by,reviewed_at,date_of_birth,requested_congregation_id,requested_role_id)
      values (inv_single,'Solicitante D',ub||'@prueba.test','3000000004','approved',u_coord::uuid,now(),'1990-01-01',cg,role_member) returning id into req_d;

    insert into _t values ('T08 la primera persona activa con el enlace reutilizable', pg_temp.como(ua, format('select (public.activate_approved_invitation(%L)->>''success'')', req_a)), 'true');
    insert into _t values ('T08 la segunda persona tambien activa con el mismo enlace', pg_temp.como(ub, format('select (public.activate_approved_invitation(%L)->>''success'')', req_b)), 'true');
    insert into _t values ('T08 el enlace reutilizable sigue abierto', (select (accepted_at is null)::text from public.invitations where id = inv_multi), 'true');
    insert into _t values ('T08 reintentar la activacion no duplica', pg_temp.como(ua, format('select (public.activate_approved_invitation(%L)->>''idempotent'')', req_a)), 'true');
    insert into _t values ('T08 cada persona queda con su rol de integrante', (select count(*)::text from public.user_role_assignments where user_id in (ua::uuid, ub::uuid) and role_id = role_member), '2');
    insert into _t values ('T08 el enlace de un solo uso se cierra con la primera persona', pg_temp.como(ua, format('select (public.activate_approved_invitation(%L)->>''success'')', req_c)), 'true');
    insert into _t values ('T08 el enlace de un solo uso queda utilizado', (select (accepted_at is not null)::text from public.invitations where id = inv_single), 'true');
    insert into _t values ('T08 la segunda persona no entra por un enlace de un solo uso', case when pg_temp.como(ub, format('select public.activate_approved_invitation(%L)::text', req_d)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
    v := 'PERMITIDO';
    begin
      insert into public.invitations(district_id,invitation_type,role_id,token_hash,expires_at,reusable)
        values (d,'decom_member',role_member,repeat('c',64),now()+interval '7 days',true);
    exception when others then v := 'bloqueado'; end;
    insert into _t values ('T08 los enlaces de coordinadores no pueden ser reutilizables', v, 'bloqueado');
  end;

  for r in select * from _t loop
    total := total + 1;
    if r.actual is distinct from r.esperado then
      fails := array_append(fails, format('%s: esperado %s, obtenido %s', r.paso, r.esperado, r.actual));
    end if;
  end loop;
  if array_length(fails,1) > 0 then
    raise exception E'FLUJO DEL TUTOR FALLIDO (% de %):\n%', array_length(fails,1), total, array_to_string(fails, E'\n');
  end if;
  raise notice 'Flujo del tutor OK: % comprobaciones', total;
end $$;

rollback;
