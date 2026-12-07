-- T65: bienvenida del primer ingreso (sexo para "Bienvenido/Bienvenida", nombre y congregación).
-- Autocontenido: crea datos de prueba dentro de una transacción y la revierte. SOLO Staging.
-- Uso: psql "$STAGING_URL" -v ON_ERROR_STOP=1 -f supabase/tests/bienvenida.sql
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
  d uuid; cg uuid; inv uuid; req uuid; role_member uuid;
  u_ana text := gen_random_uuid()::text; u_beto text := gen_random_uuid()::text;
  r record;
begin
  -- ===== Datos de prueba =====
  insert into public.districts(name,code) values ('B-D','B65') returning id into d;
  insert into public.congregations(district_id,name,code) values (d,'ARACATACA CENTRAL, MAGD','B65A') returning id into cg;
  select id into role_member from public.roles where role_key = 'member';
  for r in select * from (values (u_ana,'María José Pérez'),(u_beto,'Alberto Gómez')) t(uid,nombre) loop
    insert into auth.users(instance_id,id,aud,role,email,email_confirmed_at,raw_user_meta_data,created_at,updated_at)
    values('00000000-0000-0000-0000-000000000000',r.uid::uuid,'authenticated','authenticated',r.uid||'@prueba.test',now(),jsonb_build_object('full_name',r.nombre),now(),now());
    update public.profiles set full_name = r.nombre where id = r.uid::uuid;
    insert into public.memberships(user_id,congregation_id,member_status) values (r.uid::uuid,cg,'active');
  end loop;

  -- Ana pidió ingreso diciendo que es mujer; al activar su cuenta, el dato pasa a su perfil.
  insert into public.invitations(district_id,invitation_type,role_id,token_hash,expires_at,reusable)
    values (d,'guest',role_member,repeat('e',64),now()+interval '7 days',true) returning id into inv;
  insert into public.invitation_requests(invitation_id,full_name,email,phone,status,date_of_birth,requested_congregation_id,requested_role_id,gender)
    values (inv,'María José Pérez',u_ana||'@prueba.test','3000000065','approved','1995-05-05',cg,role_member,'female') returning id into req;

  create temp table _t(paso text, actual text, esperado text) on commit drop;

  insert into _t values ('antes de activar, el perfil no tiene el dato',
    (select coalesce(gender,'vacío') from public.profiles where id = u_ana::uuid), 'vacío');
  update public.invitation_requests set user_id = u_ana::uuid where id = req;
  insert into _t values ('al activar, el dato de la solicitud pasa al perfil',
    (select gender from public.profiles where id = u_ana::uuid), 'female');

  -- Datos del saludo.
  insert into _t values ('Ana: falta ver la bienvenida',
    pg_temp.como(u_ana, 'select (public.get_my_welcome()->>''needs_welcome'')'), 'true');
  insert into _t values ('Ana: primer nombre',
    pg_temp.como(u_ana, 'select public.get_my_welcome()->>''first_name'''), 'María');
  insert into _t values ('Ana: saludo en femenino',
    pg_temp.como(u_ana, 'select public.get_my_welcome()->>''gender'''), 'female');
  insert into _t values ('Ana: nombre de su congregación',
    pg_temp.como(u_ana, 'select public.get_my_welcome()->>''congregation'''), 'ARACATACA CENTRAL, MAGD');

  -- Ana ya tiene el dato: solo marca la bienvenida como vista.
  insert into _t values ('Ana: cerrar la bienvenida sin elegir (ya tiene el dato)',
    pg_temp.como(u_ana, 'select public.complete_my_welcome()::text'), 'true');
  insert into _t values ('Ana: la bienvenida no vuelve a salir',
    pg_temp.como(u_ana, 'select (public.get_my_welcome()->>''needs_welcome'')'), 'false');

  -- Beto tenía cuenta antes del cambio: elige en la ventana.
  insert into _t values ('Beto: sin el dato, el saludo no tiene sexo',
    coalesce(pg_temp.como(u_beto, 'select public.get_my_welcome()->>''gender'''), 'vacío'), 'vacío');
  insert into _t values ('Beto: no puede cerrar la bienvenida sin elegir',
    case when pg_temp.como(u_beto, 'select public.complete_my_welcome()::text') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('Beto: un valor inventado se rechaza',
    case when pg_temp.como(u_beto, 'select public.complete_my_welcome(''otro'')::text') like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('Beto: elige Bienvenido',
    pg_temp.como(u_beto, 'select public.complete_my_welcome(''male'')::text'), 'true');
  insert into _t values ('Beto: queda guardado en su perfil',
    (select gender from public.profiles where id = u_beto::uuid), 'male');
  insert into _t values ('Beto: la bienvenida no vuelve a salir',
    pg_temp.como(u_beto, 'select (public.get_my_welcome()->>''needs_welcome'')'), 'false');

  -- Corrección desde Mi perfil y permisos.
  insert into _t values ('Beto corrige su dato desde Mi perfil',
    pg_temp.como(u_beto, 'select public.set_my_gender(''female'')::text'), 'true');
  insert into _t values ('la corrección cambia solo su perfil',
    (select gender from public.profiles where id = u_ana::uuid), 'female');
  insert into _t values ('nadie escribe la columna directamente',
    case when pg_temp.como(u_beto, format('update public.profiles set gender = ''male'' where id = %L returning ''x''', u_beto)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('nadie marca la bienvenida directamente',
    case when pg_temp.como(u_beto, format('update public.profiles set welcomed_at = null where id = %L returning ''x''', u_beto)) like 'ERROR:%' then 'bloqueado' else 'PERMITIDO' end, 'bloqueado');
  insert into _t values ('visitante sin sesión no consulta la bienvenida',
    (select case when has_function_privilege('anon','public.get_my_welcome()','execute') then 'PERMITIDO' else 'bloqueado' end), 'bloqueado');
  insert into _t values ('visitante sin sesión no cambia el dato',
    (select case when has_function_privilege('anon','public.set_my_gender(text)','execute') then 'PERMITIDO' else 'bloqueado' end), 'bloqueado');
  declare v text := 'PERMITIDO';
  begin
    begin
      update public.invitation_requests set gender = 'otro' where id = req;
    exception when others then v := 'bloqueado'; end;
    insert into _t values ('la solicitud rechaza valores inventados', v, 'bloqueado');
  end;

  for r in select * from _t loop
    total := total + 1;
    if r.actual is distinct from r.esperado then
      fails := array_append(fails, format('%s: esperado %s, obtenido %s', r.paso, r.esperado, r.actual));
    end if;
  end loop;
  if array_length(fails,1) > 0 then
    raise exception E'BIENVENIDA FALLIDA (% de %):\n%', array_length(fails,1), total, array_to_string(fails, E'\n');
  end if;
  raise notice 'Bienvenida OK: % comprobaciones', total;
end $$;

rollback;
