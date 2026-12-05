-- T32 · Se elimina la verificación pública de certificados (decisión del responsable, 5 dic 2026):
-- los certificados son un reconocimiento, no un documento verificable por terceros.
-- Quita la única función abierta a visitantes sin sesión. La descarga del PDF ahora exige sesión y usa las
-- políticas de acceso de la tabla `certificates` (la propia persona, administración nacional o coordinación del distrito).
-- Aplicar solo después de desplegar el código que ya no la llama.

drop function if exists public.verify_certificate(text);
