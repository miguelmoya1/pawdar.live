@echo off
REM Script para limpiar archivos obsoletos de Functions después de migración a Data Connect

echo 🧹 Limpiando archivos obsoletos de Cloud Functions...

REM Eliminar triggers que ya no se usan
echo ❌ Eliminando triggers de Firestore obsoletos...
del /f /q functions\src\triggers\on-pet-location-updated.ts 2>nul
del /f /q functions\src\triggers\on-pet-images-updated.ts 2>nul
del /f /q functions\src\triggers\on-report-created.ts 2>nul
del /f /q functions\src\triggers\on-report-updated.ts 2>nul
del /f /q functions\src\triggers\on-sighting-created.ts 2>nul

echo ✅ Archivos obsoletos eliminados

echo.
echo 📋 Próximos pasos:
echo 1. firebase dataconnect:sdk:generate
echo 2. firebase deploy --only dataconnect
echo 3. Revisar functions\src\triggers\on-daily-orphan-image-cleanup.ts
echo 4. Implementar notificaciones con polling (opcional)
echo.
echo 📚 Ver FUNCTIONS_MIGRATION_SUMMARY.md para más detalles

pause
