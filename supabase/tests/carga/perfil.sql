-- Perfil de las consultas de un estudiante (EXPLAIN ANALYZE) para ver cuál es lenta. SOLO Staging, no cambia datos.
begin;
select id as uid from auth.users where email = 'carga7@carga.test' \gset
set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub', :'uid', 'role', 'authenticated')::text, true);
\echo '--- record_my_access'
explain (analyze, timing on, costs off) select public.record_my_access();
\echo '--- course_enrollments'
explain (analyze, timing on, costs off) select count(*) from public.course_enrollments where user_id = :'uid'::uuid;
\echo '--- academic_activity_assignments'
explain (analyze, timing on, costs off, buffers) select id, status from public.academic_activity_assignments order by id limit 30;
\echo '--- lesson_progress'
explain (analyze, timing on, costs off, buffers) select count(*) from public.lesson_progress;
\echo '--- lessons'
explain (analyze, timing on, costs off, buffers) select id, title from public.lessons order by title limit 50;
rollback;
