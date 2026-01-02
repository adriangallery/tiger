/**
 * FASE 1: DETECCIÓN DE TEMA
 * 
 * Esta fase se encarga de detectar el color de fondo de la página
 * y determinar automáticamente si debe usarse el tema claro o oscuro
 * para el badge.
 */

// Función para calcular la luminancia de un color RGB
function getLuminance(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

// Función para parsear diferentes formatos de color
function parseColor(color) {
  // Intentar parsear formato rgba/rgb
  const rgbaMatch = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/);
  if (rgbaMatch) {
    return [parseInt(rgbaMatch[1]), parseInt(rgbaMatch[2]), parseInt(rgbaMatch[3])];
  }
  
  // Intentar parsear formato hexadecimal de 6 dígitos
  const hexMatch = color.match(/^#([0-9a-f]{6})$/i);
  if (hexMatch) {
    const hex = hexMatch[1];
    return [
      parseInt(hex.substr(0, 2), 16),
      parseInt(hex.substr(2, 2), 16),
      parseInt(hex.substr(4, 2), 16)
    ];
  }
  
  // Intentar parsear formato hexadecimal de 3 dígitos
  const hexShortMatch = color.match(/^#([0-9a-f]{3})$/i);
  if (hexShortMatch) {
    const hex = hexShortMatch[1];
    return [
      parseInt(hex[0] + hex[0], 16),
      parseInt(hex[1] + hex[1], 16),
      parseInt(hex[2] + hex[2], 16)
    ];
  }
  
  return null;
}

// Función para detectar el color de fondo de un elemento
function detectBackgroundColor(element) {
  let targetElement;
  
  if (typeof element === 'string') {
    const found = document.querySelector(element);
    console.debug('Target element found:', found);
    if (!found) return 'rgb(255, 255, 255)';
    targetElement = found;
  } else if (element) {
    targetElement = element;
  } else {
    targetElement = document.body;
  }
  
  let currentElement = targetElement;
  
  // Recorrer la jerarquía de elementos hasta encontrar un color de fondo
  while (currentElement && currentElement !== document.documentElement) {
    const computedStyle = window.getComputedStyle(currentElement);
    const backgroundColor = computedStyle.backgroundColor;
    
    console.debug('Checking element:', currentElement.tagName, currentElement.id, currentElement.className);
    console.debug('Background color:', backgroundColor);
    
    if (backgroundColor && backgroundColor !== 'rgba(0, 0, 0, 0)' && backgroundColor !== 'transparent') {
      console.debug('Found background color:', backgroundColor, 'on element:', currentElement);
      return backgroundColor;
    }
    
    currentElement = currentElement.parentElement;
  }
  
  // Si no se encuentra, intentar con el body
  const bodyStyle = window.getComputedStyle(document.body);
  const bodyBackground = bodyStyle.backgroundColor;
  console.debug('Body background:', bodyBackground);
  if (bodyBackground && bodyBackground !== 'rgba(0, 0, 0, 0)' && bodyBackground !== 'transparent') {
    return bodyBackground;
  }
  
  // Si no se encuentra, intentar con el html
  const htmlStyle = window.getComputedStyle(document.documentElement);
  const htmlBackground = htmlStyle.backgroundColor;
  console.debug('HTML background:', htmlBackground);
  if (htmlBackground && htmlBackground !== 'rgba(0, 0, 0, 0)' && htmlBackground !== 'transparent') {
    return htmlBackground;
  }
  
  // Por defecto, retornar blanco
  console.debug('No background found, returning default white');
  return 'rgb(255, 255, 255)';
}

// Función principal para seleccionar automáticamente el tema
function autoSelectTheme(container) {
  const backgroundColor = detectBackgroundColor(container);
  const rgb = parseColor(backgroundColor);
  
  console.debug('TRAE Badge Plugin - Background detection:', {
    container,
    backgroundColor,
    rgb
  });
  
  if (!rgb) {
    console.debug('TRAE Badge Plugin - No RGB found, using dark theme');
    return 'dark';
  }
  
  const [r, g, b] = rgb;
  const luminance = getLuminance(r, g, b);
  // Si el fondo es claro (luminancia > 128), usar badge oscuro
  // Si el fondo es oscuro (luminancia <= 128), usar badge claro
  const selectedTheme = luminance > 128 ? 'dark' : 'light';
  
  console.debug('TRAE Badge Plugin - Theme selection:', {
    luminance,
    selectedTheme,
    reason: luminance > 128 ? 'Light background -> Dark badge' : 'Dark background -> Light badge'
  });
  
  return selectedTheme;
}

// Exportar funciones para uso en otras fases
if (typeof window !== 'undefined') {
  window.TraeThemeDetection = {
    getLuminance,
    parseColor,
    detectBackgroundColor,
    autoSelectTheme
  };
}

