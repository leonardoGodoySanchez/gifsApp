# Buscador de GIFs

Aplicación web creada como proyecto de portafolio. Permite buscar GIFs mediante la API de Giphy, ver resultados en una cuadrícula y acceder rápidamente a las búsquedas recientes.

## Características

- Búsqueda de GIFs con actualización automática mediante *debounce*.
- Búsqueda manual al presionar **Enter** o el botón **Buscar**.
- Historial de hasta 8 términos buscados.
- Caché en memoria para reutilizar resultados de búsquedas anteriores.
- Consumo de datos tipado y transformación de la respuesta de Giphy a un modelo propio.

## Herramientas y conceptos de React utilizados

- **React 19:** creación de una interfaz basada en componentes funcionales.
- **TypeScript:** tipado de props, respuestas de la API y datos de los GIFs.
- **Hooks de React:**
  - `useState` para el estado de la búsqueda, resultados e historial.
  - `useEffect` para implementar el *debounce* del campo de búsqueda.
  - `useRef` para mantener una caché de resultados sin provocar renderizados adicionales.
- **Custom Hook (`useGifs`):** centraliza la lógica de búsqueda, historial y caché para mantener los componentes más simples.
- **Props y comunicación entre componentes:** el estado se administra desde el componente principal y se distribuye a los componentes de búsqueda, historial y listado.
- **React StrictMode:** ayuda a detectar problemas potenciales durante el desarrollo.

## Stack adicional

- **Vite:** servidor de desarrollo y compilación para producción.
- **Axios:** cliente HTTP y configuración de una instancia para la API de Giphy.
- **Giphy API:** fuente de los GIFs mostrados en la aplicación.
- **ESLint:** análisis estático para mantener la calidad del código.

## Instalación y ejecución

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea un archivo `.env`

   ```env
   VITE_GIPHY_API_KEY=tu_clave_de_giphy
   ```

3. Inicia el proyecto:

   ```bash
   npm run dev
   ```

## Scripts disponibles

```bash
npm run dev      # entorno de desarrollo
npm run build    # compilación para producción
npm run lint     # revisión de calidad del código
npm run preview  # vista previa del build
```