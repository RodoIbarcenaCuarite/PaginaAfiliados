# Manual de Uso - Plataforma de Afiliados Financieros v1.0

Este manual proporciona una guía completa para administrar, desarrollar y desplegar la plataforma. 

**Versión Actual**: `1.0.0` (MVP Completo + Características Pro)

---

## 1. Inicio Rápido (Cómo correr la aplicación)

La aplicación tiene dos partes: **Backend** (API) y **Frontend** (Interfaz visual). Ambas deben funcionar simultáneamente.

### Si la aplicación se detiene o reinicias tu PC:

**Paso 1: Iniciar el Backend**
1. Abre una terminal (PowerShell o CMD).
2. Navega a la carpeta del backend:
   ```bash
   cd d:\RODO\Proyectos\PaginaAfiliados\backend
   ```
3. Activa el entorno virtual:
   ```bash
   .\venv\Scripts\activate
   ```
4. Inicia el servidor:
   ```bash
   uvicorn app.main:app --reload
   ```
   *Debe decir: `Application startup complete.`*

**Paso 2: Iniciar el Frontend**
1. Abre **otra** terminal nueva.
2. Navega a la carpeta del frontend:
   ```bash
   cd d:\RODO\Proyectos\PaginaAfiliados\frontend
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre tu navegador en: [http://localhost:3000](http://localhost:3000)

---

## 2. Estructura del Proyecto (Qué hace cada archivo)

### Backend (`/backend`)
*   `app/main.py`: **El cerebro**. Configura la API, los permisos y conecta todo.
*   `app/database.py`: **Configuración**. Conecta con la base de datos `database.db`.
*   `app/models/`: **Datos**. Define tablas SQL con campos ricos (FAQs, Regulación, Año de fundación).
*   `app/routes/`: **Rutas**. Define las direcciones URL de la API (ahora usa `/log-visit` para evitar bloqueadores).
*   `scripts/seed_data.py`: **Datos Maestros**. Script para reiniciar la BD con contenido rico (Coinbase, eToro, Wise).

### Frontend (`/frontend`)
*   `app/page.tsx`: **Home**. Landing page optimizada con ISR.
*   `app/category/[slug]/page.tsx`: **Página Inteligente**.
    *   *Si hay 1 producto*: Muestra diseño "Featured Platform" (Wise).
    *   *Si hay 2+ productos*: Muestra "Comparison Table" (Coinbase vs eToro).
*   `app/product/[slug]/page.tsx`: **Money Page**. Página de conversión de 9 puntos (TrustBox, FAQs, Schema.org).
*   `app/faq/page.tsx`: **Centro de Ayuda**. Preguntas frecuentes con Schema JSON-LD.
*   `components/`: **Piezas Clave**.
    *   `ComparisonTable.tsx`: Tabla dinámica y responsiva.
    *   `TrustBox.tsx`: Caja de confianza "At a Glance".
    *   `AffiliateButton.tsx`: Botón resiliente (redirige incluso si falla el tracking).
*   `lib/comparisonData.ts`: Datos estáticos para las tablas comparativas.

---

## 3. Características Avanzadas (v1.0)

Esta versión incluye mejoras significativas para conversión y SEO:

1.  **Lógica Condicional Inteligente**: Las categorías detectan automáticamente si deben comportarse como un listado comparativo o como una landing page de producto único.
2.  **Tracking Resiliente**: El sistema de afiliados (`/log-visit`) está diseñado para evadir AdBlockers y garantizar la redirección del usuario en caso de fallo de red.
3.  **SEO Técnico de Triple Capa**: Las páginas de producto inyectan un grafo JSON-LD que combina `Product` + `Review` + `FAQPage` para dominar los resultados de Google.
4.  **Contenido Rico**: Base de datos expandida para soportar preguntas frecuentes por producto, datos de regulación y competidores directos.

---

## 4. Desarrollo: Cómo agregar nuevas páginas

Next.js usa un sistema basado en carpetas (App Router).

1.  Ve a `frontend/app`.
2.  Crea una carpeta nueva llamada `ofertas`.
3.  Dentro, crea un archivo `page.tsx`.
4.  Pega código React básico.
5.  La página existirá automáticamente en `http://localhost:3000/ofertas`.

---

## 5. Despliegue en Servidor

### Requisitos Previos
*   Frontend: Node.js 18+
*   Backend: Python 3.10+
*   Variables de Entorno: `NEXT_PUBLIC_API_URL` (Frontend) y `DATABASE_URL` (Backend, opcional si usas SQLite).

### Pasos Resumidos (VPS Linux)
1.  **Backend**: Ejecutar con Gunicorn + Uvicorn Workers.
    ```bash
    gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app
    ```
2.  **Frontend**: Construir y ejecutar.
    ```bash
    npm run build
    npm start
    ```
3.  **Nginx**: Configurar como proxy inverso apuntando al puerto 3000.

---

## 6. Historial de Versiones

### v1.0.0 (Versión Actual) - Diciembre 2025
*   **Lanzamiento MVP Completo**.
*   Implementación de "Money Pages" con estructura de 9 puntos.
*   Tabla Comparativa dinámica vs Plataforma Destacada.
*   Sistema de Tracking Anti-Bloqueo (`/log-visit`).
*   Base de datos poblada con datos reales de Coinbase, eToro y Wise.
*   Páginas legales y de soporte completas (`/faq`, `/privacy`, etc.).

### v0.5.0 - Beta
*   Estructura base Backend/Frontend.
*   Conexión básica a base de datos.
*   Primeros componentes UI.

