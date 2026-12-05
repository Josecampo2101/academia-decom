#!/usr/bin/env python3
"""
Respaldo LOCAL de la base de producción (Escuela de Comunicadores D34).

Qué hace
--------
El flujo de GitHub Actions "Respaldo de producción" crea cada 12 horas una copia CIFRADA de la base
y la guarda 30 días como artefacto. Este script, que corre en TU computador cada 12 horas, descarga
las copias nuevas a una carpeta local y conserva las últimas N. Si el computador estuvo apagado,
al encenderse recupera todas las que faltan (mientras sigan dentro de los 30 días de GitHub).

Qué NO hace
-----------
- No descifra las copias (la clave BACKUP_PASSPHRASE no pasa por aquí).
- No guarda secretos: usa la sesión de la CLI de GitHub (`gh auth login`, una sola vez).
- No incluye los archivos de Storage (entregas adjuntas y biblioteca), solo sus registros.

Requisitos
----------
- Python 3.9+ y la CLI de GitHub (`gh`) instalada y con sesión iniciada.
- Una carpeta con espacio (cada copia pesa poco: la base tiene decenas de MB).

Uso
---
    python respaldo-local.py                      # usa las opciones por defecto
    python respaldo-local.py --destino D:\\Respaldos-DECOM --conservar 120
    python respaldo-local.py --simular            # no descarga ni borra nada; solo informa

Código de salida: 0 = todo bien · 1 = hubo errores o la copia más reciente es demasiado vieja.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

# ---------------------------------------------------------------------------------------------
# Configuración por defecto (se puede cambiar con opciones o variables de entorno)
# ---------------------------------------------------------------------------------------------
REPO_POR_DEFECTO = os.environ.get("RESPALDO_REPO", "Josecampo2101/academia-decom")
FLUJO_POR_DEFECTO = os.environ.get("RESPALDO_FLUJO", "respaldo-produccion.yml")
DESTINO_POR_DEFECTO = os.environ.get(
    "RESPALDO_DESTINO", str(Path.home() / "Respaldos-DECOM")
)
CONSERVAR_POR_DEFECTO = int(os.environ.get("RESPALDO_CONSERVAR", "60"))  # 60 copias = 30 días a 12 h
EDAD_MAXIMA_HORAS = float(os.environ.get("RESPALDO_EDAD_MAXIMA_HORAS", "26"))  # alerta si la última es más vieja
TAMANO_MINIMO_BYTES = 20_000  # igual que la comprobación del flujo: menos que esto no es una copia válida
CORRIDAS_A_REVISAR = 40  # cuántas ejecuciones recientes del flujo se consultan
PATRON_ARCHIVO = "respaldo-produccion-*.dump.gpg"


class Resumen:
    """Acumula lo ocurrido para imprimir un resumen y decidir el código de salida."""

    def __init__(self) -> None:
        self.descargadas: list[str] = []
        self.ya_existian = 0
        self.borradas: list[str] = []
        self.errores: list[str] = []
        self.avisos: list[str] = []

    def error(self, mensaje: str) -> None:
        self.errores.append(mensaje)
        registrar(f"ERROR: {mensaje}")

    def aviso(self, mensaje: str) -> None:
        self.avisos.append(mensaje)
        registrar(f"AVISO: {mensaje}")


ARCHIVO_LOG: Path | None = None


def registrar(mensaje: str) -> None:
    """Imprime con hora y, si hay carpeta de destino, también lo guarda en respaldo-local.log."""
    linea = f"{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}  {mensaje}"
    print(linea, flush=True)
    if ARCHIVO_LOG is not None:
        try:
            with ARCHIVO_LOG.open("a", encoding="utf-8") as f:
                f.write(linea + "\n")
        except OSError:
            pass  # el registro nunca debe romper el respaldo


def ejecutar_gh(args: list[str], tiempo_max: int = 300) -> subprocess.CompletedProcess:
    """Ejecuta `gh` y devuelve el resultado; no lanza excepción si el comando falla."""
    return subprocess.run(
        ["gh", *args], capture_output=True, text=True, encoding="utf-8", timeout=tiempo_max
    )


def verificar_gh(resumen: Resumen) -> bool:
    """Comprueba que `gh` existe y tiene sesión iniciada."""
    if shutil.which("gh") is None:
        resumen.error("No se encontró la CLI de GitHub (gh). Instálala desde https://cli.github.com y ejecuta `gh auth login`.")
        return False
    try:
        r = ejecutar_gh(["auth", "status"], tiempo_max=60)
    except subprocess.TimeoutExpired:
        resumen.error("`gh auth status` no respondió a tiempo (¿sin internet?).")
        return False
    if r.returncode != 0:
        resumen.error("`gh` no tiene sesión iniciada. Ejecuta `gh auth login` una vez y vuelve a intentar.")
        return False
    return True


def listar_corridas_exitosas(repo: str, flujo: str, resumen: Resumen) -> list[dict]:
    """Devuelve las ejecuciones exitosas recientes del flujo, de la más nueva a la más vieja."""
    try:
        r = ejecutar_gh(
            ["run", "list", "-R", repo, "--workflow", flujo, "--status", "success",
             "--limit", str(CORRIDAS_A_REVISAR), "--json", "databaseId,createdAt,headSha"]
        )
    except subprocess.TimeoutExpired:
        resumen.error("Se agotó el tiempo al consultar las ejecuciones del respaldo en GitHub.")
        return []
    if r.returncode != 0:
        resumen.error(f"No se pudo consultar GitHub: {r.stderr.strip() or r.stdout.strip()}")
        return []
    try:
        corridas = json.loads(r.stdout or "[]")
    except json.JSONDecodeError:
        resumen.error("GitHub devolvió una respuesta que no se pudo leer.")
        return []
    return sorted(corridas, key=lambda c: c["createdAt"], reverse=True)


def revisar_ultima_corrida_fallida(repo: str, flujo: str, resumen: Resumen) -> None:
    """Avisa si la ejecución más reciente del flujo (sea cual sea su estado) terminó en fallo."""
    try:
        r = ejecutar_gh(
            ["run", "list", "-R", repo, "--workflow", flujo, "--limit", "1",
             "--json", "conclusion,status,createdAt,url"], tiempo_max=60
        )
        datos = json.loads(r.stdout or "[]") if r.returncode == 0 else []
    except (subprocess.TimeoutExpired, json.JSONDecodeError):
        return
    if datos and datos[0].get("status") == "completed" and datos[0].get("conclusion") not in ("success", None):
        resumen.aviso(f"La última ejecución del respaldo en GitHub terminó con '{datos[0]['conclusion']}': {datos[0].get('url')}")


def copias_locales(destino: Path) -> list[Path]:
    """Copias ya descargadas, de la más nueva a la más vieja (el nombre lleva la fecha y hora UTC)."""
    return sorted(destino.glob(PATRON_ARCHIVO), key=lambda p: p.name, reverse=True)


ARCHIVO_ESTADO = ".descargadas.json"


def cargar_estado(destino: Path) -> set[str]:
    """Números de ejecución que ya se descargaron (para no repetir)."""
    try:
        return {str(x) for x in json.loads((destino / ARCHIVO_ESTADO).read_text(encoding="utf-8"))}
    except (OSError, json.JSONDecodeError):
        return set()


def guardar_estado(destino: Path, vistas: set[str], resumen: Resumen) -> None:
    try:
        # Se guardan solo los más recientes para que el archivo no crezca sin límite.
        recientes = sorted(vistas, key=int)[-500:]
        (destino / ARCHIVO_ESTADO).write_text(json.dumps(recientes), encoding="utf-8")
    except OSError as e:
        resumen.error(f"No se pudo guardar el estado de descargas: {e}")


def descargar_corrida(repo: str, corrida: dict, destino: Path, resumen: Resumen, simular: bool) -> None:
    """Descarga el artefacto de una ejecución y lo mueve a `destino` solo si es válido."""
    id_corrida = str(corrida["databaseId"])
    if simular:
        registrar(f"[simulación] se descargaría la ejecución {id_corrida} ({corrida['createdAt']})")
        return
    with tempfile.TemporaryDirectory(prefix="respaldo-decom-") as tmp:
        try:
            r = ejecutar_gh(["run", "download", id_corrida, "-R", repo, "-D", tmp, "-p", "respaldo-produccion-*"])
        except subprocess.TimeoutExpired:
            resumen.error(f"Se agotó el tiempo descargando la ejecución {id_corrida}.")
            return
        if r.returncode != 0:
            resumen.error(f"No se pudo descargar la ejecución {id_corrida}: {r.stderr.strip() or r.stdout.strip()}")
            return
        archivos = list(Path(tmp).rglob(PATRON_ARCHIVO))
        if not archivos:
            resumen.error(f"La ejecución {id_corrida} no trajo ningún archivo de copia.")
            return
        for origen in archivos:
            tamano = origen.stat().st_size
            if tamano < TAMANO_MINIMO_BYTES:
                resumen.error(f"{origen.name} pesa solo {tamano} bytes: se descarta por sospechosa.")
                continue
            final = destino / origen.name
            parcial = destino / (origen.name + ".parcial")
            try:
                shutil.copyfile(origen, parcial)  # se copia con otro nombre y se renombra al final: nunca queda un archivo a medias
                if parcial.stat().st_size != tamano:
                    raise OSError("el tamaño copiado no coincide")
                parcial.replace(final)
            except OSError as e:
                resumen.error(f"No se pudo guardar {origen.name}: {e}")
                parcial.unlink(missing_ok=True)
                continue
            resumen.descargadas.append(final.name)
            registrar(f"Descargada: {final.name} ({tamano / 1_048_576:.1f} MB)")


def aplicar_retencion(destino: Path, conservar: int, resumen: Resumen, simular: bool) -> None:
    """Conserva las `conservar` copias más recientes y borra el resto."""
    sobrantes = copias_locales(destino)[conservar:]
    for ruta in sobrantes:
        if simular:
            registrar(f"[simulación] se borraría {ruta.name}")
            continue
        try:
            ruta.unlink()
            resumen.borradas.append(ruta.name)
        except OSError as e:
            resumen.error(f"No se pudo borrar la copia vieja {ruta.name}: {e}")


def comprobar_frescura(destino: Path, resumen: Resumen) -> None:
    """Avisa si la copia local más reciente es demasiado vieja (señal de que algo dejó de funcionar)."""
    copias = copias_locales(destino)
    if not copias:
        resumen.error("No hay ninguna copia en la carpeta de destino.")
        return
    edad_horas = (datetime.now(timezone.utc) - datetime.fromtimestamp(copias[0].stat().st_mtime, timezone.utc)).total_seconds() / 3600
    # Se mide con la fecha del nombre cuando se puede (la fecha del archivo local es la de la descarga).
    try:
        marca = copias[0].name.removeprefix("respaldo-produccion-").removesuffix(".dump.gpg")  # 2026-12-04_0817
        creada = datetime.strptime(marca, "%Y-%m-%d_%H%M").replace(tzinfo=timezone.utc)
        edad_horas = (datetime.now(timezone.utc) - creada).total_seconds() / 3600
    except ValueError:
        pass
    registrar(f"Copia más reciente: {copias[0].name} (hace {edad_horas:.1f} h)")
    if edad_horas > EDAD_MAXIMA_HORAS:
        resumen.error(f"La copia más reciente tiene {edad_horas:.1f} horas (máximo esperado: {EDAD_MAXIMA_HORAS:.0f}). Revisa el flujo en GitHub Actions.")


def main() -> int:
    global ARCHIVO_LOG
    ap = argparse.ArgumentParser(description="Descarga las copias cifradas de la base de producción a esta computadora.")
    ap.add_argument("--repo", default=REPO_POR_DEFECTO, help="Repositorio de GitHub (propietario/nombre)")
    ap.add_argument("--flujo", default=FLUJO_POR_DEFECTO, help="Archivo del flujo de respaldo")
    ap.add_argument("--destino", default=DESTINO_POR_DEFECTO, help="Carpeta local donde guardar las copias")
    ap.add_argument("--conservar", type=int, default=CONSERVAR_POR_DEFECTO, help="Cuántas copias locales conservar")
    ap.add_argument("--simular", action="store_true", help="No descarga ni borra nada; solo informa")
    args = ap.parse_args()

    resumen = Resumen()
    if args.conservar < 1:
        print("--conservar debe ser al menos 1", file=sys.stderr)
        return 1

    destino = Path(args.destino).expanduser()
    try:
        destino.mkdir(parents=True, exist_ok=True)
        ARCHIVO_LOG = destino / "respaldo-local.log"
    except OSError as e:
        print(f"No se pudo crear la carpeta de destino {destino}: {e}", file=sys.stderr)
        return 1

    # Candado para que dos ejecuciones simultáneas no se pisen (creación exclusiva del archivo).
    candado = destino / ".respaldo-local.lock"
    try:
        fd = os.open(candado, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
        os.write(fd, str(os.getpid()).encode())
        os.close(fd)
    except FileExistsError:
        edad = datetime.now().timestamp() - candado.stat().st_mtime
        if edad < 3 * 3600:
            registrar("Ya hay otra ejecución en curso; se omite esta.")
            return 0
        registrar("Se encontró un candado viejo (más de 3 h); se reemplaza.")
        candado.unlink(missing_ok=True)
        fd = os.open(candado, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
        os.close(fd)

    try:
        registrar(f"Inicio · repo={args.repo} · destino={destino} · conservar={args.conservar}" + (" · SIMULACIÓN" if args.simular else ""))
        if verificar_gh(resumen):
            vistas = cargar_estado(destino)
            for corrida in listar_corridas_exitosas(args.repo, args.flujo, resumen):
                id_corrida = str(corrida["databaseId"])
                if id_corrida in vistas:
                    resumen.ya_existian += 1
                    continue
                antes = len(resumen.errores)
                descargar_corrida(args.repo, corrida, destino, resumen, args.simular)
                if not args.simular and len(resumen.errores) == antes:
                    vistas.add(id_corrida)  # solo se marca como descargada si no hubo errores
                    guardar_estado(destino, vistas, resumen)
            revisar_ultima_corrida_fallida(args.repo, args.flujo, resumen)
        aplicar_retencion(destino, args.conservar, resumen, args.simular)
        if not args.simular:
            comprobar_frescura(destino, resumen)
    finally:
        candado.unlink(missing_ok=True)

    # ---- Resumen final -------------------------------------------------------------------------
    registrar("=" * 70)
    registrar(f"RESUMEN · descargadas: {len(resumen.descargadas)} · ya existían: {resumen.ya_existian} · borradas por antigüedad: {len(resumen.borradas)}")
    registrar(f"Copias locales ahora: {len(copias_locales(destino))} en {destino}")
    for aviso in resumen.avisos:
        registrar(f"  AVISO: {aviso}")
    if resumen.errores:
        registrar(f"TERMINÓ CON {len(resumen.errores)} ERROR(ES):")
        for e in resumen.errores:
            registrar(f"  - {e}")
        return 1
    registrar("Terminó sin errores.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
