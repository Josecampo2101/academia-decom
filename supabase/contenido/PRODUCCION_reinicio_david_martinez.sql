-- SOLO PRODUCCIÓN, SOLO con la orden literal «aplícalo en producción».
-- Reinicia el avance y las evaluaciones de la cuenta de pruebas David Martinez (user_id 9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0).
-- NO borra la cuenta, el rol, la membresía ni la matrícula (queda activa en FDC-101).
-- Conteo antes (solo lectura, 6-dic-2026): 4 avances de clase, 1 intento de evaluación con 20 respuestas, 2 insignias,
-- 0 entregas, 0 certificados, 0 notas de tutor. No se puede deshacer; hay respaldo cada 12 h.
-- Orden de ejecución: 1) migración 29  2) este reinicio  3) banco de preguntas (FDC101_preguntas_de_clase.sql).

begin;
with u as (select '9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0'::uuid id),
     e as (select id from public.course_enrollments where user_id = (select id from u))
delete from public.academic_assessment_responses
where attempt_id in (select id from public.academic_assessment_attempts where user_id = (select id from u));

delete from public.academic_assessment_attempts where user_id = '9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0';

delete from public.lesson_progress
where enrollment_id in (select id from public.course_enrollments where user_id = '9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0');

-- Las 2 insignias vienen del avance; se quitan para empezar de cero (se vuelven a ganar al avanzar).
delete from public.student_badges where user_id = '9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0';

-- Comprobación: debe dar 0 en las cuatro columnas y 1 matrícula activa.
select
  (select count(*) from public.lesson_progress lp join public.course_enrollments e on e.id = lp.enrollment_id where e.user_id = '9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0') as avances,
  (select count(*) from public.academic_assessment_attempts where user_id = '9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0') as intentos,
  (select count(*) from public.student_badges where user_id = '9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0') as insignias,
  (select count(*) from public.course_enrollments where user_id = '9cfa68a6-49d4-44d3-b8a0-4ab5bf33d5d0' and status = 'active') as matricula_activa;
commit;
