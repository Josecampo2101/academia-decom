import { expect, test, type Page } from "@playwright/test";
import { execFileSync } from "node:child_process";

// Flujo de punta a punta con navegador (T15-T19): el estudiante entrega, el tutor pide ajustes,
// el estudiante corrige y reenvía, el tutor califica y el estudiante ve la nota.
// Usa solo las cuentas @pantallas.test que siembra supabase/tests/pantallas/sembrar.sql en Staging.
const PASSWORD = process.env.E2E_PASSWORD ?? "";
const ACTIVITY = "Actividad de pantallas";

async function login(page: Page, who: "estudiante" | "tutor" | "coordinador") {
  await page.goto("/");
  await page.locator("#email").fill(`${who}@pantallas.test`);
  await page.locator("#password").fill(PASSWORD);
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/dashboard/, { timeout: 45_000 });
}

// Una pantalla "sana" no muestra la página de error de la app.
async function expectHealthy(page: Page) {
  await expect(page.getByText(/Algo salió mal|Application error/i)).toHaveCount(0);
  await expect(page.locator("h1").first()).toBeVisible();
}

// Si una prueba falla, imprime en el registro el texto visible de la pantalla (las capturas no se pueden bajar desde el CI).
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status === testInfo.expectedStatus) return;
  const text = await page
    .locator("body")
    .innerText()
    .catch(() => "(sin texto)");
  console.log(
    `\n--- Pantalla al fallar: ${testInfo.title} (${page.url()}) ---\n${text.slice(0, 1800)}\n---`,
  );
});

test.describe.serial("Flujo estudiante ↔ tutor", () => {
  test("el estudiante entra y recorre sus pantallas", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await login(page, "estudiante");
    // El estudiante no ve los bloques técnicos de perfil y permisos de gestión.
    // Espera a que el panel cargue del todo (módulo del estudiante) antes de comprobar que los bloques no están.
    await expect(page.getByText("Mi formación").first()).toBeVisible();
    await expect(page.getByText(/Verificación de Administración nacional/i)).toHaveCount(0);
    await expect(page.getByText(/Tu perfil institucional/i)).toHaveCount(0);
    for (const path of [
      "/dashboard/estudiante",
      "/dashboard/estudiante/actividades",
      "/dashboard/estudiante/formacion",
      "/dashboard/estudiante/reconocimientos",
      "/dashboard/estudiante/seguimiento",
    ]) {
      await page.goto(path);
      await expectHealthy(page);
    }
  });

  test("el estudiante entrega la actividad", async ({ page }) => {
    await login(page, "estudiante");
    await page.goto("/dashboard/estudiante/actividades");
    await expect(page.getByText(ACTIVITY).first()).toBeVisible();
    await page
      .getByRole("button", { name: /Ver actividad/ })
      .first()
      .click();
    await page.locator("#activity-answer").fill("Primera respuesta de la prueba de pantallas.");
    await page.getByRole("button", { name: "Enviar al tutor" }).click();
    await expect(
      page.getByText(/fue enviada al tutor|pendiente de revisión/i).first(),
    ).toBeVisible();
  });

  test("el tutor ve la entrega y pide ajustes", async ({ page }) => {
    await login(page, "tutor");
    await page.goto("/dashboard/tutor/calificaciones");
    await expectHealthy(page);
    await page
      .getByRole("button", { name: new RegExp(ACTIVITY) })
      .first()
      .click();
    await page.getByPlaceholder(/Describe los logros/).fill("Falta detalle, amplía la respuesta.");
    await page.getByRole("button", { name: "Solicitar ajustes" }).click();
    await page.getByRole("button", { name: "Enviar solicitud de ajustes" }).click();
    // Se espera el aviso de la pantalla: sin él la prueba podía terminar antes de que se guardara.
    await expect(page.getByText(/Se solicitaron ajustes/).first()).toBeVisible();
  });

  test("el estudiante ve el comentario, corrige y reenvía", async ({ page }) => {
    await login(page, "estudiante");
    await page.goto("/dashboard/estudiante/actividades");
    await page
      .getByRole("button", { name: /Corregir entrega/ })
      .first()
      .click();
    await expect(page.getByText(/Falta detalle/).first()).toBeVisible();
    await page.getByRole("button", { name: "Reabrir y corregir entrega" }).click();
    await page.locator("#activity-answer").fill("Respuesta corregida y ampliada con más detalle.");
    await page.getByRole("button", { name: "Enviar al tutor" }).click();
    await expect(
      page.getByText(/fue enviada al tutor|pendiente de revisión/i).first(),
    ).toBeVisible();
  });

  test("el tutor califica la entrega", async ({ page }) => {
    await login(page, "tutor");
    await page.goto("/dashboard/tutor/calificaciones");
    await page
      .getByRole("button", { name: new RegExp(ACTIVITY) })
      .first()
      .click();
    await page.getByLabel(/Puntaje obtenido/).fill("85");
    await page.getByPlaceholder(/Describe los logros/).fill("Buen trabajo");
    await page.getByRole("button", { name: "Calificar entrega" }).click();
    await page.getByRole("button", { name: "Guardar calificación" }).click();
    await expect(page.getByText(/Calificación guardada/).first()).toBeVisible();
  });

  test("el estudiante ve su nota y el comentario", async ({ page }) => {
    await login(page, "estudiante");
    await page.goto("/dashboard/estudiante/actividades");
    await page
      .getByRole("button", { name: /Ver resultado/ })
      .first()
      .click();
    await expect(page.getByText(/85 \/ 100 puntos/)).toBeVisible();
    await expect(page.getByText(/Buen trabajo/).first()).toBeVisible();
  });

  test("las rutas antiguas de formación y biblioteca llevan a las reales (T55)", async ({
    page,
  }) => {
    await login(page, "estudiante");
    await page.goto("/dashboard/formacion");
    await expect(page).toHaveURL(/\/dashboard\/estudiante\/formacion$/);
    await page.goto("/dashboard/biblioteca");
    await expect(page).toHaveURL(/\/dashboard\/estudiante\/biblioteca$/);
  });

  test("el estudiante ve sus reconocimientos tras la entrega", async ({ page }) => {
    await login(page, "estudiante");
    await page.goto("/dashboard/estudiante/reconocimientos");
    await expectHealthy(page);
    // T56: el modo de datos de ejemplo es solo de la administración nacional.
    await expect(page.getByRole("heading", { name: "Reconocimientos" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Ver con datos de ejemplo" })).toHaveCount(0);
  });
});

test("el estudiante no ve las pantallas de gestión (guardia del servidor, T54)", async ({
  page,
}) => {
  test.skip(!PASSWORD, "Falta E2E_PASSWORD");
  await login(page, "estudiante");
  for (const path of [
    "/dashboard/matriculas",
    "/dashboard/invitaciones",
    "/dashboard/planificador",
    "/dashboard/revision-academica",
  ]) {
    await page.goto(path);
    // Redirige en el servidor: nunca se alcanza a pintar la interfaz de gestión.
    await expect(page).toHaveURL(/\/dashboard$/);
    // En lugar de una redirección silenciosa, se explica por qué no puede entrar.
    await expect(page.getByText(/tu rol actual no tiene acceso/i)).toBeVisible();
    await expect(page.getByRole("button", { name: /Asignar curso/ })).toHaveCount(0);
  }
});

test("el coordinador recorre sus pantallas", async ({ page }) => {
  test.skip(!PASSWORD, "Falta E2E_PASSWORD");
  await login(page, "coordinador");
  for (const path of [
    "/dashboard",
    "/dashboard/reportes",
    "/dashboard/administracion/registro",
    "/dashboard/invitaciones",
  ]) {
    await page.goto(path);
    await expectHealthy(page);
  }
});

// --- T57: archivos adjuntos y evaluación, con la segunda cuenta de estudiante (curso aparte) ---
async function loginComo(page: Page, who: string) {
  await page.goto("/");
  await page.locator("#email").fill(`${who}@pantallas.test`);
  await page.locator("#password").fill(PASSWORD);
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/dashboard/, { timeout: 45_000 });
}

test.describe.serial("Archivos y evaluación (estudiante dos)", () => {
  test("adjunta un archivo y lo entrega", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await loginComo(page, "estudiante2");
    await page.goto("/dashboard/estudiante/actividades");
    await page
      .getByRole("button", { name: /Ver actividad/ })
      .first()
      .click();
    await page.locator("#activity-file").setInputFiles({
      name: "entrega-prueba.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("Archivo de prueba de la entrega."),
    });
    await page.getByRole("button", { name: "Adjuntar" }).click();
    await expect(page.getByText("entrega-prueba.txt").first()).toBeVisible();
    await page.getByRole("button", { name: "Enviar al tutor" }).click();
    await expect(
      page.getByText(/fue enviada al tutor|pendiente de revisión/i).first(),
    ).toBeVisible();
  });

  test("el tutor ve el archivo adjunto", async ({ page }) => {
    await loginComo(page, "tutor");
    await page.goto("/dashboard/tutor/calificaciones");
    await page
      .getByRole("button", { name: /Entrega con archivo/ })
      .first()
      .click();
    await expect(page.getByText("entrega-prueba.txt").first()).toBeVisible();
  });

  test("presenta la evaluación con intentos y ve su resultado", async ({ page }) => {
    await loginComo(page, "estudiante2");
    await page.goto("/dashboard/estudiante/evaluaciones");
    await page
      .getByText(/Abrir evaluación/)
      .first()
      .click();
    await page.getByRole("button", { name: /Comenzar intento/ }).click();
    await page.getByLabel("Azul").check();
    await page.getByLabel("Verdadero").check();
    await page.getByRole("button", { name: "Enviar evaluación" }).click();
    await expect(page.getByText(/100\s*%|Aprobad/i).first()).toBeVisible();
  });
});

// --- T57: activación de invitación ---
// Identificadores fijos sembrados en sembrar.sql: a1 aprobada, a2 pendiente, a3 aprobada para otro correo.
const SOLICITUD_APROBADA = "a0000000-0000-4000-8000-0000000000a1";
const SOLICITUD_PENDIENTE = "a0000000-0000-4000-8000-0000000000a2";
const SOLICITUD_OTRO_CORREO = "a0000000-0000-4000-8000-0000000000a3";

async function iniciarSesionEnActivacion(page: Page, solicitud: string, correo: string) {
  await page.goto(`/activar?request_id=${solicitud}`);
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
  await page.getByPlaceholder("El mismo correo de tu solicitud").fill(correo);
  await page.getByPlaceholder("Tu contraseña").fill(PASSWORD);
  await page.getByRole("button", { name: "Ingresar y activar" }).click();
}

test.describe("Activación de invitación", () => {
  test("un enlace con identificador inválido se explica", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await page.goto("/activar?request_id=no-es-un-id");
    await expect(page.getByText(/enlace de activación no es válido/i)).toBeVisible();
  });

  test("una solicitud pendiente no activa la cuenta", async ({ page }) => {
    await iniciarSesionEnActivacion(page, SOLICITUD_PENDIENTE, "estudiante@pantallas.test");
    await expect(page.getByText(/todavía no ha sido aprobada/i)).toBeVisible();
  });

  test("una solicitud de otro correo no activa la cuenta", async ({ page }) => {
    await iniciarSesionEnActivacion(page, SOLICITUD_OTRO_CORREO, "estudiante@pantallas.test");
    await expect(page.getByText(/correo de tu cuenta no coincide/i)).toBeVisible();
  });

  test("la solicitud aprobada activa la cuenta y entra al panel", async ({ page }) => {
    await iniciarSesionEnActivacion(page, SOLICITUD_APROBADA, "invitado@pantallas.test");
    await page.waitForURL(/\/dashboard/, { timeout: 45_000 });
    await expect(page.getByText(/Algo salió mal|Application error/i)).toHaveCount(0);
    // Ya tiene su membresía: puede ver sus pantallas de estudiante.
    await page.goto("/dashboard/estudiante");
    await expect(page.locator("h1").first()).toBeVisible();
    // Reintentar con la misma solicitud es seguro (idempotente) y vuelve al panel.
    await page.goto(`/activar?request_id=${SOLICITUD_APROBADA}`);
    await page.waitForURL(/\/dashboard/, { timeout: 45_000 });
  });
});

test.describe("Recuperación de contraseña", () => {
  test("el enlace sin sesión no muestra el formulario y explica qué hacer", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await page.goto("/actualizar-contrasena");
    await expect(page.getByText(/No se encontró una sesión válida/i)).toBeVisible();
    await expect(page.locator('input[type="password"]')).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Volver al inicio de sesión/i })).toBeVisible();
  });
});

// --- T57: biblioteca con recursos sembrados ---
test.describe("Biblioteca", () => {
  test("el estudiante ve lo publicado y no ve borradores ni recursos de otro curso", async ({
    page,
  }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await loginComo(page, "estudiante");
    await page.goto("/dashboard/estudiante/biblioteca");
    await expect(page.getByRole("heading", { name: "Lectura de pantallas" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Enlace de pantallas" })).toBeVisible();
    await expect(page.getByText("Borrador oculto de pantallas")).toHaveCount(0);
    await expect(page.getByText("Recurso del curso dos")).toHaveCount(0);

    // Una lectura se abre en una ventana dentro de la misma página.
    await page.getByRole("button", { name: /Leer Lectura de pantallas/ }).click();
    await expect(page.getByRole("dialog")).toContainText("aprender comunicación con propósito");
    await page.getByRole("dialog").getByRole("button", { name: "Cerrar" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // Un enlace se abre en otra pestaña (sin dejar pasar la ventana de origen).
    const [nueva] = await Promise.all([
      page.context().waitForEvent("page"),
      page.getByRole("button", { name: /Abrir enlace Enlace de pantallas/ }).click(),
    ]);
    expect(nueva.url()).toContain("example.com");
    await nueva.close();
  });

  test("la búsqueda filtra los recursos", async ({ page }) => {
    await loginComo(page, "estudiante");
    await page.goto("/dashboard/estudiante/biblioteca");
    await page.getByPlaceholder("Buscar por título o descripción").fill("Enlace de pantallas");
    await expect(page.getByRole("heading", { name: "Enlace de pantallas" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Lectura de pantallas" })).toHaveCount(0);
  });

  test("la estudiante del curso dos también ve el recurso de su curso", async ({ page }) => {
    await loginComo(page, "estudiante2");
    await page.goto("/dashboard/estudiante/biblioteca");
    await expect(page.getByRole("heading", { name: "Recurso del curso dos" })).toBeVisible();
    await expect(page.getByText("Borrador oculto de pantallas")).toHaveCount(0);
  });

  test("el coordinador no administra la biblioteca: se le explica quién sí", async ({ page }) => {
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/administracion/biblioteca");
    await expect(
      page.getByText(/disponible para Administración nacional y Editores académicos/i),
    ).toBeVisible();
    await expect(page.getByText("Borrador oculto de pantallas")).toHaveCount(0);
  });
});

// --- T57: certificados emitidos por DECOM · Distrito 34 (emitir, ver, verificar y revocar) ---
test.describe.serial("Certificados", () => {
  let codigo = "";

  test("el coordinador emite un certificado desde la pantalla de gestión", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/administracion/certificados");
    await expect(page.getByRole("heading", { name: "Certificados" })).toBeVisible();
    await expect(page.getByText(/Emitidos por DECOM · Distrito 34/)).toBeVisible();
    await page
      .getByRole("button", { name: /Emitir certificado a Pantallas Estudiante Dos/ })
      .click();
    await expect(page.getByText("Certificado emitido a Pantallas Estudiante Dos.")).toBeVisible();
    await expect(page.getByText("Vigente").first()).toBeVisible();
  });

  test("la estudiante ve su certificado, descarga el PDF y lo verifica", async ({ page }) => {
    await loginComo(page, "estudiante2");
    await page.goto("/dashboard/estudiante/reconocimientos");
    const item = page.getByRole("listitem").filter({ hasText: "Curso de pantallas" });
    await expect(item).toContainText("Emitido por DECOM · Distrito 34");
    codigo = ((await item.locator(".font-mono").first().textContent()) ?? "").trim();
    expect(codigo).toMatch(/^[A-Z0-9]{8,32}$/);

    const pdf = await page.request.get(`/api/certificados/${codigo}/pdf`);
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");

    // La verificación es pública: se abre sin sesión.
    const publico = await page.context().browser()!.newContext();
    const abierta = await publico.newPage();
    await abierta.goto(`/verificar/${codigo}`);
    await expect(abierta.getByRole("heading", { name: "Certificado válido" })).toBeVisible();
    await expect(abierta.getByText("DECOM · Distrito 34").first()).toBeVisible();
    // Nombre abreviado: nunca el nombre completo.
    await expect(abierta.getByText("Pantallas Estudiante Dos")).toHaveCount(0);
    await publico.close();
  });

  test("el coordinador revoca el certificado y deja de ser válido", async ({ page }) => {
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/administracion/certificados");
    await page
      .getByRole("button", { name: /Revocar/ })
      .first()
      .click();
    await page.getByLabel("Motivo de la revocación").fill("Emitido por error en la prueba");
    await page.getByRole("button", { name: "Confirmar revocación" }).click();
    await expect(page.getByText("Certificado revocado.")).toBeVisible();

    const publico = await page.context().browser()!.newContext();
    const abierta = await publico.newPage();
    await abierta.goto(`/verificar/${codigo}`);
    await expect(abierta.getByRole("heading", { name: "Certificado revocado" })).toBeVisible();
    await publico.close();
    const pdf = await page.request.get(`/api/certificados/${codigo}/pdf`);
    expect(pdf.status()).toBe(404);
  });

  test("el estudiante no puede entrar a la gestión de certificados", async ({ page }) => {
    await loginComo(page, "estudiante");
    await page.goto("/dashboard/administracion/certificados");
    await expect(page).toHaveURL(/\/dashboard$/);
  });
});

// --- T57: acciones de escritura del coordinador: matricular, retirar y reactivar ---
test.describe.serial("Matrículas (coordinador)", () => {
  test("asigna un curso a una persona sin matrícula", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/matriculas");
    await page
      .getByLabel("Estudiante", { exact: true })
      .selectOption({ label: "Pantallas Estudiante Tres · Pantallas C1" });
    await page.getByLabel("Curso publicado").selectOption({ label: "Curso de pantallas" });
    await page.getByRole("button", { name: "Asignar curso" }).click();
    await expect(page.getByText("Matrícula registrada o reactivada correctamente.")).toBeVisible();
    const fila = page.getByRole("row").filter({ hasText: "Pantallas Estudiante Tres" });
    await expect(fila).toContainText("Activa");
  });

  test("la persona matriculada recibe las actividades ya publicadas (T44)", async ({ page }) => {
    await loginComo(page, "estudiante3");
    await page.goto("/dashboard/estudiante/actividades");
    await expect(page.getByText("Actividad de pantallas").first()).toBeVisible();
  });

  test("retira y reactiva la matrícula", async ({ page }) => {
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/matriculas");
    const fila = page.getByRole("row").filter({ hasText: "Pantallas Estudiante Tres" });
    await fila.getByRole("button", { name: "Retirar" }).click();
    await expect(page.getByText("Matrícula retirada.")).toBeVisible();
    await expect(fila).toContainText("Retirada");
    await fila.getByRole("button", { name: "Reactivar" }).click();
    await expect(page.getByText("Matrícula reactivada.")).toBeVisible();
    await expect(fila).toContainText("Activa");
  });
});

test.describe.serial("Tutores (coordinador)", () => {
  test("el aviso de curso sin tutor se resuelve al asignar uno", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/administracion/tutores");
    await expect(page.getByText("1 curso publicado no tiene tutor:")).toBeVisible();
    await page.getByRole("button", { name: "Curso de pantallas tres" }).click();
    await page
      .getByLabel("Tutor disponible en el distrito")
      .selectOption({ label: "Pantallas Tutor Dos · +57 300 000 0000" });
    await page.getByRole("button", { name: "Asignar tutor al curso" }).click();
    await expect(page.getByText("Tutor asignado al curso.")).toBeVisible();
    await expect(
      page.getByText("Todos los cursos publicados tienen al menos un tutor."),
    ).toBeVisible();
    const tarjeta = page.locator("article").filter({ hasText: "Pantallas Tutor Dos" });
    await expect(tarjeta).toContainText("Activa");
  });

  test("revoca la asignación y el curso vuelve a quedar sin tutor", async ({ page }) => {
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/administracion/tutores");
    await page
      .getByLabel("Curso", { exact: true })
      .selectOption({ label: "Curso de pantallas tres · 1 tutor" });
    page.once("dialog", (d) => void d.accept());
    await page
      .locator("article")
      .filter({ hasText: "Pantallas Tutor Dos" })
      .getByRole("button", { name: "Revocar" })
      .click();
    await expect(
      page.getByText("Asignación revocada; el registro histórico permanece."),
    ).toBeVisible();
    await expect(page.getByText("1 curso publicado no tiene tutor:")).toBeVisible();
  });
});

test.describe.serial("Invitaciones y solicitudes (coordinador)", () => {
  test("aprueba una solicitud pendiente", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/invitaciones");
    const tarjeta = page.locator("article").filter({ hasText: "Pantallas Por Aprobar" });
    await expect(tarjeta).toContainText("Pendiente");
    page.once("dialog", (d) => void d.accept());
    await tarjeta.getByRole("button", { name: "Aprobar" }).click();
    await expect(page.getByText(/Solicitud aprobada\./)).toBeVisible();
    await page.getByLabel("Filtrar solicitudes").selectOption("approved");
    await expect(
      page.locator("article").filter({ hasText: "Pantallas Por Aprobar" }),
    ).toContainText("Aprobada");
  });

  test("rechaza una solicitud pendiente con una observación", async ({ page }) => {
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/invitaciones");
    const tarjeta = page.locator("article").filter({ hasText: "Pantallas Por Rechazar" });
    await tarjeta
      .getByPlaceholder("Escribe una observación si es necesaria.")
      .fill("Datos incompletos");
    page.once("dialog", (d) => void d.accept());
    await tarjeta.getByRole("button", { name: "Rechazar" }).click();
    await expect(page.getByText(/Solicitud rechazada\./)).toBeVisible();
    await page.getByLabel("Filtrar solicitudes").selectOption("rejected");
    const rechazada = page.locator("article").filter({ hasText: "Pantallas Por Rechazar" });
    await expect(rechazada).toContainText("Rechazada");
    await expect(rechazada).toContainText("Datos incompletos");
  });

  test("crea un enlace de invitación y lo revoca", async ({ page }) => {
    await loginComo(page, "coordinador");
    await page.goto("/dashboard/invitaciones");
    await page.getByRole("button", { name: "Generar invitación" }).click();
    await expect(page.getByText("Enlace generado")).toBeVisible();
    await expect(page.getByText(/Invitación creada\./)).toBeVisible();
    // La más reciente queda en la primera fila de la tabla.
    const primera = page.getByRole("row").nth(1);
    await expect(primera).toContainText("Pendiente de uso");
    page.once("dialog", (d) => void d.accept());
    await primera.getByRole("button", { name: "Revocar" }).click();
    await expect(page.getByText("La invitación fue revocada.")).toBeVisible();
    await expect(page.getByRole("row").nth(1)).not.toContainText("Pendiente de uso");
  });
});

test.describe.serial("Revisión de planificaciones (editor académico)", () => {
  test("aprueba una planificación del tutor", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await loginComo(page, "editor");
    await page.goto("/dashboard/revision-academica");
    const plan = page.locator("article").filter({ hasText: "Pantallas Plan Por Aprobar" });
    await expect(plan).toBeVisible();
    await plan.getByRole("button", { name: "Aprobar planificación" }).click();
    await expect(page.getByText("Planificación aprobada.")).toBeVisible();
    await expect(
      page.locator("article").filter({ hasText: "Pantallas Plan Por Aprobar" }),
    ).toHaveCount(0);
  });

  test("devolver una planificación exige escribir observaciones", async ({ page }) => {
    await loginComo(page, "editor");
    await page.goto("/dashboard/revision-academica");
    const plan = page.locator("article").filter({ hasText: "Pantallas Plan Por Devolver" });
    await plan.getByRole("button", { name: "Solicitar ajustes" }).click();
    await expect(
      page.getByText("Escribe las observaciones que debe corregir el tutor."),
    ).toBeVisible();
    await plan.getByRole("textbox").fill("Falta detallar la actividad de cierre.");
    await plan.getByRole("button", { name: "Solicitar ajustes" }).click();
    await expect(page.getByText("Planificación devuelta con observaciones.")).toBeVisible();
    await expect(
      page.locator("article").filter({ hasText: "Pantallas Plan Por Devolver" }),
    ).toHaveCount(0);
  });
});

test.describe.serial("Biblioteca: el editor publica y el estudiante lo abre", () => {
  const TITULO = "Guía creada por el editor de pantallas";
  const TEXTO = "Texto de la guía que escribió el editor académico.";

  test("el editor crea un recurso, queda en borrador y lo publica", async ({ page }) => {
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    await loginComo(page, "editor");
    await page.goto("/dashboard/administracion/biblioteca");
    await page.getByRole("button", { name: /Nuevo recurso/ }).click();
    const formulario = page.getByRole("region", { name: "Formulario de recurso" });
    await formulario.getByLabel("Título").fill(TITULO);
    await formulario.getByLabel("Descripción").fill("Recurso de prueba creado desde la pantalla.");
    await formulario.locator("#res-category").selectOption({ label: "Pantallas general" });
    await formulario.getByLabel("Tipo").selectOption({ label: "Guía" });
    await formulario.getByLabel(/texto del recurso/).fill(TEXTO);
    await formulario.getByRole("button", { name: "Guardar como borrador" }).click();
    await expect(page.getByText(/Recurso guardado como borrador/)).toBeVisible();

    // Mientras es borrador, el estudiante no lo ve (se comprueba en la prueba siguiente, ya publicado).
    const fila = page.locator("li, tr, article").filter({ hasText: TITULO }).first();
    await expect(fila).toBeVisible();
    page.once("dialog", (d) => void d.accept());
    await fila.getByRole("button", { name: "Publicar" }).click();
    await expect(page.getByText("Recurso publicado.")).toBeVisible();
  });

  test("el estudiante abre el recurso publicado", async ({ page }) => {
    await loginComo(page, "estudiante");
    await page.goto("/dashboard/estudiante/biblioteca");
    await expect(page.getByRole("heading", { name: TITULO })).toBeVisible();
    await page.getByRole("button", { name: new RegExp(`Leer ${TITULO}`) }).click();
    await expect(page.getByRole("dialog")).toContainText(TEXTO);
  });
});

// Prueba 8 del PRD: las cifras de Reportes coinciden con los datos reales.
// El "oráculo" es una consulta SQL independiente (por conjuntos, directo en la base de Staging) que no usa el código del reporte.
test("las cifras de Reportes coinciden con un conteo directo en la base (prueba 8 del PRD)", async ({
  page,
}) => {
  test.skip(!PASSWORD, "Falta E2E_PASSWORD");
  test.skip(!process.env.SESSION_URL, "Falta SESSION_URL (conexión directa a Staging)");
  const sql = `
    with d as (select id from public.districts where code = 'PANT'),
    c as (select c.id, c.name from public.congregations c join d on d.id = c.district_id),
    m as (select user_id, min(congregation_id::text)::uuid as cid
          from public.memberships where member_status = 'active' group by user_id),
    e as (select e.user_id, e.status, m.cid from public.course_enrollments e join m on m.user_id = e.user_id),
    s as (select s.status, m.cid from public.academic_activity_submissions s join m on m.user_id = s.user_id)
    select c.name,
      (select count(*) from m where m.cid = c.id),
      (select count(distinct e.user_id) from e where e.cid = c.id and e.status <> 'withdrawn'),
      (select count(*) from e where e.cid = c.id and e.status = 'active'),
      (select count(*) from e where e.cid = c.id and e.status = 'completed'),
      (select count(*) from s where s.cid = c.id and s.status = 'submitted'),
      (select count(*) from s where s.cid = c.id and s.status = 'changes_requested'),
      (select count(*) from s where s.cid = c.id and s.status = 'graded')
    from c order by c.name`;
  const salida = execFileSync("psql", [process.env.SESSION_URL!, "-At", "-F", "|", "-c", sql], {
    encoding: "utf8",
  });
  const esperadas = salida
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((linea) => {
      const [nombre, ...numeros] = linea.split("|");
      return { nombre, numeros: numeros.map(Number) };
    });
  expect(esperadas.length).toBeGreaterThanOrEqual(2);

  await loginComo(page, "coordinador");
  await page.goto("/dashboard/reportes");
  await expect(page.getByRole("heading", { name: "Reportes" })).toBeVisible();

  for (const { nombre, numeros } of esperadas) {
    const fila = page
      .getByRole("row")
      .filter({ has: page.getByRole("rowheader", { name: nombre }) });
    await expect(fila, `fila de ${nombre}`).toHaveCount(1);
    const celdas = await fila.getByRole("cell").allInnerTexts();
    const [miembros, matriculados, activas, completadas, pct, porRevisar, conCambios, calificadas] =
      celdas;
    const [
      eMiembros,
      eMatriculados,
      eActivas,
      eCompletadas,
      ePorRevisar,
      eConCambios,
      eCalificadas,
    ] = numeros;
    const base = eActivas + eCompletadas;
    const ePct = base > 0 ? `${Math.round((eCompletadas / base) * 100)}%` : "—";
    expect(
      [miembros, matriculados, activas, completadas, pct, porRevisar, conCambios, calificadas],
      `cifras de ${nombre}`,
    ).toEqual(
      [
        eMiembros,
        eMatriculados,
        eActivas,
        eCompletadas,
        ePct,
        ePorRevisar,
        eConCambios,
        eCalificadas,
      ].map(String),
    );
  }

  // Las tarjetas de arriba son la suma de las filas.
  const suma = (i: number) => esperadas.reduce((total, f) => total + f.numeros[i], 0);
  const tarjeta = async (etiqueta: string) =>
    (
      await page
        .locator("article")
        .filter({ hasText: etiqueta })
        .first()
        .locator("p")
        .nth(1)
        .innerText()
    ).trim();
  expect(await tarjeta("Miembros activos")).toBe(String(suma(0)));
  expect(await tarjeta("Matrículas activas")).toBe(String(suma(2)));
  expect(await tarjeta("Matrículas completadas")).toBe(String(suma(3)));
  expect(await tarjeta("Entregas por revisar")).toBe(String(suma(4)));
});
