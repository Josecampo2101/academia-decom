import { expect, test, type Page } from "@playwright/test";

// Recorrido de análisis como estudiante (no es una prueba de aprobado/fallido: imprime un informe en el registro).
// Solo corre con E2E_RECORRIDO=1 y usa la cuenta @pantallas.test sembrada en Staging.
const PASSWORD = process.env.E2E_PASSWORD ?? "";
const MAX_PAGES = 45;

type PageReport = {
  url: string;
  viewport: string;
  status: number | null;
  ms: number;
  title: string;
  h1: string[];
  consoleErrors: string[];
  badResponses: string[];
  imagesWithoutAlt: number;
  buttonsWithoutName: number;
  inputsWithoutLabel: number;
  horizontalOverflow: boolean;
  suspiciousText: string[];
  links: number;
  buttons: string[];
  excerpt: string;
};

const SUSPICIOUS =
  /próximamente|proximamente|demo\b|lorem|todo\b|undefined|NaN|\[object|null\b|pendiente de implementar|en construcción|error/i;

const ROL = (process.env.E2E_ROL ?? "estudiante") as "estudiante" | "tutor" | "coordinador";
const RUTAS: Record<string, string[]> = {
  estudiante: [],
  tutor: [
    "/dashboard",
    "/dashboard/tutor",
    "/dashboard/tutor/actividades",
    "/dashboard/tutor/calificaciones",
    "/dashboard/tutor/evaluaciones",
    "/dashboard/tutor/evaluaciones/crear",
    "/dashboard/tutor/planificaciones",
    "/dashboard/biblioteca",
    "/dashboard/ayuda",
    "/dashboard/perfil",
  ],
  coordinador: [
    "/dashboard",
    "/dashboard/reportes",
    "/dashboard/administracion/registro",
    "/dashboard/administracion/actividades",
    "/dashboard/administracion/biblioteca",
    "/dashboard/administracion/catalogo",
    "/dashboard/administracion/entregas-pendientes",
    "/dashboard/administracion/tutores",
    "/dashboard/invitaciones",
    "/dashboard/matriculas",
    "/dashboard/revision-academica",
    "/dashboard/reubicaciones",
    "/dashboard/planificador",
    "/dashboard/congregaciones",
    "/dashboard/ayuda",
    "/dashboard/perfil",
  ],
};

async function login(page: Page) {
  await page.goto("/");
  await page.locator("#email").fill(`${ROL}@pantallas.test`);
  await page.locator("#password").fill(PASSWORD);
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/dashboard/, { timeout: 45_000 });
}

async function inspect(page: Page, path: string, viewport: string): Promise<PageReport> {
  const consoleErrors: string[] = [];
  const badResponses: string[] = [];
  const onConsole = (m: { type(): string; text(): string }) => {
    if (m.type() === "error") consoleErrors.push(m.text().slice(0, 160));
  };
  const onResponse = (r: { status(): number; url(): string }) => {
    if (r.status() >= 400)
      badResponses.push(
        `${r.status()} ${r
          .url()
          .replace(/^https?:\/\/[^/]+/, "")
          .slice(0, 110)}`,
      );
  };
  page.on("console", onConsole);
  page.on("response", onResponse);
  const t0 = Date.now();
  let status: number | null = null;
  try {
    const res = await page.goto(path, { waitUntil: "networkidle", timeout: 45_000 });
    status = res?.status() ?? null;
  } catch {
    // networkidle puede no alcanzarse con sondeos; se sigue con lo que haya
  }
  const ms = Date.now() - t0;
  await page.waitForTimeout(600);
  const data = await page.evaluate(() => {
    const visible = (el: Element) => {
      const r = (el as HTMLElement).getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const name = (el: Element) =>
      (
        el.getAttribute("aria-label") ||
        el.getAttribute("title") ||
        (el as HTMLElement).innerText ||
        ""
      ).trim();
    const buttons = [...document.querySelectorAll("button, [role=button]")].filter(visible);
    const inputs = [
      ...document.querySelectorAll("input:not([type=hidden]), select, textarea"),
    ].filter(visible);
    const labelled = (el: Element) =>
      !!(
        el.getAttribute("aria-label") ||
        el.getAttribute("aria-labelledby") ||
        el.closest("label") ||
        (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`))
      );
    const main = (document.querySelector("main") as HTMLElement | null) ?? document.body;
    return {
      title: document.title,
      h1: [...document.querySelectorAll("h1")]
        .map((h) => (h as HTMLElement).innerText.trim())
        .slice(0, 3),
      imagesWithoutAlt: [...document.querySelectorAll("img")].filter(
        (i) => visible(i) && !i.hasAttribute("alt"),
      ).length,
      buttonsWithoutName: buttons.filter((b) => !name(b)).length,
      inputsWithoutLabel: inputs.filter((i) => !labelled(i)).length,
      horizontalOverflow:
        document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
      links: document.querySelectorAll("a[href]").length,
      buttons: buttons
        .map((b) => name(b))
        .filter(Boolean)
        .slice(0, 14),
      text: main.innerText.replace(/\s+/g, " ").trim(),
    };
  });
  page.off("console", onConsole);
  page.off("response", onResponse);
  const suspiciousText = [
    ...new Set((data.text.match(new RegExp(SUSPICIOUS, "gi")) ?? []).map((x) => x.toLowerCase())),
  ];
  return {
    url: path,
    viewport,
    status,
    ms,
    title: data.title,
    h1: data.h1,
    consoleErrors: [...new Set(consoleErrors)].slice(0, 4),
    badResponses: [...new Set(badResponses)].slice(0, 6),
    imagesWithoutAlt: data.imagesWithoutAlt,
    buttonsWithoutName: data.buttonsWithoutName,
    inputsWithoutLabel: data.inputsWithoutLabel,
    horizontalOverflow: data.horizontalOverflow,
    suspiciousText,
    links: data.links,
    buttons: data.buttons,
    excerpt: data.text.slice(0, 380),
  };
}

const emit = (kind: string, payload: unknown) =>
  console.log(`RECORRIDO|${kind}|${JSON.stringify(payload)}`);

test(`recorrido: ${ROL}`, async ({ page }) => {
  test.skip(!process.env.E2E_RECORRIDO || !PASSWORD, "Solo en el recorrido de análisis");
  test.setTimeout(600_000);
  await page.setViewportSize({ width: 1280, height: 800 });
  await login(page);

  // 1) Descubrir pantallas: se parte del panel y se siguen los enlaces internos del área de estudiante.
  const queue = RUTAS[ROL].length
    ? [...RUTAS[ROL]]
    : [
        "/dashboard",
        "/dashboard/estudiante",
        "/dashboard/estudiante/formacion",
        "/dashboard/estudiante/biblioteca",
        "/dashboard/estudiante/evaluaciones",
        "/dashboard/estudiante/actividades",
        "/dashboard/estudiante/seguimiento",
        "/dashboard/estudiante/reconocimientos",
        "/dashboard/perfil",
        "/dashboard/biblioteca",
        "/dashboard/ayuda",
        "/dashboard/formacion",
      ];
  const seen = new Set<string>();
  const desktop: PageReport[] = [];
  while (queue.length && seen.size < MAX_PAGES) {
    const path = queue.shift()!;
    if (seen.has(path)) continue;
    seen.add(path);
    const report = await inspect(page, path, "escritorio");
    desktop.push(report);
    emit("pagina", report);
    const hrefs = await page.evaluate(() =>
      [...document.querySelectorAll("a[href]")].map(
        (a) => (a as HTMLAnchorElement).getAttribute("href") || "",
      ),
    );
    for (const raw of hrefs) {
      const href = raw.split("#")[0].split("?")[0];
      if (!href.startsWith("/dashboard") || seen.has(href) || queue.includes(href)) continue;
      if (/cerrar|logout|salir/i.test(href)) continue;
      queue.push(href);
    }
  }
  emit("descubiertas", [...seen]);

  // 2) Mismo recorrido en celular (solo lo que interesa: desbordes y nombres de controles).
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of seen) {
    const r = await inspect(page, path, "celular");
    emit("celular", {
      url: path,
      ms: r.ms,
      overflow: r.horizontalOverflow,
      sinNombre: r.buttonsWithoutName,
      sinEtiqueta: r.inputsWithoutLabel,
      errores: r.consoleErrors,
      respuestas: r.badResponses,
    });
  }
  await page.setViewportSize({ width: 1280, height: 800 });

  if (ROL === "estudiante") {
    // 3) Seguridad: lo que un estudiante NO debe ver.
    for (const path of [
      "/dashboard/tutor",
      "/dashboard/tutor/calificaciones",
      "/dashboard/administracion",
      "/dashboard/administracion/registro",
      "/dashboard/reportes",
      "/dashboard/invitaciones",
      "/dashboard/matriculas",
      "/dashboard/congregaciones",
      "/dashboard/revision-academica",
      "/dashboard/reubicaciones",
      "/dashboard/planificador",
      "/dashboard/espacio",
      "/dashboard/zzz-no-existe",
    ]) {
      const r = await inspect(page, path, "escritorio");
      await page.waitForTimeout(3000); // las pantallas con permisos deciden después de cargar
      const after = await page.evaluate(() => ({
        destino: location.pathname,
        h1: [...document.querySelectorAll("h1")].map((h) => (h as HTMLElement).innerText.trim()),
        forms: document.querySelectorAll("form").length,
        tablas: document.querySelectorAll("table, [role=table]").length,
        botones: [...document.querySelectorAll("main button")]
          .map((b) => (b as HTMLElement).innerText.trim())
          .filter(Boolean)
          .slice(0, 8),
        texto: ((document.querySelector("main") as HTMLElement | null) ?? document.body).innerText
          .replace(/\s+/g, " ")
          .slice(0, 300),
      }));
      emit("seguridad", { url: path, status: r.status, ...after });
    }

    // 4) Interacciones del estudiante: filtros, menú, ayuda y cierre de sesión.
    await page.goto("/dashboard/estudiante/actividades");
    const filters = await page.getByRole("button").allInnerTexts();
    emit("interaccion", { pantalla: "actividades", botones: filters.slice(0, 20) });
    await page.keyboard.press("Tab");
    emit("interaccion", {
      saltar_al_contenido: await page.evaluate(
        () => document.activeElement?.textContent?.trim().slice(0, 60) ?? "",
      ),
    });
    await page.goto("/dashboard/ayuda");
    emit("interaccion", {
      ayuda: (
        await page
          .locator("main")
          .innerText()
          .catch(() => "")
      )
        .replace(/\s+/g, " ")
        .slice(0, 300),
    });
    await page
      .getByRole("button", { name: /Cerrar sesión/ })
      .first()
      .click()
      .catch(() => undefined);
    await page.waitForTimeout(1500);
    await page.goto("/dashboard/estudiante");
    emit("interaccion", { tras_cerrar_sesion_url: page.url() });
  }
  expect(true).toBe(true);
});
