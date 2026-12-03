# Respaldos de la base de producción

Supabase Free no hace copias automáticas. Este proyecto las hace con el flujo
`.github/workflows/respaldo-produccion.yml`:

- Corre cada noche (03:17 hora de Colombia) y se puede lanzar a mano (Actions > Respaldo de producción > Run workflow).
- Copia los esquemas `public`, `private`, `auth`, `storage` y `supabase_migrations`.
- La copia se cifra con `BACKUP_PASSPHRASE` y se guarda 30 días como artefacto del flujo.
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
