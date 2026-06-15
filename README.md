# Catálogo de Películas - CineQuery

Aplicación web para explorar y buscar películas en tiempo real consumiendo la API oficial de **The Movie Database (TMDB)**. Proyecto desarrollado en **React** con **TypeScript** utilizando las mejores prácticas de la arquitectura moderna.

## Características Principales y Tecnologías

El desarrollo cumple estrictamente con los requisitos técnicos exigidos:
*   **Estado del Servidor (Server State):** Gestión de peticiones, caché e invalidación controlada al 100% con **TanStack Query v5 (React Query)**, eliminando por completo el uso de `useEffect`.
*   **Enrutamiento Dinámico:** Rutas estructuradas con **React Router Dom** (`/`, `/search`, y `/movie/:id`) utilizando layouts compartidos.
*   **Formularios y Validación:** Barra de búsqueda controlada mediante **React Hook Form** y blindada con esquemas de validación estrictos de **Zod** (bloqueo y aviso visual si la búsqueda es inferior a 3 caracteres).
*   **Tipado Estricto:** Código robusto en **TypeScript** con interfaces detalladas para las respuestas de la API, prohibiendo el uso del tipo `any`.

---

## Instalación y Configuración

Sigue estos pasos para clonar e instalar el proyecto en tu entorno local:

### 1. Clonar el repositorio (o abrir la carpeta)
Asegúrate de situarte en la raíz del proyecto desde tu terminal:
```bash
cd mi-proyecto-tmdb
```

### 2. Instalar las dependencias
Instala todos los paquetes necesarios del `package.json` de manera automática:
```bash
npm install
```

### 3. Configurar las Variables de Entorno
Para que la aplicación pueda conectarse con la API de TMDB, necesitas configurar tus credenciales de acceso:

1. Modifica el archivo llamado `.env.example` y nómbralo como `.env.local` que se encuentra en la raíz de este proyecto.
2. Añade en la variable `VITE_TMDB_API_TOKEN` tu token largo de acceso de lectura (Bearer Token) de TMDB:

```env
VITE_TMDB_API_TOKEN=tu_bearer_token_jwt_de_tmdb_aqui
```

---

## 💻 Ejecución en Desarrollo

Una vez configuradas las dependencias y las credenciales, arranca el servidor local de desarrollo ejecutando:

```bash
npm run dev
```

La consola te indicará la URL local (normalmente `http://localhost:5173`). Ábrela en tu navegador para interactuar con la aplicación.

---

## 📁 Estructura del Proyecto

*   `src/api/` - Consultas HTTP puras y endpoints centralizados utilizando `fetch`.
*   `src/components/` - Layouts principales de la interfaz y componentes visuales reutilizables (`MovieCard`, etc.).
*   `src/pages/` - Vistas asociadas a las rutas de la aplicación (`Home`, `Search`, `MovieDetail`).
*   `src/types/` - Interfaces de TypeScript para mantener el tipado estricto del servidor.

---
Desarrollado para el módulo de Optativa GS (2º DAW).

Hecho por Jesús Morilla Martínez.