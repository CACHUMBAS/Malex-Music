# Política Git — MALEX 2.0

## Flujo de Trabajo y Ramas
* **Protección de `main`**: La rama `main` está protegida conceptualmente. No realizar desarrollo directo sobre `main` para características (features) o cambios no triviales.
* **Ramas y Worktrees**: Para tareas o características no triviales, trabajar en una rama dedicada o en un Git worktree aislado. Los agentes tienen permiso para crear ramas y worktrees según sea necesario.
* **Commits**: Los agentes pueden crear commits locales una vez completado y verificado el trabajo conforme a la Definition of Done (DoD).
* **Sin Merges Automáticos**: Prohibido realizar merges automáticos a la rama `main`.
* **Verificación Pre-Merge**: Antes de mergear cualquier rama, la base de código debe superar la verificación de tipos, linting, build y tests correspondientes sin errores.

## Reglas de Push y Seguridad
1. **Aprobación Previa para Push**: ANTES de ejecutar `git push`, se debe solicitar y obtener aprobación explícita del usuario.
2. **Prohibición de Force Push**: Estrictamente prohibido usar `git push --force` o `git push -f`.
3. **Prohibición de Force With Lease**: Estrictamente prohibido usar `git push --force-with-lease`.
4. **Ramas Remotas**: Nunca eliminar ramas remotas sin la aprobación explícita del usuario.
5. **Secretos y Seguridad**: Estrictamente prohibido incluir en commits archivos `.env`, secretos, tokens, credenciales o cualquier información sensible.
