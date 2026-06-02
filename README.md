# CAR-5 Lubricadora — App Móvil

App móvil PWA para registro de lubricación de vehículos.  
Los clientes la abren desde su celular y tú ves todos los registros en Google Sheets.

---

## ¿Qué incluye?

- Formulario por secciones: Vehículo, Motor, Caja, Corona, Hidráulico
- Indicadores de estado: Al día / Próximo a vencer / Vencido
- Guarda en Google Sheets automáticamente
- Funciona offline (guarda localmente si no hay internet)
- Se instala como app en Android e iPhone (PWA)
- Logo y colores de CAR-5 Lubricadora

---

## Publicar en GitHub Pages (GRATIS)

### Paso 1 — Sube el código a GitHub
1. Crea una cuenta en [github.com](https://github.com) si no tienes
2. Haz clic en **"New repository"**
3. Nombre: `car5-lubricadora`
4. Marca **"Public"**
5. Haz clic en **"Create repository"**
6. Sube todos los archivos (arrastra y suelta en la interfaz web)

### Paso 2 — Activa GitHub Pages
1. Ve a **Settings** del repositorio
2. En el menú lateral: **Pages**
3. Source: **Deploy from a branch**
4. Branch: **main** / carpeta: **/ (root)**
5. Haz clic en **Save**
6. En unos minutos tu app estará en:  
   `https://TU_USUARIO.github.io/car5-lubricadora`

---

## Conectar Google Sheets (para guardar registros)

### Paso 1 — Crea la hoja
1. Crea un nuevo Google Sheets en [sheets.google.com](https://sheets.google.com)
2. Nómbralo: **CAR-5 Registros**
3. No necesitas crear columnas, el script las crea solo

### Paso 2 — Instala el script
1. En tu Google Sheet ve a **Extensiones > Apps Script**
2. Borra todo el código que aparece
3. Copia y pega el contenido del archivo `google-apps-script.gs`
4. Guarda (Ctrl+S)

### Paso 3 — Despliega el script
1. Haz clic en **"Implementar"** > **"Nueva implementación"**
2. Tipo: **Aplicación web**
3. Ejecutar como: **Yo**
4. Acceso: **Cualquier persona**
5. Haz clic en **"Implementar"**
6. Copia la **URL** que aparece

### Paso 4 — Configura la app
1. Abre el archivo `js/config.js`
2. Pega la URL en `GOOGLE_SCRIPT_URL`
3. Vuelve a subir el archivo a GitHub

---

## Tu app lista para clientes

Comparte este enlace con tus clientes:  
**`https://TU_USUARIO.github.io/car5-lubricadora`**

Los clientes pueden:
- Abrirla desde cualquier celular sin descargar nada
- Añadirla a su pantalla de inicio (Android: menú > "Agregar a inicio" / iPhone: Safari > "Compartir" > "Añadir a pantalla de inicio")

---

## Estructura de archivos

```
car5-lubricadora/
├── index.html              ← App principal
├── manifest.json           ← Configuración PWA
├── sw.js                   ← Service Worker (modo offline)
├── css/
│   └── style.css           ← Estilos
├── js/
│   ├── config.js           ← Tu configuración (edita aquí)
│   └── app.js              ← Lógica de la app
├── icons/
│   ├── icon-192.png        ← Icono de la app (coloca tu logo aquí)
│   └── icon-512.png        ← Icono grande
└── google-apps-script.gs   ← Script para Google Sheets
```

---

## Íconos de la app

Coloca tu logo de CAR-5 en formato PNG en la carpeta `icons/`:
- `icon-192.png` — 192×192 píxeles
- `icon-512.png` — 512×512 píxeles

Puedes crear estos íconos gratis en [favicon.io](https://favicon.io) o [realfavicongenerator.net](https://realfavicongenerator.net)

---

*CAR-5 Lubricadora — Huaquillas, El Oro*
