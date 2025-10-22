# React Jobs - Crash Course Project

Esta es una aplicación simple de bolsa de trabajo construida con React, creada como parte de un curso intensivo. Permite a los usuarios ver, agregar, editar y eliminar ofertas de trabajo.

## Prerrequisitos

Antes de comenzar, asegúrate de tener instalado lo siguiente:
*   [Node.js](https://nodejs.org/) (que incluye npm)

## Instalación y Configuración

1.  **Clona el repositorio:**
    ```bash
    git clone <URL-DE-TU-REPOSITORIO>
    cd react-crash
    ```

2.  **Instala las dependencias:**
    Abre tu terminal en la raíz del proyecto y ejecuta:
    ```bash
    npm install
    ```

## Ejecutar la Aplicación

Este proyecto consta de dos partes: un servidor de desarrollo para el frontend (Vite) y un servidor de datos para el backend (json-server). Necesitas ejecutar ambos simultáneamente en terminales separadas.

1.  **Iniciar el servidor backend:**
    En tu primera terminal, ejecuta:
    ```bash
    npm run server
    ```
    Esto iniciará el servidor JSON en `http://localhost:8000`, que sirve los datos de los trabajos.

2.  **Iniciar el servidor frontend:**
    En una segunda terminal, ejecuta:
    ```bash
    npm run dev
    ```
    Esto iniciará el servidor de desarrollo de React. Ahora puedes abrir tu navegador y visitar `http://localhost:5173` (o el puerto que se especifique en tu terminal) para ver la aplicación en funcionamiento.