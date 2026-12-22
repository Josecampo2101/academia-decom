"use client";

import { isProfileComplete } from "@/lib/profile/profile-rules.mjs";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Award, BookOpen, ClipboardCheck, Clock3, Library } from "lucide-react";
import {
  academicDestination,
  canOpenAcademicModule as canOpenModuleForRoles,
  permissionsFor,
} from "@/lib/dashboard/navigation.mjs";
import { createClient } from "@/lib/supabase/client";
import { DashboardModuleCard } from "@/components/dashboard/dashboard-module-card";
import { ManagementSummary } from "@/components/dashboard/ManagementSummary";
import { StreakWidget } from "@/components/recognitions/StreakCard";

type UserRole = {
  role_key: string;
  name: string;
};

const modules = [
  {
    name: "Mi formación",
    description: "Continúa tus procesos de aprendizaje.",
    icon: BookOpen,
    color: "#087DB5",
  },
  {
    name: "Biblioteca",
    description: "Consulta documentos y recursos académicos.",
    icon: Library,
    color: "#19A7A0",
  },
  {
    name: "Evaluaciones",
    description: "Desarrolla actividades y pruebas.",
    icon: ClipboardCheck,
    color: "#D99A24",
  },
  {
    name: "Seguimiento",
    description: "Consulta tu progreso académico.",
    icon: Clock3,
    color: "#8064B5",
  },
  {
    name: "Reconocimientos",
    description: "Consulta tus logros institucionales.",
    icon: Award,
    color: "#D18A43",
  },
];

const dailyVerses = [
  {
    text: "Todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.",
    reference: "Colosenses 3:23",
  },
  { text: "Hágase todo decentemente y con orden.", reference: "1 Corintios 14:40" },
  { text: "La respuesta suave quita la ira.", reference: "Proverbios 15:1" },
  {
    text: "Encomienda a Jehová tus obras, y tus pensamientos serán afirmados.",
    reference: "Proverbios 16:3",
  },
  { text: "El que es fiel en lo muy poco, también en lo más es fiel.", reference: "Lucas 16:10" },
  {
    text: "La blanda respuesta quita la ira; mas la palabra áspera hace subir el furor.",
    reference: "Proverbios 15:1",
  },
  { text: "Todo lo puedo en Cristo que me fortalece.", reference: "Filipenses 4:13" },
];

export default function DashboardPage() {
  const router = useRouter();

  const [displayName, setDisplayName] = useState("Bienvenido");
  const [greeting, setGreeting] = useState("Bienvenido");
  const [dailyVerseIndex, setDailyVerseIndex] = useState(0);

  const [roleName, setRoleName] = useState("Consultando permisos...");
  const [roleKeys, setRoleKeys] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  // Aviso cuando el sistema redirige desde una pantalla de gestión a la que el rol no tiene acceso.
  const [restrictedNotice, setRestrictedNotice] = useState(false);

  // Reglas de navegación compartidas con el menú lateral (lib/dashboard/navigation.mjs).
  const { canManageInvitations } = permissionsFor(roleKeys);
  // Quien solo es Integrante (estudiante) no necesita ver su rol en la bienvenida.
  const showRole = roleKeys.some((key) => key !== "member");

  function openAcademicModule(moduleName: string) {
    const destination = academicDestination(moduleName, roleKeys);
    if (destination) router.push(destination);
  }

  function canOpenAcademicModule(moduleName: string) {
    return canOpenModuleForRoles(moduleName, roleKeys);
  }

  // Saludo y versículo del día (hora de Colombia).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("acceso") !== "restringido") return;
    // Se difiere un instante para no actualizar el estado dentro del propio efecto.
    queueMicrotask(() => setRestrictedNotice(true));
    // Limpia la dirección para que el aviso no reaparezca al recargar.
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  useEffect(() => {
    const updateDailyContent = () => {
      const now = new Date();
      const hour = Number(
        new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          hourCycle: "h23",
          timeZone: "America/Bogota",
        }).format(now),
      );
      setGreeting(
        hour >= 5 && hour < 12
          ? "Buenos días"
          : hour >= 12 && hour < 18
            ? "Buenas tardes"
            : "Buenas noches",
      );

      const localDay = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Bogota",
      }).format(now);
      const dayNumber = Math.floor(Date.parse(`${localDay}T00:00:00Z`) / 86_400_000);
      setDailyVerseIndex(
        ((dayNumber % dailyVerses.length) + dailyVerses.length) % dailyVerses.length,
      );
    };

    updateDailyContent();
    const interval = window.setInterval(updateDailyContent, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  // Verificar sesión, autorización y roles.
  useEffect(() => {
    let active = true;

    async function checkSession() {
      const supabase = createClient();

      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        router.replace("/");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, phone, avatar_path")
        .eq("id", data.user.id)
        .maybeSingle();

      if (!active) return;

      if (profileError) {
        console.error("Error consultando el perfil institucional:", profileError);
        router.replace("/dashboard/perfil");
        return;
      }

      if (!profile || !isProfileComplete(profile)) {
        router.replace("/dashboard/perfil");
        return;
      }

      setDisplayName((profile.full_name ?? "").trim());

      const { data: assignments, error: assignmentError } = await supabase
        .from("user_role_assignments")
        .select("role_id")
        .eq("user_id", data.user.id);

      if (!active) return;

      if (assignmentError) {
        console.error("Error consultando asignaciones:", assignmentError);
        setRoleName("No se pudo consultar el rol");
        setLoading(false);
        return;
      }

      if (!assignments || assignments.length === 0) {
        setRoleName("Sin rol asignado");
        setRoleKeys([]);
        setLoading(false);
        return;
      }

      const roleIds = assignments.map((assignment) => assignment.role_id);

      const { data: roles, error: rolesError } = await supabase
        .from("roles")
        .select("role_key, name")
        .in("id", roleIds);

      if (!active) return;

      if (rolesError) {
        console.error("Error consultando roles:", rolesError);
        setRoleName("No se pudo consultar el rol");
        setLoading(false);
        return;
      }

      const userRoles = (roles ?? []) as UserRole[];
      const keys = userRoles.map((role) => role.role_key);

      setRoleKeys(keys);

      setRoleName(
        userRoles.length > 0 ? userRoles.map((role) => role.name).join(", ") : "Sin rol asignado",
      );

      setLoading(false);
    }

    checkSession();

    return () => {
      active = false;
    };
  }, [router]);

  const dailyVerse = dailyVerses[dailyVerseIndex];

  // Los colores se resuelven con tokens: el tema claro/oscuro lo gestiona el menú compartido.
  const surface = "bg-surface";
  const background = "bg-background";
  const secondaryText = "text-muted-fg";
  const borderColor = "border-line-soft";

  // Pantalla de carga.
  if (loading) {
    return (
      <main
        id="contenido"
        className={`flex min-h-screen items-center justify-center ${background}`}
      >
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-decom-blue/20 border-t-decom-blue" />
          <p className={secondaryText}>Verificando tu sesión...</p>
        </div>
      </main>
    );
  }

  return (
    <main id="contenido" className="bg-background text-foreground">
      {restrictedNotice ? (
        <div
          role="status"
          className="mx-auto mb-4 max-w-7xl rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          Esa pantalla es de gestión y tu rol actual no tiene acceso. Si crees que deberías tenerlo,
          pídele a tu coordinador que revise tu rol.
        </div>
      ) : null}
      <div className="mx-auto max-w-7xl p-5 md:p-8">
        {/* BIENVENIDA */}
        <section className="relative overflow-hidden rounded-2xl bg-decom-navy p-7 text-white md:p-10">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 right-32 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-decom-teal-light">
              Formación institucional
            </p>

            <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
              {displayName === "Bienvenido"
                ? "Bienvenido a tu escuela"
                : `${greeting}, ${displayName}`}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100">
              Un espacio para aprender, desarrollar habilidades y fortalecer el servicio de
              comunicación institucional.
            </p>

            <div className="mt-7 h-1 w-16 rounded-full bg-[#F2B544]" />

            <p className="mt-4 text-sm text-blue-200">Formación para comunicar con propósito.</p>

            {showRole ? (
              <p className="mt-3 text-sm text-blue-100">
                Tu rol: <strong className="font-semibold text-white">{roleName}</strong>
              </p>
            ) : null}
          </div>
        </section>

        {/* GESTIÓN: lo que la coordinación necesita atender al entrar */}
        {canManageInvitations ? <ManagementSummary /> : null}

        <section
          className={`mt-6 rounded-2xl border ${borderColor} ${surface} p-5 shadow-sm md:p-6`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFBD00]/15 text-amber-700">
              ✦
            </div>
            <div>
              <p className="text-sm font-bold">Versículo del día</p>
              <p className={`text-xs ${secondaryText}`}>Una palabra para acompañar tu servicio</p>
            </div>
          </div>
          <blockquote className="mt-4 text-base font-semibold leading-7">
            «{dailyVerse.text}»
          </blockquote>
          <p className="mt-2 text-sm font-bold text-decom-blue-text">{dailyVerse.reference}</p>
        </section>

        {/* T28: racha actual del estudiante */}
        {roleKeys.includes("member") ? (
          <div className="mt-6">
            <StreakWidget />
          </div>
        ) : null}

        {/* MÓDULOS */}
        <section className="mt-9">
          <div className="mb-5">
            <h2 className="text-xl font-bold">Tu espacio académico</h2>

            <p className={`mt-1 text-sm ${secondaryText}`}>
              Accede a las herramientas de formación institucional.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => (
              <DashboardModuleCard
                key={module.name}
                title={module.name}
                description={module.description}
                icon={module.icon}
                color={module.color}
                enabled={canOpenAcademicModule(module.name)}
                mutedTextClass={secondaryText}
                surfaceClass={surface}
                borderClass={borderColor}
                onOpen={() => openAcademicModule(module.name)}
              />
            ))}
          </div>
        </section>

        {/* PIE DE PÁGINA */}
        <footer className={`mt-12 border-t ${borderColor} py-6 text-center`}>
          <p className={`text-xs ${secondaryText}`}>
            Escuela de Comunicadores D34 · Formación institucional
          </p>

          <p className={`mt-1 text-xs ${secondaryText}`}>Formación para comunicar con propósito</p>
        </footer>
      </div>
    </main>
  );
}
