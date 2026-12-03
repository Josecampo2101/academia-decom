import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// Prueba 11 del PRD (parte automática): revisión de accesibilidad con axe en las pantallas principales de cada rol,
// en escritorio claro, escritorio oscuro y celular. NO reemplaza la prueba con lector de pantalla y celulares reales (T40).
// Por defecto informa los hallazgos graves sin fallar (modo informe); con E2E_AXE_ESTRICTO=1 falla si hay alguno.
const PASSWORD = process.env.E2E_PASSWORD ?? "";
const ESTRICTO = process.env.E2E_AXE_ESTRICTO === "1";

type Rol = "estudiante" | "tutor" | "coordinador" | "editor";

const PANTALLAS: Record<Rol, string[]> = {
  estudiante: [
    "/dashboard",
    "/dashboard/estudiante",
    "/dashboard/estudiante/formacion",
    "/dashboard/estudiante/biblioteca",
    "/dashboard/estudiante/evaluaciones",
    "/dashboard/estudiante/actividades",
    "/dashboard/estudiante/seguimiento",
    "/dashboard/estudiante/reconocimientos",
    "/dashboard/perfil",
    "/dashboard/ayuda",
  ],
  tutor: [
    "/dashboard/tutor",
    "/dashboard/tutor/calificaciones",
    "/dashboard/tutor/evaluaciones",
    "/dashboard/tutor/planificaciones",
  ],
  coordinador: [
    "/dashboard/espacio",
    "/dashboard/invitaciones",
    "/dashboard/matriculas",
    "/dashboard/congregaciones",
    "/dashboard/reportes",
    "/dashboard/administracion/tutores",
    "/dashboard/administracion/certificados",
  ],
  editor: [
    "/dashboard/administracion/biblioteca",
    "/dashboard/administracion/catalogo",
    "/dashboard/revision-academica",
  ],
};

const ESCENARIOS = [
  { nombre: "escritorio claro", tema: "light", ancho: 1280, alto: 800 },
  { nombre: "escritorio oscuro", tema: "dark", ancho: 1280, alto: 800 },
  { nombre: "celular claro", tema: "light", ancho: 390, alto: 844 },
  { nombre: "celular oscuro", tema: "dark", ancho: 390, alto: 844 },
] as const;

async function entrar(page: Page, rol: Rol) {
  await page.goto("/");
  await page.locator("#email").fill(`${rol}@pantallas.test`);
  await page.locator("#password").fill(PASSWORD);
  await page.locator('button[type="submit"]').click();
  await page.waitForURL(/\/dashboard/, { timeout: 45_000 });
}

for (const rol of Object.keys(PANTALLAS) as Rol[]) {
  test(`accesibilidad (axe): ${rol}`, async ({ page }) => {
    test.setTimeout(8 * 60_000);
    test.skip(!PASSWORD, "Falta E2E_PASSWORD");
    const hallazgos: string[] = [];
    let revisadas = 0;

    for (const escenario of ESCENARIOS) {
      // El tema se guarda como lo hace la aplicación (academia-theme) antes de cargar cada página.
      await page.addInitScript((tema) => {
        try {
          localStorage.setItem("academia-theme", tema);
        } catch {
          /* sin almacenamiento */
        }
      }, escenario.tema);
      await page.setViewportSize({ width: escenario.ancho, height: escenario.alto });
      await entrar(page, rol);

      for (const ruta of PANTALLAS[rol]) {
        await page.goto(ruta);
        await page.waitForLoadState("networkidle").catch(() => undefined);
        // Pantallas que redirigen (sin acceso o ruta cambiada) no se evalúan con la ruta pedida.
        const destino = new URL(page.url()).pathname;
        const resultado = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        revisadas += 1;
        for (const v of resultado.violations) {
          if (v.impact !== "serious" && v.impact !== "critical") continue;
          const ejemplo = v.nodes[0]?.target?.join(" ") ?? "";
          hallazgos.push(
            `${escenario.nombre} | ${ruta}${destino !== ruta ? ` -> ${destino}` : ""} | ${v.impact} | ${v.id} | ${v.nodes.length} elemento(s) | ${ejemplo.slice(0, 120)}`,
          );
        }
      }
      // Cierra la sesión limpiando el almacenamiento para el siguiente escenario.
      await page.context().clearCookies();
      await page.evaluate(() => localStorage.clear()).catch(() => undefined);
    }

    console.log(
      `AXE|${rol}|pantallas revisadas: ${revisadas}|hallazgos graves: ${hallazgos.length}`,
    );
    for (const linea of hallazgos) console.log(`AXE|${rol}|${linea}`);
    if (ESTRICTO) expect(hallazgos, hallazgos.join("\n")).toEqual([]);
  });
}
