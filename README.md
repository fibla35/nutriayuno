# NutriAyuno: Dieta y Ejercicio

Menús en déficit calórico con lo que te gusta, ayuno intermitente (12:12, 14:10, 16:8, 18:6) y calistenia en casa con entreno guiado. Todo en español, sin cuenta y sin anuncios.

- App: un único `www/` (index.html, app.js, art.js, img/) + **Capacitor 8**. Paquete `com.fibla.nutriayuno`.
- Compilación: GitHub Actions → **Releases**:
  - `NutriAyuno-X-prueba.apk` mientras no estén puestos los secretos de la clave de firma (se instala en el móvil para probar).
  - Con los secretos puestos: `NutriAyuno-X.apk` firmado y `NutriAyuno-X-GooglePlay.aab` para subir a Google Play.
- Pruebas: `node tests/engine.test.js` (motor: menús, calorías, gustos, favoritos, fotos) y `python3 tests/ui_test.py` (interfaz en Chrome).
- Premium: producto de compra única `premium_vida` (2,99 €).

## Clave de firma
La clave **no** está en este repositorio (es público). GitHub la toma de dos secretos del repositorio
(Settings → Secrets and variables → Actions → New repository secret):
- `KEYSTORE_BASE64`: el archivo `nutriayuno.keystore` en base64.
- `KEYSTORE_PASSWORD`: su contraseña (la misma para el almacén y la clave, alias `nutriayuno`).

Guarda una copia del archivo de la clave y de la contraseña en un sitio seguro: sin ellos no se pueden publicar actualizaciones con la misma clave de subida.

## Nueva versión
1. Cambia la app en `www/`.
2. Sube `versionCode` (y `versionName`) en `android/app/build.gradle`.
3. Haz push a `main`: GitHub genera el APK y el AAB en Releases.

Política de privacidad: [PRIVACY.md](PRIVACY.md)
