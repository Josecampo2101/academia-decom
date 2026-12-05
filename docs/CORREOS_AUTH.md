# Correos de acceso de Supabase Auth en español (T39)

Los correos de la **solicitud** (recibida, aprobada, no aprobada) los envía la propia aplicación, ya están en español y con la marca.
Los de **confirmar cuenta** y **restablecer contraseña** los envía Supabase Auth y vienen en inglés y sin marca hasta que se cambien en el panel.
Esto no se puede hacer desde el código: son dos cambios en el panel de Supabase (producción y, si quieres probar antes, Staging).

## 1. Remitente propio (importante para el piloto)

El correo integrado de Supabase está limitado a unos pocos mensajes por hora y no sirve para un piloto de más de 100 personas.
Configura el mismo Gmail del distrito como SMTP de Auth:

Panel → **Authentication → Emails → SMTP Settings** → activar «Enable custom SMTP».

| Campo        | Valor                                                              |
| ------------ | ------------------------------------------------------------------ |
| Sender email | rsdistrito34@gmail.com                                             |
| Sender name  | Escuela de Comunicadores D34                                       |
| Host         | smtp.gmail.com                                                     |
| Port         | 465                                                                |
| Username     | rsdistrito34@gmail.com                                             |
| Password     | la misma clave de aplicación de Google que ya usa la aplicación    |

Gmail permite unos 500 mensajes al día por cuenta: alcanza para el piloto. Con un dominio propio se pasaría después a Resend.

## 2. Plantillas en español

Panel → **Authentication → Emails → Templates**. Pega el asunto y el cuerpo de cada una.

### Confirm signup

Asunto: `Confirma tu correo — Escuela de Comunicadores D34`

```html
<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#102D4D">
  <div style="background:#102D4D;padding:28px;border-radius:16px 16px 0 0;color:white">
    <p style="margin:0;color:#55D1C4;font-size:12px;letter-spacing:2px;font-weight:bold">ESCUELA DE COMUNICADORES D34</p>
    <h1 style="margin:14px 0 0;font-size:24px">Confirma tu correo</h1>
  </div>
  <div style="padding:28px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 16px 16px">
    <p>Hola.</p>
    <p>Para activar tu cuenta en la Escuela de Comunicadores D34, confirma que este correo es tuyo.</p>
    <p style="margin:28px 0">
      <a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#087DB5;color:white;text-decoration:none;padding:14px 22px;border-radius:10px;font-weight:bold">Confirmar mi correo</a>
    </p>
    <p style="font-size:12px;color:#64748b;word-break:break-all">Si el botón no funciona, copia este enlace: {{ .ConfirmationURL }}</p>
    <p style="color:#64748b;font-size:12px;margin-top:28px">Si no pediste esta cuenta, ignora este mensaje.</p>
  </div>
</div>
```

### Reset password

Asunto: `Restablece tu contraseña — Escuela de Comunicadores D34`

```html
<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#102D4D">
  <div style="background:#102D4D;padding:28px;border-radius:16px 16px 0 0;color:white">
    <p style="margin:0;color:#55D1C4;font-size:12px;letter-spacing:2px;font-weight:bold">ESCUELA DE COMUNICADORES D34</p>
    <h1 style="margin:14px 0 0;font-size:24px">Restablece tu contraseña</h1>
  </div>
  <div style="padding:28px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 16px 16px">
    <p>Hola.</p>
    <p>Recibimos una solicitud para cambiar la contraseña de tu cuenta. Si fuiste tú, usa este botón:</p>
    <p style="margin:28px 0">
      <a href="{{ .ConfirmationURL }}" style="display:inline-block;background:#087DB5;color:white;text-decoration:none;padding:14px 22px;border-radius:10px;font-weight:bold">Elegir nueva contraseña</a>
    </p>
    <p style="font-size:12px;color:#64748b;word-break:break-all">Si el botón no funciona, copia este enlace: {{ .ConfirmationURL }}</p>
    <p style="color:#64748b;font-size:12px;margin-top:28px">Si no fuiste tú, ignora este mensaje: tu contraseña actual sigue igual.</p>
  </div>
</div>
```

### Change email address (solo si se usa el cambio de correo)

Asunto: `Confirma tu nuevo correo — Escuela de Comunicadores D34`. Mismo diseño, con el texto «Confirma que {{ .NewEmail }} es tu nuevo correo» y el botón `{{ .ConfirmationURL }}`.

## 3. Cómo comprobarlo

1. Guardar SMTP y plantillas.
2. En la pantalla de inicio de sesión usar «¿Olvidaste tu contraseña?» con un correo real y revisar que llegue en español, con la marca y desde «Escuela de Comunicadores D34».
3. Crear una cuenta de prueba desde un enlace de invitación y revisar el correo de confirmar.
