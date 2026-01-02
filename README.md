# Trae Badge Plugin - Arquitectura en 3 Fases

Este proyecto implementa un plugin de badge para Trae, separado en **tres fases bien definidas y funcionales**.

## 📋 Estructura del Proyecto

```
tiger/
├── src/
│   ├── phase1-theme-detection.js    # FASE 1: Detección de Tema
│   ├── phase2-badge-creation.js      # FASE 2: Creación del Badge
│   ├── phase3-badge-init.js         # FASE 3: Inicialización y Gestión
│   └── badge-styles.css             # Estilos CSS del badge
├── index.html                        # Archivo principal
└── README.md                         # Este archivo
```

## 🔄 Las Tres Fases

### FASE 1: Detección de Tema (`phase1-theme-detection.js`)

**Responsabilidad:** Detectar automáticamente el color de fondo de la página y determinar si debe usarse el tema claro o oscuro para el badge.

**Funciones principales:**
- `getLuminance(r, g, b)` - Calcula la luminancia de un color RGB
- `parseColor(color)` - Parsea diferentes formatos de color (RGB, HEX)
- `detectBackgroundColor(element)` - Detecta el color de fondo de un elemento
- `autoSelectTheme(container)` - Selecciona automáticamente el tema basado en el fondo

**API exportada:** `window.TraeThemeDetection`

### FASE 2: Creación del Badge (`phase2-badge-creation.js`)

**Responsabilidad:** Crear el DOM del badge con todos sus elementos, estilos y eventos de interacción.

**Funciones principales:**
- `createBadgeDOM(variant, position)` - Crea el elemento DOM del badge
- `attachBadgeEvents(badge)` - Agrega eventos de click y cancelación
- `createBadge(variant, position)` - Función principal que crea el badge completo

**API exportada:** `window.TraeBadgeCreation`

### FASE 3: Inicialización y Gestión (`phase3-badge-init.js`)

**Responsabilidad:** Inicializar el plugin, inyectar estilos, coordinar las fases anteriores y gestionar el ciclo de vida del badge.

**Funciones principales:**
- `injectStyles()` - Inyecta los estilos CSS en el documento
- `initBadge(containerSelector, position)` - Inicializa el badge coordinando las fases 1 y 2
- `destroyPlugin()` - Destruye el plugin y limpia recursos
- `recreateBadge(containerSelector, position)` - Recrea el badge

**API exportada:** `window.TraeBadgePlugin`

## 🚀 Uso

El plugin se inicializa automáticamente al cargar la página. También puedes controlarlo manualmente:

```javascript
// Inicializar manualmente
window.TraeBadgePlugin.init('#root', 'bottom-right');

// Recrear el badge
window.TraeBadgePlugin.recreate('#root', 'top-left');

// Destruir el plugin
window.TraeBadgePlugin.destroy();
```

## 📝 Características

- ✅ Separación clara de responsabilidades en 3 fases
- ✅ Cada fase es funcional e independiente
- ✅ Detección automática de tema basada en el color de fondo
- ✅ Soporte para temas claro y oscuro
- ✅ Posicionamiento configurable (4 esquinas)
- ✅ Botón de cancelación con hover
- ✅ Compatible con dispositivos móviles

## 🔧 Desarrollo

Cada fase puede ser modificada independientemente sin afectar a las demás, facilitando el mantenimiento y las pruebas.

