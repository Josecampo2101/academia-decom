-- Pruebas de permisos por rol (T05). Autocontenidas: crean usuarios y datos de prueba dentro de
-- una transacción y la revierten al final. Se ejecutan SOLO contra Staging (nunca producción).
-- Uso: psql "$STAGING_URL" -v ON_ERROR_STOP=1 -f supabase/tests/permissions.sql
-- Falla (salida distinta de 0) si alguna comprobación no se cumple.
begin;

-- Cuenta filas visibles para un usuario (-1 = permiso denegado). uid vacío = visitante sin sesión.
create or replace function pg_temp.cnt(uid text, tbl text) returns bigint language plpgsql as $f$
declare n bigint;
begin
  if uid = '' then execute 'set local role anon'; perform set_config('request.jwt.claims','{"role":"anon"}',true);
  else execute 'set local role authenticated'; perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, true); end if;
  begin execute format('select count(*) from %s', tbl) into n; exception when others then n := -1; end;
  execute 'reset role';
  return n;
end $f$;

-- Igual que cnt, pero con una condición (para comprobar que NO se ve una congregación concreta).
create or replace function pg_temp.cntw(uid text, tbl text, cond text) returns bigint language plpgsql as $f$
declare n bigint;
begin
  execute 'set local role authenticated'; perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, true);
  begin execute format('select count(*) from %s where %s', tbl, cond) into n; exception when others then n := -1; end;
  execute 'reset role';
  return n;
end $f$;

-- Filas que una sentencia de escritura logra afectar (0 = bloqueada por permiso o por reglas de fila). Siempre se revierte.
create or replace function pg_temp.wr(uid text, stmt text) returns bigint language plpgsql as $f$
declare rc bigint := 0;
begin
  if uid = '' then execute 'set local role anon'; perform set_config('request.jwt.claims','{"role":"anon"}',true);
  else execute 'set local role authenticated'; perform set_config('request.jwt.claims', json_build_object('sub',uid,'role','authenticated')::text, true); end if;
  begin
    execute stmt; get diagnostics rc = row_count;
    raise exception 'rollback_test';
  exception when others then null; end;
  execute 'reset role';
  return rc;
end $f$;

do $$
declare
  fails text[] := '{}'; total int := 0;
  d34 uuid; d35 uuid; c34a uuid; c34b uuid; c35a uuid; prog uuid; crs uuid; modl uuid; lsn uuid; act uuid; enr uuid; asg uuid; sid uuid;
  asm uuid; cat uuid; lib_pub uuid; lib_draft uuid; q uuid;
  u_admin text := gen_random_uuid()::text; u_c34 text := gen_random_uuid()::text; u_c35 text := gen_random_uuid()::text;
  u_area text := gen_random_uuid()::text; u_edit text := gen_random_uuid()::text; u_tut text := gen_random_uuid()::text;
  u_tut2 text := gen_random_uuid()::text; u_loc text := gen_random_uuid()::text; u_m34 text := gen_random_uuid()::text; u_m34b text := gen_random_uuid()::text; u_m35 text := gen_random_uuid()::text;
  r record;
  v_edit_blocked bigint := 0; v_del_blocked bigint := 0;
begin
  -- ===== Datos de prueba =====
  insert into public.districts(name,code) values ('T-D34','T34') returning id into d34;
  insert into public.districts(name,code) values ('T-D35','T35') returning id into d35;
  insert into public.congregations(district_id,name,code) values (d34,'T-C34A','T34A') returning id into c34a;
  insert into public.congregations(district_id,name,code) values (d35,'T-C35A','T35A') returning id into c35a;
  -- Segunda congregación del MISMO distrito, para probar el aislamiento entre congregaciones (prueba 4 del PRD).
  insert into public.congregations(district_id,name,code) values (d34,'T-C34B','T34B') returning id into c34b;
  for r in select * from (values
    (u_admin,'national_admin',null::uuid,null::uuid),(u_c34,'district_coordinator',d34,null),(u_c35,'district_coordinator',d35,null),
    (u_area,'area_coordinator',d34,null),(u_edit,'academic_editor',d34,null),(u_tut,'tutor',d34,null),(u_tut2,'tutor',d34,null),
    (u_loc,'local_responsible',d34,c34a),(u_m34,'member',d34,c34a),(u_m35,'member',d35,c35a)) t(uid,rk,did,cid) loop
    insert into auth.users(instance_id,id,aud,role,email,raw_user_meta_data,created_at,updated_at)
    values('00000000-0000-0000-0000-000000000000',r.uid::uuid,'authenticated','authenticated',r.uid||'@prueba.test',jsonb_build_object('full_name','Prueba '||r.rk),now(),now());
    insert into public.user_role_assignments(user_id,role_id,district_id,congregation_id)
      select r.uid::uuid, id, r.did, r.cid from public.roles where role_key=r.rk;
    if r.rk in ('member','local_responsible') then
      insert into public.memberships(user_id,congregation_id,member_status) values (r.uid::uuid,r.cid,'active');
    end if;
  end loop;

  -- Persona de la otra congregación (sin asignación de rol, para no alterar los conteos del registro de acciones).
  insert into auth.users(instance_id,id,aud,role,email,raw_user_meta_data,created_at,updated_at)
  values('00000000-0000-0000-0000-000000000000',u_m34b::uuid,'authenticated','authenticated',u_m34b||'@prueba.test',jsonb_build_object('full_name','Prueba otra congregacion'),now(),now());
  insert into public.memberships(user_id,congregation_id,member_status) values (u_m34b::uuid,c34b,'active');

  alter table public.academic_programs disable trigger user; alter table public.courses disable trigger user;
  alter table public.course_modules disable trigger user; alter table public.lessons disable trigger user;
  alter table public.academic_activities disable trigger user; alter table public.academic_assessments disable trigger user;
  alter table public.academic_library_resources disable trigger user;
  insert into public.academic_programs(district_id,code,title,status,published_at) values (d34,'TST','Programa de prueba','published',now()) returning id into prog;
  insert into public.courses(district_id,program_id,code,title,status,published_at) values (d34,prog,'TST1','Curso de prueba','published',now()) returning id into crs;
  insert into public.course_modules(district_id,course_id,title,status,published_at) values (d34,crs,'Modulo de prueba','published',now()) returning id into modl;
  insert into public.lessons(district_id,module_id,title,status,published_at) values (d34,modl,'Leccion de prueba','published',now()) returning id into lsn;
  insert into public.academic_activities(district_id,course_id,module_id,lesson_id,title,instructions,response_type,total_points,max_attempts,due_at,status,published_at,created_by)
    values (d34,crs,modl,lsn,'Actividad de prueba','Instrucciones de prueba: escribe una respuesta breve sobre la leccion para comprobar el flujo completo.','text',100,3,now()+interval '2 days','published',now(),u_c34::uuid) returning id into act;
  insert into public.course_enrollments(district_id,course_id,user_id,status) values (d34,crs,u_m34::uuid,'active') returning id into enr;
  select id into asg from public.academic_activity_assignments where enrollment_id=enr;
  insert into public.course_enrollments(district_id,course_id,user_id,status) values (d34,crs,u_m34b::uuid,'active');
  insert into public.academic_course_tutor_assignments(district_id,course_id,tutor_user_id,assigned_by,status) values (d34,crs,u_tut::uuid,u_c34::uuid,'active');
  -- entrega real del estudiante (por las funciones oficiales)
  execute 'set local role authenticated'; perform set_config('request.jwt.claims', json_build_object('sub',u_m34,'role','authenticated')::text, true);
  sid := public.start_academic_activity_submission(asg);
  update public.academic_activity_submissions set response_text='Respuesta de prueba' where id=sid;
  perform public.submit_academic_activity_submission(sid);
  execute 'reset role';
  -- evaluaciones y biblioteca
  insert into public.academic_assessments(district_id,course_id,title,assessment_type,status,passing_score,created_by,published_at) values (d34,crs,'Evaluacion publicada','final','published',70,u_c34::uuid,now()) returning id into asm;
  insert into public.academic_assessments(district_id,course_id,title,assessment_type,status,passing_score,created_by) values (d34,crs,'Evaluacion borrador','final','draft',70,u_c34::uuid);
  insert into public.academic_assessment_questions(assessment_id,district_id,question_type,prompt,options,points,sort_order) values (asm,d34,'single_choice','Pregunta de prueba','["a","b"]'::jsonb,10,0) returning id into q;
  insert into private.academic_assessment_answer_keys(question_id,assessment_id,district_id,answer_key) values (q,asm,d34,'"a"'::jsonb);
  insert into public.academic_library_categories(district_id,name,slug,created_by) values (d34,'Categoria prueba','cat-prueba',u_c34::uuid) returning id into cat;
  insert into public.academic_library_resources(district_id,category_id,title,description,resource_type,external_url,status,created_by,published_at) values (d34,cat,'Recurso publicado','Descripcion larga de prueba del recurso','link','https://ejemplo.org/a','published',u_c34::uuid,now()) returning id into lib_pub;
  insert into public.academic_library_resources(district_id,category_id,title,description,resource_type,external_url,status,created_by) values (d34,cat,'Recurso borrador','Descripcion larga de prueba del recurso','link','https://ejemplo.org/b','draft',u_c34::uuid) returning id into lib_draft;

  -- ===== Comprobaciones =====
  -- El registro de acciones críticas no se puede editar ni borrar, ni siquiera con permisos de dueño.
  begin update public.critical_action_log set details = '{}'::jsonb; exception when others then v_edit_blocked := 1; end;
  begin delete from public.critical_action_log; exception when others then v_del_blocked := 1; end;

  create temp table _t(name text, actual bigint, expected bigint) on commit drop;
  insert into _t values
   -- aislamiento entre distritos
   ('registro: asignar rol deja evento', (select count(*) from public.critical_action_log where action='role_assigned' and district_id=d34), 7),
   ('registro: no se edita', v_edit_blocked, 1),
   ('registro: no se borra', v_del_blocked, 1),
   ('registro: coord34 ve los eventos de su distrito', pg_temp.cnt(u_c34,'public.critical_action_log'), 7),
   ('registro: coord35 solo ve su distrito', pg_temp.cnt(u_c35,'public.critical_action_log'), 2),
   ('registro: member34 no ve nada', pg_temp.cnt(u_m34,'public.critical_action_log'), 0),
   ('registro: tutor no ve nada', pg_temp.cnt(u_tut,'public.critical_action_log'), 0),
   ('registro: admin nacional ve todo', pg_temp.cnt(u_admin,'public.critical_action_log'), (select count(*) from public.critical_action_log)),
   ('registro: anon no lo lee', pg_temp.cnt('','public.critical_action_log'), -1),
   ('registro: coord34 no escribe directo', pg_temp.wr(u_c34,'insert into public.critical_action_log(action,entity_table) values (''role_assigned'',''x'')'), 0),
   ('member35 no ve entregas', pg_temp.cnt(u_m35,'public.academic_activity_submissions'), 0),
   ('member35 no ve matriculas', pg_temp.cnt(u_m35,'public.course_enrollments'), 0),
   ('member35 no ve actividades', pg_temp.cnt(u_m35,'public.academic_activities'), 0),
   ('member35 no ve evaluaciones', pg_temp.cnt(u_m35,'public.academic_assessments'), 0),
   ('member35 no ve biblioteca', pg_temp.cnt(u_m35,'public.academic_library_resources'), 0),
   ('coord35 no ve entregas', pg_temp.cnt(u_c35,'public.academic_activity_submissions'), 0),
   ('coord35 no ve matriculas', pg_temp.cnt(u_c35,'public.course_enrollments'), 0),
   ('coord35 no ve biblioteca', pg_temp.cnt(u_c35,'public.academic_library_resources'), 0),
   ('coord35 no edita congregaciones de D34', pg_temp.wr(u_c35,'update public.congregations set name=concat(name,''x'') where code=''T34A'''), 0),
   ('coord35 no edita matriculas de D34', pg_temp.wr(u_c35,'update public.course_enrollments set status=''completed'''), 0),
   -- estudiante
   ('member34 ve su entrega', pg_temp.cnt(u_m34,'public.academic_activity_submissions'), 1),
   ('member34 ve su matricula', pg_temp.cnt(u_m34,'public.course_enrollments'), 1),
   ('member34 no se califica', pg_temp.wr(u_m34,'update public.academic_activity_submissions set status=''graded'', awarded_points=100'), 0),
   ('member34 no borra entregas', pg_temp.wr(u_m34,'delete from public.academic_activity_submissions'), 0),
   ('member34 no edita actividades', pg_temp.wr(u_m34,'update public.academic_activities set title=''hackhack'''), 0),
   ('member34 no edita matriculas', pg_temp.wr(u_m34,'update public.course_enrollments set status=''completed'''), 0),
   ('member34 no edita evaluaciones', pg_temp.wr(u_m34,'update public.academic_assessments set title=''hackhack'''), 0),
   ('member34 no edita biblioteca', pg_temp.wr(u_m34,'update public.academic_library_resources set title=''hackhack'''), 0),
   ('member34 no lee claves de respuesta', pg_temp.cnt(u_m34,'private.academic_assessment_answer_keys'), -1),
   ('member34 ve solo evaluaciones publicadas', pg_temp.cnt(u_m34,'public.academic_assessments'), 1),
   ('member34 ve solo biblioteca publicada', pg_temp.cnt(u_m34,'public.academic_library_resources'), 1),
   -- tutores
   ('tutor asignado ve la entrega', pg_temp.cnt(u_tut,'public.academic_activity_submissions'), 1),
   ('tutor sin curso no ve entregas', pg_temp.cnt(u_tut2,'public.academic_activity_submissions'), 0),
   ('tutor sin curso no ve matriculas', pg_temp.cnt(u_tut2,'public.course_enrollments'), 0),
   ('tutor no edita actividades', pg_temp.wr(u_tut,'update public.academic_activities set title=''hackhack'''), 0),
   ('tutor no lee claves de respuesta', pg_temp.cnt(u_tut,'private.academic_assessment_answer_keys'), -1),
   -- responsable local
   ('local ve matriculas de su congregacion', pg_temp.cnt(u_loc,'public.course_enrollments'), 1),
   ('local no ve membresias de otra congregacion del distrito', pg_temp.cntw(u_loc,'public.memberships', format('congregation_id = %L', c34b)), 0),
   ('local no ve matriculas de personas de otra congregacion', pg_temp.cntw(u_loc,'public.course_enrollments', format('user_id = %L', u_m34b)), 0),
   ('local si ve membresias de su congregacion', (pg_temp.cntw(u_loc,'public.memberships', format('congregation_id = %L', c34a)) > 0)::int, 1),
   ('member34 no ve membresias de otra congregacion', pg_temp.cntw(u_m34,'public.memberships', format('congregation_id = %L', c34b)), 0),
   ('member34 no ve matricula de otra persona', pg_temp.cntw(u_m34,'public.course_enrollments', format('user_id = %L', u_m34b)), 0),
   ('coord34 ve membresias de ambas congregaciones del distrito', pg_temp.cntw(u_c34,'public.memberships', format('congregation_id = %L', c34b)), 1),
   ('coord34 ve la matricula de la otra congregacion', pg_temp.cntw(u_c34,'public.course_enrollments', format('user_id = %L', u_m34b)), 1),
   ('local no edita membresias', pg_temp.wr(u_loc,'update public.memberships set member_status=member_status'), 0),
   ('local no ve entregas', pg_temp.cnt(u_loc,'public.academic_activity_submissions'), 0),
   -- editor
   ('editor edita actividades', pg_temp.wr(u_edit,'update public.academic_activities set title=''Titulo nuevo'''), 1),
   ('editor no edita cursos', pg_temp.wr(u_edit,'update public.courses set title=''hackhack'''), 0),
   -- coordinadores
   ('coord34 ve entregas de su distrito', pg_temp.cnt(u_c34,'public.academic_activity_submissions'), 1),
   ('coord34 no edita actividades', pg_temp.wr(u_c34,'update public.academic_activities set title=''hackhack'''), 0),
   ('coord34 no crea distritos directo', pg_temp.wr(u_c34,'insert into public.districts(name,code) values (''X'',''98'')'), 0),
   -- visitante sin sesion
   ('anon no lee roles', pg_temp.cnt('','public.roles'), -1),
   ('anon no lee distritos', pg_temp.cnt('','public.districts'), -1),
   ('anon no lee entregas', pg_temp.cnt('','public.academic_activity_submissions'), -1),
   ('anon no lee tutores asignados', pg_temp.cnt('','public.academic_course_tutor_assignments'), -1),
   ('anon no lee biblioteca', pg_temp.cnt('','public.academic_library_resources'), -1),
   -- nadie cambia su propio estado de perfil
   ('admin no cambia estado de perfil', pg_temp.wr(u_admin,'update public.profiles set status=''suspended'' where id=auth.uid()'), 0),
   ('member34 no cambia estado de perfil', pg_temp.wr(u_m34,'update public.profiles set status=''suspended'' where id=auth.uid()'), 0),
   ('member34 no se asigna rol', pg_temp.wr(u_m34,'insert into public.user_role_assignments(user_id,role_id) select auth.uid(), id from public.roles where role_key=''national_admin'''), 0);

  for r in select * from _t loop
    total := total + 1;
    if r.actual is distinct from r.expected then
      fails := array_append(fails, format('%s: esperado %s, obtenido %s', r.name, r.expected, r.actual));
    end if;
  end loop;
  if array_length(fails,1) > 0 then
    raise exception E'PRUEBAS DE PERMISOS FALLIDAS (% de %):\n%', array_length(fails,1), total, array_to_string(fails, E'\n');
  end if;
  raise notice 'Pruebas de permisos OK: % comprobaciones', total;
end $$;

rollback;
