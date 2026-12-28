-- 20270101000035 · Correcciones del Nivel I pedidas por José (26 y 27 dic 2026)
--
-- Quién dirige y quién habla en cada nivel, comités que asesoran, otras traducciones de la
-- Biblia, enlace a los Artículos de Fe, nombre en redes («IPUC X») y nuevo caso de ética.
--
-- Alcance: solo texto visible de lecciones, dos actividades y una opción de la evaluación
-- final de Identidad doctrinal (con su clave). No cambia estructura, puntajes ni permisos.
-- No desactiva ningún disparador: actúa en nombre del administrador nacional dentro de la
-- transacción, como la migración 32. Cada frase debe aparecer exactamente una vez; si no, falla
-- y no se guarda nada.

create or replace function pg_temp.una_vez(t text, viejo text, nuevo text)
returns text language plpgsql immutable as $$
begin
  if (length(t) - length(replace(t, viejo, ''))) <> length(viejo) then
    raise exception 'La frase no aparece exactamente una vez: %', viejo;
  end if;
  return replace(t, viejo, nuevo);
end $$;

select set_config(
  'request.jwt.claims',
  json_build_object(
    'sub', (select ura.user_id
              from public.user_role_assignments ura
              join public.roles r on r.id = ura.role_id
             where r.role_key = 'national_admin'
             order by ura.user_id
             limit 1)::text,
    'role', 'authenticated'
  )::text,
  true
);

do $$
declare
  v_id uuid;
  v_texto text;
  v_viejo constant text := 'La autorización para hablar en nombre de la Iglesia';
  v_nuevo constant text := 'La autorización para dar la palabra oficial en un nivel de la Iglesia';
  v_n int;
begin
  select id, content->>'markdown' into strict v_id, v_texto from public.lessons
   where status = 'published' and title = 'Clase 1 · Quiénes somos: identidad e historia de la IPUC';
  v_texto := pg_temp.una_vez(v_texto,
    '| Nacional | Las autoridades nacionales de la Iglesia |',
    '| Nacional | El consistorio de ancianos |');
  v_texto := pg_temp.una_vez(v_texto,
    '| Distrital | La presidencia y los departamentos del distrito, como el DECOM |',
    '| Distrital | El supervisor y los presbíteros |');
  v_texto := pg_temp.una_vez(v_texto,
    '| Local | El pastor y los líderes de la congregación |',
    '| Local | El pastor y la junta local |');
  v_texto := pg_temp.una_vez(v_texto,
    'En el distrito, los departamentos apoyan a las congregaciones y coordinan',
    'En el distrito, los comités asesoran a las congregaciones y coordinan');
  update public.lessons set content = jsonb_set(content, '{markdown}', to_jsonb(v_texto)) where id = v_id;

  select id, content->>'markdown' into strict v_id, v_texto from public.lessons
   where status = 'published' and title = 'Clase 2 · Lo que creemos: fundamentos doctrinales y comunicación';
  v_texto := pg_temp.una_vez(v_texto,
    'Muchas de esas piezas vienen de otras tradiciones y pueden',
    'Muchas de esas piezas usan otras traducciones de la Biblia y pueden');
  v_texto := pg_temp.una_vez(v_texto,
    'En esta clase el estudiante los lee completos en el texto oficial que entrega la Escuela.',
    'En esta clase el estudiante los lee completos en el sitio oficial de la IPUC, donde aparecen con el título «Doctrinas Fundamentales»: https://ipuc.org.co/en-que-creemos.');
  v_texto := pg_temp.una_vez(v_texto,
    'No usar fórmulas o imágenes de otras tradiciones que',
    'No usar fórmulas o imágenes de otras iglesias que');
  v_texto := pg_temp.una_vez(v_texto,
    'Con fidelidad al texto oficial',
    'Con fidelidad al texto publicado por la IPUC');
  v_texto := pg_temp.una_vez(v_texto,
    'viene de otra tradición y no corresponde',
    'viene de otra iglesia y no corresponde');
  update public.lessons set content = jsonb_set(content, '{markdown}', to_jsonb(v_texto)) where id = v_id;

  select id, content->>'markdown' into strict v_id, v_texto from public.lessons
   where status = 'published' and title = 'Clase 3 · Cómo nos presentamos: identidad corporativa';
  v_texto := pg_temp.una_vez(v_texto,
    '(por ejemplo, IPUC seguido del nombre del sector o municipio).',
    '(por ejemplo, IPUC seguido del nombre del sector o municipio). En redes sociales cada congregación se nombra con la sigla y su nombre: «IPUC Central».');
  update public.lessons set content = jsonb_set(content, '{markdown}', to_jsonb(v_texto)) where id = v_id;

  select id, content->>'markdown' into strict v_id, v_texto from public.lessons
   where status = 'published' and title = 'Clase 4 · Quién habla y cómo: comunicación en el contexto IPUC';
  v_texto := pg_temp.una_vez(v_texto,
    'Una vocería es la autorización para hablar en nombre de la Iglesia.',
    'Una vocería es la autorización para dar la palabra oficial en un nivel de la Iglesia. Ningún pastor habla a nombre de la IPUC: eso le corresponde solo al presidente.');
  v_texto := pg_temp.una_vez(v_texto,
    '| Vida de la congregación | El pastor o quien él delegue |',
    '| Vida de la congregación | El pastor, que es responsable de lo que dice, o quien él delegue |');
  v_texto := pg_temp.una_vez(v_texto,
    '| La presidencia distrital y sus departamentos |',
    '| El supervisor, encargado de darle voz al distrito |');
  v_texto := pg_temp.una_vez(v_texto,
    '| Posiciones doctrinales u oficiales de la Iglesia | Las autoridades nacionales |',
    '| A nombre de toda la IPUC | Solo el presidente de la Iglesia |');
  update public.lessons set content = jsonb_set(content, '{markdown}', to_jsonb(v_texto)) where id = v_id;

  select id, content->>'markdown' into strict v_id, v_texto from public.lessons
   where status = 'published' and title = 'Clase 2 · Ética de la comunicación';
  v_texto := pg_temp.una_vez(v_texto,
    '(a) Circula la noticia de que un pastor del distrito renunció. Nadie la ha confirmado con el distrito: no se publica.',
    '(a) Llega por WhatsApp que el culto del domingo se cancela. Nadie lo ha confirmado con el pastor: no se publica hasta confirmarlo con él.');
  update public.lessons set content = jsonb_set(content, '{markdown}', to_jsonb(v_texto)) where id = v_id;

  select id, content->>'markdown' into strict v_id, v_texto from public.lessons
   where status = 'published' and title = 'Clase 3 · Tipos de textos';
  v_texto := pg_temp.una_vez(v_texto,
    '«La Presidencia del Distrito 34 informa a las congregaciones que…»',
    '«El supervisor del Distrito 34 informa a las congregaciones que…»');
  update public.lessons set content = jsonb_set(content, '{markdown}', to_jsonb(v_texto)) where id = v_id;

  select id, content->>'markdown' into strict v_id, v_texto from public.lessons
   where status = 'published' and title = 'Clase 5 · Gestión de crisis de comunicación';
  v_texto := pg_temp.una_vez(v_texto,
    'Hay un único vocero autorizado; el equipo no opina públicamente.',
    'Hay un único vocero autorizado: el pastor en la congregación, el supervisor en el distrito y el presidente a nombre de toda la IPUC. El equipo no opina públicamente.');
  update public.lessons set content = jsonb_set(content, '{markdown}', to_jsonb(v_texto)) where id = v_id;

  select id, instructions into strict v_id, v_texto from public.academic_activities
   where status <> 'archived' and title = 'Actividad 2 · Propósito y receptor';
  update public.academic_activities set instructions = pg_temp.una_vez(v_texto,
    '«La presidencia distrital informa las fechas de la próxima convención.»',
    '«El supervisor del distrito informa las fechas de la próxima convención.»') where id = v_id;

  select id, instructions into strict v_id, v_texto from public.academic_activities
   where status <> 'archived' and title = 'Actividad 2 · Revisor doctrinal';
  update public.academic_activities set instructions = pg_temp.una_vez(v_texto,
    '(1) Lee los Artículos de Fe y escribe,',
    '(1) Lee los Artículos de Fe, publicados en el sitio de la IPUC como «Doctrinas Fundamentales» (https://ipuc.org.co/en-que-creemos), y escribe,') where id = v_id;

  -- Evaluación final de Identidad doctrinal: la opción y su clave cambian juntas.
  if exists (select 1 from public.academic_assessment_responses r
              join public.academic_assessment_questions q on q.id = r.question_id
             where q.prompt = 'Una vocería es:') then
    raise exception 'Ya hay respuestas guardadas para esta pregunta; revisar antes de cambiarla';
  end if;
  select id into strict v_id from public.academic_assessment_questions
   where prompt = 'Una vocería es:' and options ? v_viejo;
  update public.academic_assessment_questions
     set options = (select jsonb_agg(case when e.v = v_viejo then v_nuevo else e.v end order by e.n)
                      from jsonb_array_elements_text(options) with ordinality e(v, n))
   where id = v_id;
  update private.academic_assessment_answer_keys
     set answer_key = to_jsonb(v_nuevo), updated_at = now()
   where question_id = v_id and answer_key = to_jsonb(v_viejo);
  get diagnostics v_n = row_count;
  if v_n <> 1 then raise exception 'La clave de la pregunta no coincide'; end if;

  -- Comprobación: no debe quedar nada de lo corregido en contenido vigente.
  select count(*) into v_n from public.lessons
   where status = 'published'
     and content::text ~* 'presidencia|otras? tradici|texto oficial|autoridades nacionales|renunci|departamentos apoyan';
  if v_n > 0 then raise exception 'Quedan % lecciones con textos sin corregir', v_n; end if;
end $$;

select set_config('request.jwt.claims', '', true);
