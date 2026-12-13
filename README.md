# Classic Motor — Concentración de Vehículos Clásicos

Aplicación web desarrollada en **Angular** para la gestión, exhibición e inscripción de automóviles históricos en una concentración estática celebrada en la Sierra de Madrid.

- **Aplicación desplegada en Vercel:** [https://classic-motor-omega.vercel.app/vehiculos](https://TU-URL-DE-VERCEL.vercel.app)
- **Repositorio en GitHub:** [https://github.com/javijscol/classic-motor.git](https://github.com/javijscol/classic-motor)

---

## 1. Descripción y objetivos del proyecto

**Classic Motor** ofrece un portal informativo y funcional para participantes y aficionados a la automoción clásica europea, permitiendo consultar los vehículos inscritos en el evento, filtrar el catálogo en tiempo real, revisar el programa horario de la concentración, registrar nuevos automóviles y consultar la guía de estilo del sistema.

---

## 2. Arquitectura y criterios técnicos implementados

### Angular moderno y gestión reactiva del estado
- **Standalone Components:** Arquitectura modular sin `NgModules`, organizando la aplicación en componentes reutilizables (`Header`, `Footer`, `VehicleCard`) y vistas de página (`Home`, `Vehiculos`, `Itinerario`, `Registro`, `GuiaDeEstilos`).
- **Control Flow nativo:** Uso de la sintaxis `@if` y `@for` con seguimiento eficiente mediante `track`.
- **Signals (`signal` y `computed`):** Estado reactivo centralizado en `VehiculosService` para gestionar la lista de vehículos, los vehículos destacados, las categorías disponibles y el filtrado instantáneo combinado.
- **Consumo de datos y persistencia:** Carga inicial desde archivo local (`public/data/vehiculos.json`) mediante `HttpClient` y persistencia en `localStorage` para las nuevas inscripciones enviadas desde el formulario reactivo (`ReactiveFormsModule`), permitiendo además eliminar las inscripciones propias sin alterar el dataset base.

### Arquitectura CSS, SCSS y metodología BEM
- **Tokens centralizados:** Variables globales en `src/styles/_variables.scss` (paleta cromática, escalas tipográficas, espaciados, radios de borde y sombras) y utilidades reutilizables en `src/styles/_mixins.scss`.
- **BEM estricto:** Nomenclatura `bloque__elemento--modificador` en todos los componentes y páginas, respetando un máximo de 3 niveles de anidamiento SCSS y encapsulación por componente.
- **Guía de Estilo integrada:** Vista dedicada (`/guia-de-estilos`) que documenta los colores corporativos, la jerarquía tipográfica, los botones, insignias, estados de validación de formularios y el componente `<app-vehicle-card>`.

### Diseño Responsive (Mobile-First) y Accesibilidad
- **Enfoque Mobile-First:** Estilos base diseñados para pantallas móviles (`375px`) y adaptados progresivamente mediante media queries para tablet (`768px`) y escritorio (`1440px`).
- **Semántica HTML5 y Accesibilidad:** Uso de etiquetas semánticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), textos alternativos (`alt`) en todas las imágenes, vinculación explícita `label`/`for` en formularios, alertas de validación con `role="alert"` y estados de foco visible (`@include foco-visible`).

---

## 3. Identidad visual

La paleta cromática está inspirada en la automoción clásica europea:
- **British Racing Green (`#1B4332`):** Color principal para cabeceras, titulares y acciones primarias.
- **Rojo Burdeos Clásico (`#7A1C24`):** Color secundario para categorías, alertas y acciones de eliminación.
- **Dorado / Cromo (`#C59B27`):** Color de acento para filetes y contrastes sobre verde.
- **Cuero Tostado (`#6F4E37`):** Metadatos técnicos y detalles secundarios.
- **Crema Marfil (`#FAF8F5`) y Pergamino (`#F2EDE4`):** Fondos y superficies de lectura cómoda.

---

## 4. Estructura de carpetas

```text
classic-motor/
├── public/
│   ├── data/
│   │   └── vehiculos.json          # Dataset inicial de vehículos clásicos
│   └── imagenes/                   # Recursos gráficos de los vehículos
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── footer/             # Pie de página global
│   │   │   ├── header/             # Navegación principal
│   │   │   └── vehicle-card/       # Tarjeta reutilizable de vehículo
│   │   ├── pages/
│   │   │   ├── guia-de-estilos/    # Documentación visual del sistema de diseño
│   │   │   ├── home/               # Portada, presentación y destacados
│   │   │   ├── itinerario/         # Programa horario de la concentración
│   │   │   ├── registro/           # Formulario reactivo de inscripción
│   │   │   └── vehiculos/          # Catálogo completo con filtros reactivos
│   │   ├── services/
│   │   │   └── vehiculos.ts        # Servicio con Signals, HttpClient y localStorage
│   │   ├── app.routes.ts           # Configuración de rutas SPA
│   │   └── app.ts                  # Componente raíz
│   └── styles/
│       ├── _mixins.scss            # Mixins de layout, tarjetas, botones y accesibilidad
│       └── _variables.scss         # Variables globales SCSS
├── angular.json
├── package.json
├── README.md
└── vercel.json                     # Configuración de rewrites SPA para Vercel