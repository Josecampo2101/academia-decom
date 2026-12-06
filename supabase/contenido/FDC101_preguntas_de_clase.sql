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
 '["Que la relación con Dios se expresa en diálogo: Dios busca al ser humano y le habla","Que Dios solo se comunica con los líderes","Que la comunicación es solo una habilidad técnica","Que Dios no necesita preguntar nada"]'::jsonb, 0,
 'En Génesis 3:8-9 Dios busca al hombre y le pregunta: la relación con Dios se expresa en diálogo.'),
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 '¿Cuál de estas tres ideas corresponde al «testimonio» en la clase?',
 '["Lo que se dice","Lo que respalda lo que se dice","El deber de responder por lo dicho","El volumen de la voz"]'::jsonb, 1,
 'La palabra es lo que se dice; el testimonio es lo que lo respalda; la responsabilidad es responder por lo dicho.'),
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 'Según la clase, Mateo 12:36-37 se relaciona con…',
 '["La palabra","El testimonio","La responsabilidad de responder por lo dicho","La traducción de la Biblia"]'::jsonb, 2,
 'Mateo 12:36-37 ilustra la responsabilidad: hay que responder por lo que se dice.'),
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 'En Éxodo 4:10-12, Moisés dice que no es elocuente. ¿Qué lección deja Dios?',
 '["Que solo los elocuentes deben servir","Que la capacidad viene de Dios y la falta de experiencia no es excusa para no servir","Que Moisés debía callarse","Que Dios no usa a personas con dificultades"]'::jsonb, 1,
 'Dios promete estar con la boca de Moisés: la capacidad viene de él.'),
('Clase 1 · Dios habla: la comunicación en la perspectiva bíblica',
 'En Nehemías 8:8, ¿qué se destaca de comunicar bien?',
 '["Hablar muy rápido","Leer la ley, explicar el sentido y lograr que el pueblo entienda","Usar palabras complicadas","Evitar las preguntas"]'::jsonb, 1,
 'Comunicar es lograr que el otro comprenda, no solo hablar.'),
-- CLASE 2
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 'Según la clase, ¿quién debe ser el protagonista del trabajo de comunicaciones?',
 '["El comunicador","El equipo de medios","El mensaje y las personas que lo reciben","La congregación más grande"]'::jsonb, 2,
 'El protagonista no es el comunicador sino el mensaje y las personas que lo reciben.'),
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 '¿Cuáles son los dos grandes propósitos de la comunicación de la Iglesia?',
 '["Informar y entretener","Evangelizar y edificar","Vender y promocionar","Opinar y debatir"]'::jsonb, 1,
 'Evangelizar es anunciar el evangelio a quien no lo conoce; edificar es fortalecer a quienes ya creen.'),
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 'Un comunicado del distrito sobre una convención es un mensaje…',
 '["Evangelístico","De edificación","Informativo","Institucional"]'::jsonb, 3,
 'Los mensajes que comunican decisiones u orientaciones de la Iglesia son institucionales.'),
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 'Sobre el mensaje y el receptor, la clase enseña que…',
 '["El mensaje y la forma deben cambiar","El mensaje no cambia, pero la forma se adapta al receptor","Solo importa el mensaje","Solo importa el receptor"]'::jsonb, 1,
 'El evangelio es el mismo; la forma se adapta a la edad, el lenguaje y la situación de quien lo recibe.'),
('Clase 2 · Comunicar para servir: comunicación y ministerio',
 'Según 1 Corintios 3:6-9, el comunicador trabaja como…',
 '["Competidor de otros ministerios","Colaborador dentro de un equipo","Único responsable de la obra","Espectador"]'::jsonb, 1,
 'Pablo plantó, Apolos regó y Dios dio el crecimiento: todos son colaboradores.'),
-- CLASE 3
('Clase 3 · Seis principios para comunicar con propósito',
 '¿Cuáles son los seis principios de la clase?',
 '["Verdad, claridad, pertinencia, amor, prudencia y coherencia","Rapidez, volumen, color, estilo, fama y alcance","Verdad, humor, rapidez, amor, fama y coherencia","Claridad, tecnología, pertinencia, estilo, prudencia y alcance"]'::jsonb, 0,
 'Los seis principios son verdad, claridad, pertinencia, amor y respeto, prudencia y coherencia.'),
('Clase 3 · Seis principios para comunicar con propósito',
 'El anuncio «Vigilia el viernes, no falten» incumple principalmente…',
 '["La verdad","La claridad (faltan hora, lugar y para quién)","El amor","La coherencia"]'::jsonb, 1,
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
 '["Publicarlo para que todos opinen","Hablarlo en privado con esa persona","Ignorarlo para siempre","Escribir una indirecta en el grupo"]'::jsonb, 1,
 'Jesús manda hablar primero en privado; no se resuelven conflictos en público.'),
-- CLASE 4
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 '¿Cuál de estas NO es una de las cinco necesidades de comunicación de la congregación en la clase?',
 '["Informar","Integrar","Competir","Coordinar"]'::jsonb, 2,
 'Las cinco son informar, integrar, edificar, alcanzar y coordinar.'),
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 'Una diferencia entre comunicación interna y externa es que la externa debe…',
 '["Usar términos que solo la iglesia conoce","Usar lenguaje sencillo que un visitante entienda","Evitar redes sociales","Dirigirse solo a los líderes"]'::jsonb, 1,
 'En la comunicación externa se usa lenguaje sencillo, sin palabras que un visitante no entienda.'),
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 'En Hechos 15:22-31, ¿qué característica tuvo la comunicación de la decisión de Jerusalén?',
 '["Fue improvisada y sin autorización","Fue autorizada, clara y entregada con mensajeros de confianza","Se publicó sin explicar el contexto","La enviaron personas desconocidas"]'::jsonb, 1,
 'La decisión fue autorizada, escrita con claridad, enviada con mensajeros y leída a la congregación.'),
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 'Un joven quiere responder en los comentarios a alguien que criticó a la iglesia. Según las preguntas de discernimiento, lo primero es revisar si…',
 '["Está autorizado para hablar en nombre de la congregación","Su respuesta será viral","Tiene tiempo libre","La crítica es falsa"]'::jsonb, 0,
 'La pregunta 4: ¿está autorizado? Se consulta primero con el responsable.'),
('Clase 4 · Comunicar en la congregación: necesidades, canales y discernimiento',
 'Una de las cinco preguntas de discernimiento antes de publicar es…',
 '["¿Cuántos «me gusta» tendrá?","¿Para qué y para quién es?","¿Quién más lo publicó?","¿Cuánto cuesta?"]'::jsonb, 1,
 'Las cinco: ¿para qué?, ¿para quién?, ¿pasa el filtro?, ¿está autorizado?, ¿por dónde y cuándo?')
)
insert into public.lesson_check_questions (district_id, lesson_id, prompt, options, correct_index, explanation)
select l.district_id, l.id, q.prompt, q.options, q.correct_index, q.explanation
from q join public.lessons l on l.title = q.lesson_title;
