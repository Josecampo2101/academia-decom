# Respaldos de la base de producción

Supabase Free no hace copias automáticas. Este proyecto las hace con el flujo
`.github/workflows/respaldo-produccion.yml`:

- Corre **cada 12 horas** (03:17 y 15:17 hora de Colombia) y se puede lanzar a mano (Actions > Respaldo de producción > Run workflow).
- Copia los esquemas `public`, `private`, `auth`, `storage` y `supabase_migrations`.
- La copia se cifra con `BACKUP_PASSPHRASE` y se guarda 30 días como artefacto del flujo (unas 60 copias).
- **No incluye los archivos de Storage** (entregas adjuntas y biblioteca), solo sus registros.

## Secretos del repositorio

| Secreto             | Qué es                                                                                        |
| ------------------- | --------------------------------------------------------------------------------------------- |
| `SUPABASE_DB_URL`   | Dirección "Session pooler" de producción (Supabase > Connect), con la contraseña de la base   |
| `BACKUP_PASSPHRASE` | Clave de cifrado (20+ caracteres). Guardarla también en un gestor de contraseñas: sin ella las copias no se pueden abrir |

## Abrir y restaurar una copia

1. Descarga el artefacto desde la pestaña Actions y descomprime el `.zip`.
2. Descifra: `gpg --output respaldo.dump --decrypt respaldo-produccion-AAAA-MM-DD_HHMM.dump.gpg` (pide la clave).
3. Restaura **primero en un proyecto de prueba** (Staging), nunca encima de producción sin avisar:
   `pg_restore --no-owner --no-privileges --dbname "<dirección de la base destino>" respaldo.dump`.
4. Comprueba conteos de filas de las tablas principales contra producción.

## Copia en tu computador (cada 12 horas)

El script `scripts/respaldo-local.py` descarga las copias cifradas nuevas a una carpeta de tu computador y conserva las últimas 60 (30 días). Si el computador estuvo apagado, al encenderse recupera las que faltan mientras sigan dentro de los 30 días que GitHub las guarda. No guarda secretos ni descifra nada.

### Una sola vez

1. Instala Python 3.9 o superior y la CLI de GitHub (https://cli.github.com).
2. Ejecuta `gh auth login` y entra con la cuenta que tiene acceso al repositorio.
3. Prueba sin descargar nada: `python scripts/respaldo-local.py --simular`.
4. Corre una vez de verdad: `python scripts/respaldo-local.py`. Las copias quedan en `~/Respaldos-DECOM` (cámbialo con `--destino`), junto con `respaldo-local.log`.

### Programarlo cada 12 horas

**Windows** (PowerShell; ajusta las rutas):

```powershell
schtasks /Create /TN "Respaldo DECOM" /SC HOURLY /MO 12 /ST 06:00 `
  /TR "python C:\ruta\al\repo\scripts\respaldo-local.py --destino D:\Respaldos-DECOM"
```

En las propiedades de la tarea activa «Ejecutar lo antes posible si se pasó una ejecución programada»: así se pone al día cuando enciendes el equipo.

**Linux o macOS** (`crontab -e`):

```
0 6,18 * * * python3 /ruta/al/repo/scripts/respaldo-local.py --destino ~/Respaldos-DECOM >> ~/Respaldos-DECOM/cron.log 2>&1
```

El script termina con código 1 y lo dice en el registro si hay errores, si la copia más reciente tiene más de 26 horas o si la última ejecución del flujo en GitHub falló. Revisa `respaldo-local.log` de vez en cuando.

### Tres cosas que conviene saber

- GitHub puede desactivar los flujos programados de un repositorio público tras unos 60 días sin actividad. Si el script avisa de que la copia más reciente es vieja, entra a Actions y revisa que el flujo siga activo.
- Las copias locales siguen cifradas. Guarda `BACKUP_PASSPHRASE` en un gestor de contraseñas: sin ella no se pueden abrir.
### Prueba de restauración (automática)

El flujo **Prueba de restauración del respaldo** (`restaurar-prueba.yml`) corre cada domingo y se puede lanzar a mano desde Actions. Descarga la copia más reciente, la descifra con `BACKUP_PASSPHRASE`, la restaura en una base de PostgreSQL **desechable** que existe solo durante la ejecución (no toca Staging ni producción) y compara el conteo de filas de cada tabla con producción, solo con lecturas. Falla si la restauración da errores, si falta una tabla, si una tabla con datos queda vacía o si una tabla de 20 filas o más queda más de 10 % por debajo. El resultado queda en el resumen de la ejecución.

Primera ejecución (4 dic 2026): 0 errores, 79 de 79 tablas, 3065 de 3065 filas, idéntico a producción.

Lo que esta prueba **no** cubre: los archivos de Storage (la copia solo trae la base de datos) y los permisos finos de los roles de Supabase, que se omiten a propósito en la base desechable.
