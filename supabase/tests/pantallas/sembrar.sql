-- Datos para la prueba de pantallas (T52): 1 coordinador, 1 tutor, 1 estudiante, 1 curso con 1 actividad.
-- SOLO Staging. Distrito de código PANT y cuentas @pantallas.test (se borra con limpiar.sql).
-- La contraseña llega por variable de psql (-v pw=...), se genera al azar en cada corrida y no se guarda en ningún lado.
-- psql no sustituye variables dentro de $$ ... $$: se pasa por un ajuste de sesión.
select set_config('app.e2e_pw', :'pw', false);
begin;
do $$
declare
  d uuid; cg uuid; prog uuid; crs uuid; modl uuid; lsn uuid;
  coord uuid := gen_random_uuid(); tut uuid := gen_random_uuid(); est uuid := gen_random_uuid(); est2 uuid := gen_random_uuid(); est3 uuid := gen_random_uuid(); tut2 uuid := gen_random_uuid(); crs3 uuid; trasl uuid := gen_random_uuid(); cg2 uuid;
  prog2 uuid; crs2 uuid; modl2 uuid; lsn2 uuid; asm uuid; qid uuid;
  r record; pw text := current_setting('app.e2e_pw');
  edi uuid := gen_random_uuid(); lp1 uuid; lp2 uuid;
  inv uuid; invitee uuid := gen_random_uuid(); member_role uuid; cat uuid;
begin
  insert into public.districts(name, code) values ('Pantallas (prueba)', 'PANT') returning id into d;
  insert into public.congregations(district_id, name, code) values (d, 'Pantallas C1', 'PANT1') returning id into cg;
  insert into public.congregations(district_id, name, code) values (d, 'Pantallas C2', 'PANT9') returning id into cg2;

  for r in select * from (values
    (coord,'district_coordinator','coordinador','Pantallas Coordinador',null::uuid),
    (tut,'tutor','tutor','Pantallas Tutor',null),
    (tut2,'tutor','tutor2','Pantallas Tutor Dos',null),
    (edi,'academic_editor','editor','Pantallas Editor Academico',null),
    (est,'member','estudiante','Pantallas Estudiante',cg),
    (est2,'member','estudiante2','Pantallas Estudiante Dos',cg),
    (est3,'member','estudiante3','Pantallas Estudiante Tres',cg),
    (trasl,'member','traslado','Pantallas Para Trasladar',cg)) t(uid,rk,mail,nombre,cid) loop
    insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,
      raw_app_meta_data,raw_user_meta_data,created_at,updated_at,
      confirmation_token,recovery_token,email_change,email_change_token_new)
    values('00000000-0000-0000-0000-000000000000',r.uid,'authenticated','authenticated',r.mail||'@pantallas.test',
      crypt(pw, gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}'::jsonb,
      jsonb_build_object('full_name',r.nombre),now(),now(),'','','','');
    insert into auth.identities(id,user_id,provider_id,provider,identity_data,last_sign_in_at,created_at,updated_at)
    values(gen_random_uuid(),r.uid,r.uid::text,'email',
      jsonb_build_object('sub',r.uid::text,'email',r.mail||'@pantallas.test','email_verified',true),now(),now(),now());
    insert into public.user_role_assignments(user_id,role_id,district_id,congregation_id)
      select r.uid, id, d, r.cid from public.roles where role_key=r.rk;
    if r.rk = 'member' then
      insert into public.memberships(user_id,congregation_id,member_status) values (r.uid,cg,'active');
    end if;
  end loop;
  update public.profiles set phone='+57 300 000 0000' where id in (coord,tut,tut2,edi,est,est2,est3,trasl);

  alter table public.academic_programs disable trigger user;
  alter table public.courses disable trigger user;
  alter table public.course_modules disable trigger user;
  alter table public.lessons disable trigger user;
  alter table public.academic_activities disable trigger user;
  alter table public.academic_assessments disable trigger user;
  alter table public.academic_assessment_questions disable trigger user;
  alter table public.academic_assessment_attempts disable trigger user;
  alter table public.academic_assessment_responses disable trigger user;
  alter table public.academic_activity_submission_files disable trigger user;
  alter table public.academic_activity_submissions disable trigger user;
  insert into public.academic_programs(district_id,code,title,status,published_at) values (d,'PANT','Programa de pantallas','published',now()) returning id into prog;
  insert into public.courses(district_id,program_id,code,title,status,published_at) values (d,prog,'PANT1','Curso de pantallas','published',now()) returning id into crs;
  insert into public.course_modules(district_id,course_id,title,status,published_at) values (d,crs,'Modulo de pantallas','published',now()) returning id into modl;
  insert into public.lessons(district_id,module_id,title,sort_order,status,published_at) values (d,modl,'Leccion de pantallas',1,'published',now()) returning id into lsn;
  insert into public.academic_activities(district_id,course_id,module_id,lesson_id,title,instructions,response_type,total_points,max_attempts,due_at,status,published_at,created_by)
    values (d,crs,modl,lsn,'Actividad de pantallas','Instrucciones de prueba: escribe una respuesta breve para comprobar el flujo completo.','text',100,3,now()+interval '5 days','published',now(),coord);
  insert into public.course_enrollments(district_id,course_id,user_id,status) values (d,crs,est,'active');

  -- Segundo curso solo para la estudiante dos: actividad con archivo y una evaluación (no interfiere con el flujo principal).
  insert into public.academic_programs(district_id,code,title,status,published_at) values (d,'PANT2','Programa de pantallas dos','published',now()) returning id into prog2;
  insert into public.courses(district_id,program_id,code,title,status,published_at) values (d,prog2,'PANT2C','Curso de pantallas dos','published',now()) returning id into crs2;
  insert into public.course_modules(district_id,course_id,title,status,published_at) values (d,crs2,'Modulo dos','published',now()) returning id into modl2;
  insert into public.lessons(district_id,module_id,title,sort_order,status,published_at) values (d,modl2,'Leccion dos',1,'published',now()) returning id into lsn2;
  insert into public.academic_activities(district_id,course_id,module_id,lesson_id,title,instructions,response_type,total_points,max_attempts,due_at,status,published_at,created_by)
    values (d,crs2,modl2,lsn2,'Entrega con archivo','Adjunta un archivo de prueba para comprobar la subida.','file',100,3,now()+interval '6 days','published',now(),coord);
  insert into public.academic_assessments(district_id,course_id,lesson_id,title,instructions,assessment_type,status,passing_score,max_attempts,published_at,created_by)
    values (d,crs2,lsn2,'Evaluación de pantallas','Responde las dos preguntas.','lesson','published',70,2,now(),coord) returning id into asm;
  insert into public.academic_assessment_questions(assessment_id,district_id,question_type,prompt,options,points,sort_order)
    values (asm,d,'single_choice','¿De qué color es el cielo despejado?','["Azul","Verde"]'::jsonb,1,0) returning id into qid;
  insert into private.academic_assessment_answer_keys(question_id,assessment_id,district_id,answer_key) values (qid,asm,d,'"Azul"'::jsonb);
  insert into public.academic_assessment_questions(assessment_id,district_id,question_type,prompt,options,points,sort_order)
    values (asm,d,'true_false','El agua hierve a 100 °C al nivel del mar.','["Verdadero","Falso"]'::jsonb,1,1) returning id into qid;
  insert into private.academic_assessment_answer_keys(question_id,assessment_id,district_id,answer_key) values (qid,asm,d,'"Verdadero"'::jsonb);
  insert into public.course_enrollments(district_id,course_id,user_id,status) values (d,crs2,est2,'active');
  insert into public.academic_course_tutor_assignments(district_id,course_id,tutor_user_id,assigned_by,status) values (d,crs2,tut,coord,'active');
  insert into public.academic_course_tutor_assignments(district_id,course_id,tutor_user_id,assigned_by,status) values (d,crs,tut,coord,'active');
  -- Tercer curso publicado SIN tutor ni matrículas: la prueba del coordinador le asigna y le revoca al tutor dos.
  insert into public.courses(district_id,program_id,code,title,status,published_at) values (d,prog,'PANT3','Curso de pantallas tres','published',now()) returning id into crs3;
  -- Activación de invitación (T57): una persona con cuenta confirmada pero SIN rol ni membresía, y tres solicitudes con
  -- identificadores fijos para que la prueba de navegador las use: aprobada (a1), pendiente (a2) y aprobada a otro correo (a3).
  select id into member_role from public.roles where role_key='member';
  insert into auth.users(instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,
    raw_app_meta_data,raw_user_meta_data,created_at,updated_at,confirmation_token,recovery_token,email_change,email_change_token_new)
  values('00000000-0000-0000-0000-000000000000',invitee,'authenticated','authenticated','invitado@pantallas.test',
    crypt(pw, gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}'::jsonb,
    jsonb_build_object('full_name','Pantallas Invitado'),now(),now(),'','','','');
  insert into auth.identities(id,user_id,provider_id,provider,identity_data,last_sign_in_at,created_at,updated_at)
  values(gen_random_uuid(),invitee,invitee::text,'email',
    jsonb_build_object('sub',invitee::text,'email','invitado@pantallas.test','email_verified',true),now(),now(),now());
  insert into public.invitations(email,role_id,district_id,token_hash,expires_at,invited_by,invitation_type)
    values (null,member_role,d,md5(random()::text),now()+interval '7 days',coord,'guest') returning id into inv;
  insert into public.invitation_requests(id,invitation_id,full_name,email,status,reviewed_by,reviewed_at,requested_congregation_id,requested_role_id)
    values ('a0000000-0000-4000-8000-0000000000a1',inv,'Pantallas Invitado','invitado@pantallas.test','approved',coord,now(),cg,member_role),
           ('a0000000-0000-4000-8000-0000000000a2',inv,'Pantallas Pendiente','estudiante@pantallas.test','pending',null,null,cg,member_role),
           ('a0000000-0000-4000-8000-0000000000a3',inv,'Pantallas Otro Correo','otro@pantallas.test','approved',coord,now(),cg,member_role);
  -- Dos solicitudes pendientes más para que el coordinador pruebe aprobar (a4) y rechazar (a5) desde la pantalla.
  insert into public.invitation_requests(id,invitation_id,full_name,email,status,requested_congregation_id,requested_role_id)
    values ('a0000000-0000-4000-8000-0000000000a4',inv,'Pantallas Por Aprobar','aprobar@pantallas.test','pending',cg,member_role),
           ('a0000000-0000-4000-8000-0000000000a5',inv,'Pantallas Por Rechazar','rechazar@pantallas.test','pending',cg,member_role);
  -- Biblioteca (T57): una categoría y cuatro recursos: lectura publicada, enlace publicado, borrador (oculto al estudiante)
  -- y un recurso publicado solo para quienes cursan el curso dos (lo ve estudiante2, no estudiante).
  alter table public.academic_library_resources disable trigger user;
  insert into public.academic_library_categories(district_id,name,slug,created_by) values (d,'Pantallas general','pantallas-general',coord) returning id into cat;
  insert into public.academic_library_resources(district_id,category_id,course_id,title,description,resource_type,content,external_url,status,created_by,published_at)
  values (d,cat,null,'Lectura de pantallas','Texto de lectura para comprobar la biblioteca del estudiante.','reading','Contenido de la lectura de pantallas: aprender comunicación con propósito.',null,'published',coord,now()),
         (d,cat,null,'Enlace de pantallas','Enlace externo de prueba para comprobar la biblioteca del estudiante.','link',null,'https://example.com/recurso','published',coord,now()),
         (d,cat,null,'Borrador oculto de pantallas','Recurso en borrador que el estudiante no debe ver nunca.','guide','Contenido en borrador.',null,'draft',coord,null),
         (d,cat,crs2,'Recurso del curso dos','Recurso publicado solo para quienes cursan el curso dos de pantallas.','reading','Contenido exclusivo del curso dos.',null,'published',coord,now());
  -- Certificados (T57): un curso completado sin certificado. La prueba de navegador emite uno desde la pantalla de gestión.
  insert into public.course_enrollments(district_id,course_id,user_id,status,completed_at) values (d,crs,est2,'completed',now());
  -- Revisión de planificaciones: dos planificaciones del tutor esperando al editor académico (una se aprueba, otra se devuelve).
  -- La base exige una planificación por lección y que la lección esté en borrador, por eso van en dos lecciones nuevas en borrador.
  insert into public.lessons(district_id,module_id,title,sort_order,status) values (d,modl2,'Leccion en borrador uno',2,'draft') returning id into lp1;
  insert into public.lessons(district_id,module_id,title,sort_order,status) values (d,modl2,'Leccion en borrador dos',3,'draft') returning id into lp2;
  insert into public.academic_lesson_plans(district_id,lesson_id,session_title,topic,description,target_audience,learning_outcomes,teaching_method,status,created_by)
  values
    (d,lp1,'Pantallas Plan Por Aprobar','Tema de prueba uno','Descripción de prueba','Estudiantes de prueba',array['Aprender lo básico'],'Taller','review',tut),
    (d,lp2,'Pantallas Plan Por Devolver','Tema de prueba dos','Descripción de prueba','Estudiantes de prueba',array['Aprender lo básico'],'Taller','review',tut);
end $$;
commit;
alter table public.academic_programs enable trigger user;
alter table public.courses enable trigger user;
alter table public.course_modules enable trigger user;
alter table public.lessons enable trigger user;
alter table public.academic_activities enable trigger user;
alter table public.academic_assessments enable trigger user;
alter table public.academic_assessment_questions enable trigger user;
alter table public.academic_assessment_attempts enable trigger user;
alter table public.academic_assessment_responses enable trigger user;
alter table public.academic_activity_submission_files enable trigger user;
alter table public.academic_activity_submissions enable trigger user;
alter table public.academic_library_resources enable trigger user;
