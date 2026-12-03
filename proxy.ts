import { createServerClient } from "@supabase/ssr";
import { shouldBlockManagementPath, isManagementPath } from "@/lib/dashboard/route-guard.mjs";
import { needsProfileRedirect } from "@/lib/profile/profile-rules.mjs";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  const isDashboard = pathname === "/dashboard" || pathname.startsWith("/dashboard/");

  const isLoginPage = pathname === "/";

  const isAccessDenied = pathname === "/acceso-denegado";

  // Sin sesión: bloquear el dashboard.
  if (isDashboard && (authError || !user)) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/";
    redirectUrl.search = "";

    return NextResponse.redirect(redirectUrl);
  }

  if (user) {
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("status, full_name, phone")
      .eq("id", user.id)
      .maybeSingle();

    // Denegar si no existe el perfil, no está activo o hay un error.
    if (profileError || !profile || profile.status !== "active") {
      if (!isAccessDenied) {
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = "/acceso-denegado";
        redirectUrl.search = "";

        return NextResponse.redirect(redirectUrl);
      }

      return supabaseResponse;
    }

    // Perfil sin nombre o WhatsApp: no se avanza a ninguna pantalla del panel hasta completarlo.
    if (needsProfileRedirect(pathname, profile)) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = "/dashboard/perfil";
      redirectUrl.search = "";

      return NextResponse.redirect(redirectUrl);
    }

    // Pantallas de gestión: quien no tiene ningún rol de gestión no llega ni a ver la interfaz.
    // Si no se pueden leer los roles se deja pasar: cada pantalla y la base aplican su propia regla.
    if (isManagementPath(pathname)) {
      const { data: assignments, error: assignmentsError } = await supabase
        .from("user_role_assignments")
        .select("role_id")
        .eq("user_id", user.id);
      if (!assignmentsError) {
        const roleIds = [...new Set((assignments ?? []).map((a) => a.role_id))];
        const { data: roleRows, error: rolesError } = roleIds.length
          ? await supabase.from("roles").select("role_key").in("id", roleIds)
          : { data: [], error: null };
        if (
          !rolesError &&
          shouldBlockManagementPath(
            pathname,
            (roleRows ?? []).map((r) => r.role_key),
          )
        ) {
          const redirectUrl = request.nextUrl.clone();
          redirectUrl.pathname = "/dashboard";
          // La página de inicio muestra un aviso claro en lugar de una redirección silenciosa.
          redirectUrl.search = "?acceso=restringido";

          return NextResponse.redirect(redirectUrl);
        }
      }
    }

    // Los usuarios activos no necesitan ver esta página.
    if (isAccessDenied || isLoginPage) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = "/dashboard";
      redirectUrl.search = "";

      return NextResponse.redirect(redirectUrl);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/acceso-denegado"],
};
