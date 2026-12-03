-- Datos de la prueba de carga: 100 estudiantes, 1 coordinador, 3 tutores, 1 curso con 12 lecciones y 6 actividades.
-- SOLO Staging. Todo queda en el distrito de código CARGA y en cuentas @carga.test (se borra con limpiar.sql).
begin;
do $$
declare
  d uuid; prog uuid; crs uuid; modl uuid; lsn uuid; coord uuid := gen_random_uuid();
  cg uuid[] := '{}'; c uuid; i int; uid uuid; enr uuid;
  role_member uuid; role_tutor uuid; role_coord uuid; first_lsn uuid;
begin
  select id into role_member from public.roles where role_key = 'member';
  select id into role_tutor from public.roles where role_key = 'tutor';
  select id into role_coord from public.roles where role_key = 'district_coordinator';

  insert into public.districts(name, code) values ('Carga (prueba)', 'CARGA') returning id into d;
  for i in 1..5 loop
    insert into public.congregations(district_id, name, code) values (d, 'Carga C' || i, 'CARGA' || i) returning id into c;
    cg := cg || c;
  end loop;

  alter table public.academic_programs disable trigger user;
  alter table public.courses disable trigger user;
  alter table public.course_modules disable trigger user;
  alter table public.lessons disable trigger user;
  alter table public.academic_activities disable trigger user;

  -- Coordinador y tutores
  insert into auth.users(instance_id,id,aud,role,email,raw_user_meta_data,created_at,updated_at)
    values('00000000-0000-0000-0000-000000000000',coord,'authenticated','authenticated','coordinador@carga.test',jsonb_build_object('full_name','Carga Coordinador'),now(),now());
  insert into public.user_role_assignments(user_id,role_id,district_id) values (coord, role_coord, d);

  insert into public.academic_programs(district_id,code,title,status,published_at) values (d,'CARGA','Programa de carga','published',now()) returning id into prog;
  insert into public.courses(district_id,program_id,code,title,status,published_at) values (d,prog,'CARGA1','Curso de carga','published',now()) returning id into crs;
  insert into public.course_modules(district_id,course_id,title,status,published_at) values (d,crs,'Modulo de carga','published',now()) returning id into modl;
  for i in 1..12 loop
    insert into public.lessons(district_id,module_id,title,sort_order,status,published_at) values (d,modl,'Leccion de carga ' || i,i,'published',now()) returning id into lsn;
    if i = 1 then first_lsn := lsn; end if;
  end loop;
  for i in 1..6 loop
    insert into public.academic_activities(district_id,course_id,module_id,lesson_id,title,instructions,response_type,total_points,max_attempts,due_at,status,published_at,created_by)
    values (d,crs,modl,first_lsn,'Actividad de carga ' || i,'Instrucciones de prueba para la carga: escribe una respuesta breve sobre la leccion.','text',100,3,now()+interval '10 days','published',now(),coord);
  end loop;

  for i in 1..3 loop
    uid := gen_random_uuid();
    insert into auth.users(instance_id,id,aud,role,email,raw_user_meta_data,created_at,updated_at)
      values('00000000-0000-0000-0000-000000000000',uid,'authenticated','authenticated','tutor'||i||'@carga.test',jsonb_build_object('full_name','Carga Tutor '||i),now(),now());
    insert into public.user_role_assignments(user_id,role_id,district_id) values (uid, role_tutor, d);
    insert into public.academic_course_tutor_assignments(district_id,course_id,tutor_user_id,assigned_by,status) values (d,crs,uid,coord,'active');
  end loop;

  -- 100 estudiantes matriculados (el disparador de T44 les asigna las actividades) con 5 lecciones completadas cada uno
  for i in 1..100 loop
    uid := gen_random_uuid();
    insert into auth.users(instance_id,id,aud,role,email,raw_user_meta_data,created_at,updated_at)
      values('00000000-0000-0000-0000-000000000000',uid,'authenticated','authenticated','carga'||i||'@carga.test',jsonb_build_object('full_name','Carga Estudiante '||i),now(),now());
    insert into public.user_role_assignments(user_id,role_id,district_id,congregation_id) values (uid, role_member, d, cg[1 + (i % 5)]);
    insert into public.memberships(user_id,congregation_id,member_status) values (uid, cg[1 + (i % 5)], 'active');
    insert into public.course_enrollments(district_id,course_id,user_id,status) values (d,crs,uid,'active') returning id into enr;
    insert into public.lesson_progress(enrollment_id,lesson_id,status,completed_at)
      select enr, l.id, 'completed', now() from public.lessons l where l.district_id = d order by l.title limit 5;
  end loop;
  update public.profiles set phone = '+57 300 000 0000' where id in (select id from auth.users where email like '%@carga.test');


  raise notice 'Sembrado: % estudiantes, % asignaciones de actividad, % lecciones completadas',
    (select count(*) from public.course_enrollments where district_id = d),
    (select count(*) from public.academic_activity_assignments a join public.course_enrollments e on e.id = a.enrollment_id where e.district_id = d),
    (select count(*) from public.lesson_progress p join public.course_enrollments e on e.id = p.enrollment_id where e.district_id = d);
end $$;
commit;
-- Una visita de estudiante en UN solo viaje a la base (mide la capacidad de la base sin sumar la latencia de red).
create or replace function public.carga_visita(p_sid int) returns void language plpgsql as $f$
declare u uuid;
begin
  select id into u from auth.users where email = 'carga' || p_sid || '@carga.test';
  execute 'set local role authenticated';
  perform set_config('request.jwt.claims', json_build_object('sub', u, 'role', 'authenticated')::text, true);
  perform public.record_my_access();
  perform count(*) from public.course_enrollments where user_id = u;
  perform a.id from public.academic_activity_assignments a
    join public.course_enrollments e on e.id = a.enrollment_id
    join public.academic_activities act on act.id = a.activity_id
    where a.status = 'active' and e.user_id = u and e.status = 'active' and act.status = 'published'
    order by a.assigned_at desc;
  perform completed_at from public.lesson_progress
    where enrollment_id in (select id from public.course_enrollments where user_id = u) and status = 'completed';
  perform l.id from public.lessons l
    where l.module_id in (select m.id from public.course_modules m where m.status = 'published'
      and m.course_id in (select course_id from public.course_enrollments where user_id = u))
      and l.status = 'published' order by l.sort_order;
end $f$;

-- Los disparadores se reactivan fuera de la transacción (hay eventos diferidos pendientes hasta el commit).
alter table public.academic_programs enable trigger user;
alter table public.courses enable trigger user;
alter table public.course_modules enable trigger user;
alter table public.lessons enable trigger user;
alter table public.academic_activities enable trigger user;
