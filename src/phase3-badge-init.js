/**
 * FASE 3: INICIALIZACIÓN Y GESTIÓN
 * 
 * Esta fase se encarga de inicializar el plugin, inyectar estilos,
 * coordinar las fases anteriores y gestionar el ciclo de vida del badge.
 */

// Estilos CSS del badge
const badgeStyles = `
.trae-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  font-weight: 500;
  transition: all 0.2s ease;
  cursor: pointer;
  box-sizing: border-box;
  border-radius: 6px;
  position: fixed;
  padding: 8px 8px 8px 10px;
  height: 28px;
  width: 130px;
  z-index: 9999;
}

.trae-badge:hover.trae-badge--light {
  background-color: #EDEFF2;
}

.trae-badge:hover.trae-badge--dark {
  background-color: #2A2D31;
}

.trae-badge-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.trae-badge-logo {
  flex-shrink: 0;
}

.trae-badge-share {
  flex-shrink: 0;
  color: rgba(78, 82, 87, 1);
}

.trae-badge:hover.trae-badge--light .trae-badge-share {
  color: rgba(38, 41, 44, 1);
}

.trae-badge:hover.trae-badge--dark .trae-badge-share {
  color: #D1D3DB;
}

.trae-badge-cancel {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 16px;
  height: 16px;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  z-index: 10001;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000000;
}

.trae-badge:hover .trae-badge-cancel {
  opacity: 1 !important;
  visibility: visible !important;
}

/* 在移动端设备上始终显示取消按钮 */
@media (hover: none) and (pointer: coarse) {
  .trae-badge-cancel {
    opacity: 1 !important;
    visibility: visible !important;
  }
}

.trae-badge--light {
  background-color: rgba(255, 255, 255, 1);
  color: #ffffff;
  box-shadow: 0px 0px 0.5px 0px rgba(0, 0, 0, 0.12), 0px 1px 3px 0px rgba(0, 0, 0, 0.08), 0px 4px 8px 0px rgba(0, 0, 0, 0.12);
}

.trae-badge--dark {
  background-color: #000000;
  color: #ffffff;
  box-shadow: 0px 0px 0.5px 0px rgba(0, 0, 0, 0.12), 0px 1px 3px 0px rgba(0, 0, 0, 0.08), 0px 4px 8px 0px rgba(0, 0, 0, 0.12);
}

.trae-badge--bottom-right { bottom: 20px; right: 20px; }
.trae-badge--bottom-left { bottom: 20px; left: 20px; }
.trae-badge--top-right { top: 20px; right: 20px; }
.trae-badge--top-left { top: 20px; left: 20px; }
`;

// Función para inyectar estilos CSS
function injectStyles() {
  // Verificar si los estilos ya están inyectados
  const existingStyle = document.getElementById('trae-badge-plugin-styles');
  if (existingStyle) {
    return existingStyle;
  }
  
  // Crear y agregar el elemento style
  const style = document.createElement('style');
  style.id = 'trae-badge-plugin-styles';
  style.textContent = badgeStyles;
  document.head.appendChild(style);
  
  return style;
}

// Función para inicializar el badge
function initBadge(containerSelector = '#root', position = 'bottom-right') {
  // Verificar que las fases anteriores estén disponibles
  if (!window.TraeThemeDetection || !window.TraeBadgeCreation) {
    console.error('TRAE Badge Plugin: Fases anteriores no están disponibles');
    return null;
  }
  
  // Inyectar estilos
  injectStyles();
  
  // Usar requestAnimationFrame para esperar a que el DOM esté listo
  requestAnimationFrame(() => {
    const targetElement = document.querySelector(containerSelector);
    
    if (targetElement) {
      // FASE 1: Detectar tema automáticamente
      const variant = window.TraeThemeDetection.autoSelectTheme(containerSelector);
      
      // FASE 2: Crear el badge
      const badge = window.TraeBadgeCreation.createBadge(variant, position);
      
      console.debug('TRAE Badge Plugin - Badge inicializado:', { variant, position });
      return badge;
    } else {
      // Si el elemento no existe, esperar un poco más
      setTimeout(() => {
        const variant = window.TraeThemeDetection.autoSelectTheme(containerSelector);
        const badge = window.TraeBadgeCreation.createBadge(variant, position);
        console.debug('TRAE Badge Plugin - Badge inicializado (retry):', { variant, position });
        return badge;
      }, 500);
    }
  });
}

// Función para destruir el plugin
function destroyPlugin() {
  const badge = document.getElementById('trae-badge-plugin');
  if (badge) badge.remove();
  
  const style = document.getElementById('trae-badge-plugin-styles');
  if (style) style.remove();
  
  console.debug('TRAE Badge Plugin - Plugin destruido');
}

// Función para recrear el badge
function recreateBadge(containerSelector = '#root', position = 'bottom-right') {
  destroyPlugin();
  return initBadge(containerSelector, position);
}

// Inicialización automática cuando el DOM está listo
function autoInit() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initBadge();
    });
  } else {
    // DOM ya está cargado, pero React puede no haber renderizado
    initBadge();
  }
}

// Exportar API pública
if (typeof window !== 'undefined') {
  // Prevenir múltiples inicializaciones
  if (window.TraeBadgePlugin) {
    console.warn('TRAE Badge Plugin ya está inicializado');
    return;
  }
  
  window.TraeBadgePlugin = {
    init: initBadge,
    destroy: destroyPlugin,
    recreate: recreateBadge
  };
  
  // Auto-inicializar
  autoInit();
}

