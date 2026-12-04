-- Rendimiento de lectura del estudiante (prueba de carga del 4 dic 2026, prueba 9).
--
-- PROBLEMA: en las políticas de LECTURA de estas tablas, la rama "soy gestor" (funciones SECURITY DEFINER que
-- consultan perfiles, roles y asignaciones) iba PRIMERO. Postgres evalúa un OR de izquierda a derecha, así que a
-- cada estudiante se le ejecutaban esas funciones por cada fila, aunque la rama barata ("es mi matrícula",
-- "está publicado") ya bastaba para dejarlo pasar. Medido en Staging: ~87 ms (actividades asignadas) y ~81 ms
-- (lecciones del curso) con datos mínimos.
--
-- CAMBIO: SOLO se reordena el OR para que la rama barata vaya primero. No se agrega, quita ni cambia ninguna
-- condición: cada política deja ver exactamente las mismas filas que antes (OR es conmutativo y las funciones
-- son STABLE, sin efectos laterales). Las políticas de escritura no se tocan.
--
-- ALTER POLICY conserva nombre, comando y roles; solo reemplaza la expresión USING.

-- 1) Asignaciones de actividad: primero "es mi matrícula", después "soy gestor".
alter policy academic_activity_assignments_select_scope on public.academic_activity_assignments
  using (
    exists (
      select 1
      from public.course_enrollments e
      where e.id = academic_activity_assignments.enrollment_id
        and e.user_id = (select auth.uid())
    )
    or private.can_manage_activity_assignment(activity_id, district_id, null::uuid)
  );

-- 2) Actividades: primero "está publicada y me la asignaron", después "soy gestor del curso".
alter policy academic_activities_select_scope on public.academic_activities
  using (
    (
      status = 'published'
      and exists (
        select 1
        from public.academic_activity_assignments aa
        join public.course_enrollments e
          on e.id = aa.enrollment_id
         and e.course_id = academic_activities.course_id
         and e.district_id = academic_activities.district_id
        where aa.activity_id = academic_activities.id
          and aa.district_id = academic_activities.district_id
          and aa.status = 'active'
          and e.user_id = (select auth.uid())
          and e.status = 'active'
      )
    )
    or private.can_manage_course_resources(course_id)
  );

-- 3) Módulos del curso: primero la rama "publicado" (consultas por índice), después las de gestor.
alter policy course_modules_select_scope on public.course_modules
  using (
    (
      status = 'published'
      and exists (
        select 1
        from public.courses c
        join public.academic_programs p
          on p.id = c.program_id
         and p.district_id = c.district_id
        where c.id = course_modules.course_id
          and c.district_id = course_modules.district_id
          and c.status = 'published'
          and p.status = 'published'
      )
      and private.can_view_academic_catalog(district_id, 'published'::text)
    )
    or private.can_manage_academic_catalog(district_id)
    or private.can_manage_course_resources(course_id)
  );

-- 4) Cursos: misma idea.
alter policy courses_select_scope on public.courses
  using (
    (
      status = 'published'
      and exists (
        select 1
        from public.academic_programs p
        where p.id = courses.program_id
          and p.district_id = courses.district_id
          and p.status = 'published'
      )
      and private.can_view_academic_catalog(district_id, 'published'::text)
    )
    or private.can_manage_academic_catalog(district_id)
    or private.can_manage_course_resources(id)
  );

-- 5) Lecciones: misma idea.
alter policy lessons_select_scope on public.lessons
  using (
    (
      status = 'published'
      and exists (
        select 1
        from public.course_modules cm
        join public.courses c
          on c.id = cm.course_id
         and c.district_id = cm.district_id
        join public.academic_programs p
          on p.id = c.program_id
         and p.district_id = c.district_id
        where cm.id = lessons.module_id
          and cm.district_id = lessons.district_id
          and cm.status = 'published'
          and c.status = 'published'
          and p.status = 'published'
      )
      and private.can_view_academic_catalog(district_id, 'published'::text)
    )
    or private.can_manage_academic_catalog(district_id)
    or private.can_manage_lesson_resources_for_lesson(id)
  );

-- 6) Programas académicos: misma idea (los cursos, módulos y lecciones publicados dependen de esta política).
alter policy academic_programs_select_scope on public.academic_programs
  using (
    (status = 'published' and private.can_view_academic_catalog(district_id, 'published'::text))
    or private.can_manage_academic_catalog(district_id)
    or private.can_manage_academic_program_courses(id, district_id)
  );
