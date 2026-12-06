-- FDC-101 · Preguntas de comprensión por clase (5 por clase; el sistema sortea 3 a cada estudiante).
-- Borrador para revisión doctrinal. Se ejecuta DESPUÉS de la migración 29. Repetible: borra y vuelve a cargar el banco de FDC-101.
-- Las clases se buscan por su título, así que sirve igual en Staging y en producción (producción solo con la orden literal).
-- correct_index empieza en 0 (0 = primera opción).

delete from public.lesson_check_questions q
using public.lessons l
where q.lesson_id = l.id and l.title like 'Clase _ · %' and l.title in (
  'Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
  'Clase 2 · Comunicar para servir: comunicación y ministerio',
  'Clase 3 · Seis principios para comunicar con propósito',
  'Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento');

with q(lesson_title, prompt, options, correct_index, explanation) as (values
-- CLASE 1
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 'En Génesis 3:8-9, cuando Dios pregunta «¿Dónde estás tú?», ¿qué nos enseña sobre la comunicación?',
 '["Que la comunicación es solo una habilidad técnica","Que Dios solo se comunica con los líderes","Que la relación con Dios se expresa en diálogo: Dios busca al ser humano y le habla","Que Dios no necesita preguntar nada"]'::jsonb, 2,
 'En Génesis 3:8-9 Dios busca al hombre y le pregunta: la relación con Dios se expresa en diálogo.'),
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 '¿Cuál de estas tres ideas corresponde al «testimonio» en la clase?',
 '["Lo que se dice","El volumen de la voz","El deber de responder por lo dicho","Lo que respalda lo que se dice"]'::jsonb, 3,
 'La palabra es lo que se dice; el testimonio es lo que lo respalda; la responsabilidad es responder por lo dicho.'),
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 'Según la clase, Mateo 12:36-37 se relaciona con…',
 '["La responsabilidad de responder por lo dicho","El testimonio","La palabra","La traducción de la Biblia"]'::jsonb, 0,
 'Mateo 12:36-37 ilustra la responsabilidad: hay que responder por lo que se dice.'),
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 'En Éxodo 4:10-12, Moisés dice que no es elocuente. ¿Qué lección deja Dios?',
 '["Que solo los elocuentes deben servir","Que la capacidad viene de Dios y la falta de experiencia no es excusa para no servir","Que Moisés debía callarse","Que Dios no usa a personas con dificultades"]'::jsonb, 1,
 'Dios promete estar con la boca de Moisés: la capacidad viene de él.'),
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 'En Nehemías 8:8, ¿qué se destaca de comunicar bien?',
 '["Hablar muy rápido","Evitar las preguntas","Usar palabras complicadas","Leer la ley, explicar el sentido y lograr que el pueblo entienda"]'::jsonb, 3,
 'Comunicar es lograr que el otro comprenda, no solo hablar.'),
-- CLASE 2
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 'Según la clase, ¿quién debe ser el protagonista del trabajo de comunicaciones?',
 '["El mensaje y las personas que lo reciben","El equipo de medios","El comunicador","La congregación más grande"]'::jsonb, 0,
 'El protagonista no es el comunicador sino el mensaje y las personas que lo reciben.'),
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 '¿Cuáles son los dos grandes propósitos de la comunicación de la Iglesia?',
 '["Informar y entretener","Vender y promocionar","Evangelizar y edificar","Opinar y debatir"]'::jsonb, 2,
 'Evangelizar es anunciar el evangelio a quien no lo conoce; edificar es fortalecer a quienes ya creen.'),
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 'Un comunicado del distrito sobre una convención es un mensaje…',
 '["Evangelístico","De edificación","Informativo","Institucional"]'::jsonb, 3,
 'Los mensajes que comunican decisiones u orientaciones de la Iglesia son institucionales.'),
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 'Sobre el mensaje y el receptor, la clase enseña que…',
 '["El mensaje no cambia, pero la forma se adapta al receptor","El mensaje y la forma deben cambiar","Solo importa el mensaje","Solo importa el receptor"]'::jsonb, 0,
 'El evangelio es el mismo; la forma se adapta a la edad, el lenguaje y la situación de quien lo recibe.'),
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 'Según 1 Corintios 3:6-9, el comunicador trabaja como…',
 '["Competidor de otros ministerios","Único responsable de la obra","Colaborador dentro de un equipo","Espectador"]'::jsonb, 2,
 'Pablo plantó, Apolos regó y Dios dio el crecimiento: todos son colaboradores.'),
-- CLASE 3
('Clase 3 · Seis principios para comunicar con propósito',
 '¿Cuáles son los seis principios de la clase?',
 '["Claridad, tecnología, pertinencia, estilo, prudencia y alcance","Rapidez, volumen, color, estilo, fama y alcance","Verdad, humor, rapidez, amor, fama y coherencia","Verdad, claridad, pertinencia, amor, prudencia y coherencia"]'::jsonb, 3,
 'Los seis principios son verdad, claridad, pertinencia, amor y respeto, prudencia y coherencia.'),
('Clase 3 · Seis principios para comunicar con propósito',
 'El anuncio «Vigilia el viernes, no falten» incumple principalmente…',
 '["La verdad","El amor","La claridad (faltan hora, lugar y para quién)","La coherencia"]'::jsonb, 2,
 'Un anuncio claro responde qué, cuándo, dónde, para quién y qué debo hacer.'),
('Clase 3 · Seis principios para comunicar con propósito',
 'Publicar «Más de 500 personas recibieron a Cristo» sin haber hecho el conteo incumple…',
 '["La pertinencia","La verdad","La prudencia únicamente","Ninguno"]'::jsonb, 1,
 'No se deben inventar ni inflar cifras: el principio de la verdad.'),
('Clase 3 · Seis principios para comunicar con propósito',
 'Compartir en el grupo un accidente de un hermano antes de confirmarlo con la familia incumple…',
 '["La prudencia","La claridad","La coherencia","Ninguno"]'::jsonb, 0,
 'Prudencia: verificar antes de compartir y no publicar con prisa.'),
('Clase 3 · Seis principios para comunicar con propósito',
 'Según Mateo 18:15, cuando hay un problema con un hermano, primero se debe…',
 '["Publicarlo para que todos opinen","Escribir una indirecta en el grupo","Ignorarlo para siempre","Hablarlo en privado con esa persona"]'::jsonb, 3,
 'Jesús manda hablar primero en privado; no se resuelven conflictos en público.'),
-- CLASE 4
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 '¿Cuál de estas NO es una de las cinco necesidades de comunicación de la congregación en la clase?',
 '["Informar","Competir","Integrar","Coordinar"]'::jsonb, 1,
 'Las cinco son informar, integrar, edificar, alcanzar y coordinar.'),
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 'Una diferencia entre comunicación interna y externa es que la externa debe…',
 '["Usar lenguaje sencillo que un visitante entienda","Usar términos que solo la iglesia conoce","Evitar redes sociales","Dirigirse solo a los líderes"]'::jsonb, 0,
 'En la comunicación externa se usa lenguaje sencillo, sin palabras que un visitante no entienda.'),
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 'En Hechos 15:22-31, ¿qué característica tuvo la comunicación de la decisión de Jerusalén?',
 '["Fue improvisada y sin autorización","Se publicó sin explicar el contexto","Fue autorizada, clara y entregada con mensajeros de confianza","La enviaron personas desconocidas"]'::jsonb, 2,
 'La decisión fue autorizada, escrita con claridad, enviada con mensajeros y leída a la congregación.'),
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 'Un joven quiere responder en los comentarios a alguien que criticó a la iglesia. Según las preguntas de discernimiento, lo primero es revisar si…',
 '["La crítica es falsa","Su respuesta será viral","Tiene tiempo libre","Está autorizado para hablar en nombre de la congregación"]'::jsonb, 3,
 'La pregunta 4: ¿está autorizado? Se consulta primero con el responsable.'),
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 'Una de las cinco preguntas de discernimiento antes de publicar es…',
 '["¿Cuántos «me gusta» tendrá?","¿Para qué y para quién es?","¿Quién más lo publicó?","¿Cuánto cuesta?"]'::jsonb, 1,
 'Las cinco: ¿para qué?, ¿para quién?, ¿pasa el filtro?, ¿está autorizado?, ¿por dónde y cuándo?')
)
insert into public.lesson_check_questions (district_id, lesson_id, prompt, options, correct_index, explanation)
select l.district_id, l.id, q.prompt, q.options, q.correct_index, q.explanation
from q join public.lessons l on l.title = q.lesson_title;
