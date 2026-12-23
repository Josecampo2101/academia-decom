-- Videos de las clases: quién empezó y terminó cada video, y quién puede verlo.
-- Autocontenido: crea datos de prueba dentro de una transacción y la revierte. SOLO Staging.
-- Uso: psql "$STAGING_URL" -v ON_ERROR_STOP=1 -f supabase/tests/videos_clases.sql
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
  d uuid; d2 uuid; cg uuid; cg2 uuid; prog uuid; crs uuid; modl uuid; l1 uuid; l2 uuid; v1 uuid; v2 uuid; v3 uuid; pdf uuid;
  u_est text := gen_random_uuid()::text; u_otro text := gen_random_uuid()::text;
  u_coord text := gen_random_uuid()::text; u_coord2 text := gen_random_uuid()::text;
  primera timestamptz;
  r record;
begin
  -- ===== Datos de prueba =====
  insert into public.districts(name,code) values ('V-D','V34') returning id into d;
  insert into public.districts(name,code) values ('V-D2','V35') returning id into d2;
  insert into public.congregations(district_id,name,code) values (d,'V-C','V34A') returning id into cg;
  insert into public.congregations(district_id,name,code) values (d2,'V-C2','V35A') returning id into cg2;
  for r in select * from (values
      (u_est,'Estudiante Uno','member',d,cg),(u_otro,'Sin Matrícula','member',d2,cg2),
      (u_coord,'Coordina Uno','district_coordinator',d,null::uuid),(u_coord2,'Coordina Dos','district_coordinator',d2,null::uuid)
    ) t(uid,nombre,rk,did,cid) loop
    insert into auth.users(instance_id,id,aud,role,email,email_confirmed_at,raw_user_meta_data,created_at,updated_at)
    values('00000000-0000-0000-0000-000000000000',r.uid::uuid,'authenticated','authenticated',r.uid||'@prueba.test',now(),jsonb_build_object('full_name',r.nombre),now(),now());
    update public.profiles set full_name = r.nombre, status = 'active' where id = r.uid::uuid;
    if r.rk = 'member' then insert into public.memberships(user_id,congregation_id,member_status) values (r.uid::uuid,r.cid,'active'); end if;
    insert into public.user_role_assignments(user_id,role_id,district_id,congregation_id)
      select r.uid::uuid, id, r.did, r.cid from public.roles where role_key = r.rk;
  end loop;
  insert into public.academic_programs(district_id,code,title,status,published_at) values (d,'VID','Programa de videos','published',now()) returning id into prog;
  insert into public.courses(district_id,program_id,code,title,status,published_at) values (d,prog,'VID1','Curso de videos','published',now()) returning id into crs;
  insert into public.course_modules(district_id,course_id,title,status,published_at) values (d,crs,'Unidad','published',now()) returning id into modl;
  insert into public.lessons(district_id,module_id,title,status,sort_order,published_at) values (d,modl,'Clase uno','published',1,now()) returning id into l1;
  insert into public.lessons(district_id,module_id,title,status,sort_order,published_at) values (d,modl,'Clase dos','published',2,now()) returning id into l2;
  insert into public.lesson_materials(district_id,lesson_id,title,material_type,external_url,status) values (d,l1,'Video uno','video','https://youtu.be/aaaaaaaaaaa','published') returning id into v1;
  insert into public.lesson_materials(district_id,lesson_id,title,material_type,external_url,status) values (d,l2,'Video dos','video','https://youtu.be/bbbbbbbbbbb','published') returning id into v2;
  insert into public.lesson_materials(district_id,lesson_id,title,material_type,external_url,status) values (d,l2,'Borrador','video','https://youtu.be/ccccccccccc','draft') returning id into v3;
  insert into public.lesson_materials(district_id,lesson_id,title,material_type,external_url,status) values (d,l2,'Lectura','pdf','https://ejemplo.test/a.pdf','published') returning id into pdf;
  insert into public.course_enrollments(district_id,course_id,user_id,status) values (d,crs,u_est::uuid,'active') on conflict do nothing;

  create temp table _t(paso text, actual text, esperado text) on commit drop;

  -- Interruptor general apagado: no se guarda nada.
  update public.platform_settings set value_bool = false where key = 'usage_tracking';
  perform pg_temp.como(u_est, format('select public.record_my_lesson_video(%L)::text', v1));
  insert into _t values ('con el registro apagado no se guarda nada',
    (select count(*)::text from public.lesson_video_views where material_id in (v1,v2,v3,pdf)), '0');
  update public.platform_settings set value_bool = true where key = 'usage_tracking';

  -- Empezar y terminar.
  perform pg_temp.como(u_est, format('select public.record_my_lesson_video(%L)::text', v1));
  insert into _t values ('empezar guarda el inicio, sin final',
    (select count(*)::text || '/' || count(finished_at)::text from public.lesson_video_views where user_id = u_est::uuid), '1/0');
  update public.lesson_video_views set started_at = now() - interval '1 day' where material_id = v1;
  perform pg_temp.como(u_est, format('select public.record_my_lesson_video(%L, true)::text', v1));
  insert into _t values ('terminar guarda el final y conserva el inicio',
    (select (finished_at is not null and started_at < now() - interval '23 hours')::text from public.lesson_video_views where material_id = v1), 'true');
  update public.lesson_video_views set finished_at = now() - interval '2 hours' where material_id = v1 returning finished_at into primera;
  perform pg_temp.como(u_est, format('select public.record_my_lesson_video(%L, true)::text', v1));
  perform pg_temp.como(u_est, format('select public.record_my_lesson_video(%L)::text', v1));
  insert into _t values ('repetir el video no cambia ni borra la primera fecha',
    (select (finished_at = primera)::text from public.lesson_video_views where material_id = v1), 'true');
  perform pg_temp.como(u_est, format('select public.record_my_lesson_video(%L)::text', v2));

  -- Lo que no corresponde se ignora.
  perform pg_temp.como(u_est, format('select public.record_my_lesson_video(%L)::text', v3));
  perform pg_temp.como(u_est, format('select public.record_my_lesson_video(%L)::text', pdf));
  perform pg_temp.como(u_otro, format('select public.record_my_lesson_video(%L)::text', v1));
  insert into _t values ('borrador, lectura y persona sin matrícula no se registran',
    (select count(*)::text from public.lesson_video_views where material_id in (v1,v2,v3,pdf)), '2');
  insert into _t values ('ver videos no completa la clase',
    (select count(*)::text from public.lesson_progress lp join public.course_enrollments e on e.id = lp.enrollment_id where e.user_id = u_est::uuid), '0');

  -- Quién lo ve.
  insert into _t values ('coordinación ve disponibles, empezados y terminados',
    pg_temp.como(u_coord, format('select videos_available||''/''||videos_started||''/''||videos_finished from public.get_lesson_video_people() where person_id = %L', u_est)), '2/2/1');
  insert into _t values ('el detalle viene en el orden de las clases',
    pg_temp.como(u_coord, format('select (videos->0->>''lesson'')||'', ''||(videos->1->>''lesson'') from public.get_lesson_video_people() where person_id = %L', u_est)), 'Clase uno, Clase dos');
  insert into _t values ('coordinación de otro distrito no lo ve',
    pg_temp.como(u_coord2, format('select count(*) from public.get_lesson_video_people() where person_id = %L', u_est)), '0');
  insert into _t values ('el estudiante no ve el reporte',
    pg_temp.como(u_est, 'select count(*) from public.get_lesson_video_people()'), '0');
  insert into _t values ('nadie lee la tabla directamente',
    case when pg_temp.como(u_coord, 'select count(*) from public.lesson_video_views') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('nadie escribe la tabla directamente',
    case when pg_temp.como(u_est, format('insert into public.lesson_video_views(user_id,material_id) values (%L,%L) returning ''x''', u_est, pdf)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('visitante sin sesión no usa las funciones',
    (select case when has_function_privilege('anon','public.record_my_lesson_video(uuid,boolean)','execute')
                   or has_function_privilege('anon','public.get_lesson_video_people()','execute') then 'PERMITIDO' else 'bloqueado' end), 'bloqueado');

  for r in select * from _t loop
    total := total + 1;
    if r.actual is distinct from r.esperado then
      fails := array_append(fails, format('%s: esperado %s, obtenido %s', r.paso, r.esperado, r.actual));
    end if;
  end loop;
  if array_length(fails,1) > 0 then
    raise exception E'VIDEOS DE CLASES FALLIDO (% de %):\n%', array_length(fails,1), total, array_to_string(fails, E'\n');
  end if;
  raise notice 'Videos de clases OK: % comprobaciones', total;
end $$;

rollback;
