-- T32 (PROVISIONAL hasta decidir T30): verificación pública de certificados por código.
-- Única función abierta a visitantes sin sesión. Devuelve lo mínimo: nombre abreviado, curso, fecha y estado.
-- No devuelve el motivo de revocación, ni identificadores internos, ni datos de contacto.
-- Un código inexistente devuelve cero filas (no revela si el código "casi" existe).

create or replace function public.verify_certificate(p_code text)
returns table (
  holder_name_masked text,
  course_title text,
  issued_at timestamptz,
  status text,
  revoked_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $function$
  select
    -- Nombre abreviado: primer nombre completo y las demás palabras solo con inicial ("María P. G.").
    split_part(trim(c.holder_name), ' ', 1)
      || coalesce(
        (
          select ' ' || string_agg(left(w, 1) || '.', ' ')
          from unnest((string_to_array(trim(c.holder_name), ' '))[2:]) as w
          where w <> ''
        ),
        ''
      ),
    c.course_title,
    c.issued_at,
    c.status,
    c.revoked_at
  from public.certificates c
  where c.code = upper(trim(coalesce(p_code, '')))
    and length(trim(coalesce(p_code, ''))) between 8 and 32
  limit 1;
$function$;

revoke all on function public.verify_certificate(text) from public;
grant execute on function public.verify_certificate(text) to anon, authenticated;
