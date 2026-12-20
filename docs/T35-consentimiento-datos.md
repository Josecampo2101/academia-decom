# T35 · Aviso de privacidad y autorización de datos personales

> Texto aprobado por la parte jurídica de la IPUC. Versión 2026-12-05. Marco de referencia: Ley 1581 de 2012 y sus decretos reglamentarios (Decreto 1074 de 2015, capítulo 25).

## 1. Quién es el responsable

Iglesia Pentecostal Unida de Colombia (IPUC), institución religiosa con personería jurídica especial (Resolución 1032 del 2 de noviembre de 1995, Ministerio del Interior), NIT 890.102.513-4.
Dirección: Carrera 45 N°16 Sur 12, Medellín · Conmutador: (574) 444 49 52 · Correo: membresia@ipuc.org.co.
Estos datos y la Política de Tratamiento de Datos Personales de la IPUC son la base de este aviso; la escuela opera bajo el Distrito 34.
Plataforma: Escuela de Comunicadores D34 (DECOM).

## 2. Qué datos pedimos

| Dato                           | Para qué                                                        |
| ------------------------------ | --------------------------------------------------------------- |
| Nombre completo                | Identificarte, inscribirte y emitir certificados                |
| Fecha de nacimiento            | Verificar la edad y, si eres menor, pedir autorización de tu representante |
| Congregación                   | Ubicarte en tu distrito y congregación; asignar tutores y reportes |
| Pastor que te administra       | Que tu pastor pueda acompañar tu proceso formativo              |
| Correo electrónico             | Crear tu cuenta, recuperar contraseña y enviarte avisos de la escuela |
| Número de WhatsApp             | Comunicarnos contigo sobre cursos, fechas y soporte             |

Además, la plataforma guarda lo que haces en ella: lecciones completadas, actividades y evaluaciones enviadas, notas y certificados.

**Dato sensible.** Tu congregación y tu pastor revelan tu pertenencia a una comunidad religiosa, que la ley considera dato sensible. Por eso: la escuela los pide como obligatorios para poder asignarte un tutor, acompañar tu proceso y medir la formación por congregación y distrito, y solo se usan para esos fines.

## 3. Para qué los usamos

1. Gestionar tu inscripción, tu avance académico y tus certificados.
2. Que tutores, coordinación de distrito y administración nacional te acompañen y generen reportes de la formación.
3. Contactarte por correo o WhatsApp sobre la escuela.

No los vendemos ni los compartimos con terceros para publicidad. Los proveedores técnicos que alojan la plataforma (almacenamiento y base de datos) los tratan solo para prestar el servicio, por cuenta de la IPUC.

## 4. Quién puede ver tus datos

- Tú, siempre.
- Tus tutores (solo lo académico de tus cursos).
- La coordinación de tu distrito y la administración nacional (perfil, congregación y avance).
- Nadie más dentro de la plataforma.

## 5. Medición de uso

La plataforma registra qué pantallas visitas y cuánto tiempo estás activo en ellas (solo con la pestaña visible y actividad reciente), junto con lo que completas: lecciones, actividades y evaluaciones. Sirve para medir cuántas personas entran, mejorar la escuela y acompañar a quien se atrase. No se guarda tu IP, tu dispositivo ni lo que escribes o respondes. Esta medición hace parte de la misma autorización de la sección 9.

## 6. Tus derechos

Puedes conocer, actualizar y rectificar tus datos; pedir prueba de esta autorización; saber cómo se usan; pedir que se supriman o revocar tu autorización (salvo que exista un deber legal o contractual de conservarlos); y presentar quejas ante la Superintendencia de Industria y Comercio.
Para ejercerlos escribe a membresia@ipuc.org.co, llama al (574) 444 49 52 o ve a la sede (lunes a viernes, 7:00 a. m.–12:30 p. m. y 1:15–5:00 p. m.). Según la política de la IPUC, las consultas se responden en máximo 10 días hábiles (prorrogables 5 más) y los reclamos en máximo 15 días hábiles (prorrogables 8 más).
La política completa de la IPUC está disponible dentro de la plataforma, en Ayuda y en la pantalla de aceptación.

## 7. Cuánto tiempo los guardamos

Dos (2) años contados desde la creación de tu cuenta. Pasado ese tiempo se eliminan o se anonimizan, salvo que la ley obligue a conservarlos.

## 8. Menores de 18 años

La escuela admite menores. Dar datos de menores es facultativo (política IPUC, numeral 5) y requiere la autorización de sus padres o representante legal. Sus datos se tratan buscando siempre su mayor bienestar y no se piden datos que no sean necesarios.
Procedimiento previsto: al registrarse una persona menor de 18 años, el pastor que la administra contacta a su padre, madre o representante legal para obtener la autorización, y el pastor registra que se obtuvo.

## 9. Texto de la casilla de aceptación (primer acceso)

> ☐ He leído el aviso de privacidad y **autorizo de forma libre, previa, expresa e informada** a la Iglesia Pentecostal Unida de Colombia para tratar mis datos personales (incluidos los sensibles de congregación y pastor) con las finalidades descritas, incluida la medición de uso de la sección 5, y el contacto por correo electrónico y WhatsApp.

Sin aceptar no se puede continuar. Se guarda: quién aceptó, la fecha y hora, y la versión del texto aceptada.

## 10. Cómo lo aplica el sistema

1. Tabla con la aceptación por persona: usuario, versión del texto, fecha y hora.
2. Pantalla de aceptación que bloquea el panel hasta aceptar (igual que la inducción en video).
3. Enlace al aviso completo y a la política en Ayuda.
4. La administración nacional enciende la exigencia desde Administración → Uso de la plataforma.


## Aceptación al crear el usuario (casilla explícita, 5 dic 2026)

En la pantalla de activación hay una casilla corta («Acepto el aviso de privacidad y autorizo el tratamiento de mis datos personales por la IPUC») y un enlace «Leer aviso» que abre una ventana con el aviso completo y la política de la IPUC. Leerlo es opcional; marcar la casilla es obligatorio: sin ella el botón «Crear cuenta y activar» queda deshabilitado. El formulario envía `data_consent_version` en los metadatos del registro y el disparador `on_auth_user_created_consent` (migración 23) guarda la prueba (quién, versión y fecha) en `data_consents` solo si esa versión viene con formato válido. Un usuario creado de otra forma no genera aceptación.

Ya no existe la pantalla `/dashboard/aviso-de-datos` (redirige a Ayuda) ni el bloqueo del panel; el aviso se consulta desde Ayuda → «Ver aviso de privacidad». El ajuste `platform_settings.data_consent_required` y las funciones `get_my_data_consent`, `accept_my_data_consent` y `set_data_consent_required` se eliminaron (migración 25). Las cuentas anteriores a este cambio no tienen aceptación registrada. Si cambia el texto se sube `CONSENT_VERSION` en `lib/consent/notice.mjs`.

## Cambio del 20 dic 2026 (autorizado por José)

Se quitaron del aviso las menciones a «tutores», porque desde el 3 dic 2026 no hay tutores
asignados y la coordinación distrital revisa y califica:

- «asignar tutores y generar reportes» → «acompañar tu proceso académico y generar reportes».
- «obligatorios para asignarte un tutor, acompañar tu proceso» → «obligatorios para acompañar tu proceso académico».
- «Quién puede ver tus datos»: se eliminó «Tus tutores (solo lo académico de tus cursos)».

El cambio **reduce** quién ve los datos; no amplía usos. No se subió `CONSENT_VERSION`:
las aceptaciones existentes siguen valiendo y el resumen de aceptaciones no se reinicia.
Conviene informarlo a la parte jurídica de la IPUC.
