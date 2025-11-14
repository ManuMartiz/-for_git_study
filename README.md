# Presentación 3D Interactiva

Una presentación estilo PowerPoint con modelos 3D interactivos creada con HTML, CSS y Three.js.

## 🎨 Características

- **6 diapositivas** con diferentes modelos 3D animados
- **Navegación intuitiva** con botones, indicadores y teclado
- **Diseño responsive** que se adapta a diferentes tamaños de pantalla
- **Animaciones fluidas** con Three.js
- **Efectos visuales modernos** con gradientes y blur

## 🚀 Modelos 3D Incluidos

1. **Partículas flotantes** - Sistema de partículas coloridas
2. **Cubo rotatorio** - Geometría básica con iluminación dinámica
3. **Esfera texturizada** - Superficie reflectante con sombras suaves
4. **Nudo toroidal** - Geometría compleja con colores vibrantes
5. **Escena múltiple** - Varios objetos 3D orbitando
6. **Espiral de cubos** - Composición final con gradiente de colores

## 📦 Instalación y Uso

### Opción 1: Servidor Python (Recomendado)
```bash
python3 -m http.server 8000
```

Luego abre tu navegador en: `http://localhost:8000`

### Opción 2: Servidor Node.js
```bash
npm install -g http-server
http-server -p 8000
```

### Opción 3: Abrir directamente
Simplemente abre el archivo `index.html` en tu navegador web moderno.

## 🎮 Controles de Navegación

- **Botones de navegación**: Usa los botones ← y → en la parte inferior
- **Indicadores**: Haz clic en los puntos indicadores para ir a una diapositiva específica
- **Teclado**: 
  - `→` o `Espacio`: Siguiente diapositiva
  - `←`: Diapositiva anterior

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura de la presentación
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript**: Lógica de navegación y control
- **Three.js**: Renderizado de modelos 3D y animaciones
- **Google Fonts (Poppins)**: Tipografía moderna

## 📁 Estructura del Proyecto

```
/vercel/sandbox/
├── index.html          # Estructura HTML de la presentación
├── styles.css          # Estilos y diseño visual
├── script.js           # Lógica de navegación y escenas 3D
├── package.json        # Configuración del proyecto
└── README.md           # Este archivo
```

## 🎯 Características Técnicas

- **WebGL**: Renderizado acelerado por hardware
- **Responsive Design**: Se adapta a móviles, tablets y escritorio
- **Animaciones suaves**: 60 FPS con requestAnimationFrame
- **Iluminación dinámica**: Luces ambientales, direccionales y puntuales
- **Materiales realistas**: Phong y Standard materials con reflejos

## 🌐 Compatibilidad

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Notas

- Los modelos 3D se renderizan en tiempo real
- Todas las animaciones son automáticas
- La presentación es completamente interactiva
- No requiere instalación de dependencias adicionales

## 🎨 Personalización

Puedes personalizar fácilmente:
- Colores en `styles.css`
- Modelos 3D en `script.js`
- Contenido de las diapositivas en `index.html`
- Velocidad de animación en las funciones `animate()`

## 📄 Licencia

MIT License - Siéntete libre de usar y modificar este proyecto.

---

**¡Disfruta de tu presentación 3D interactiva!** 🚀✨
