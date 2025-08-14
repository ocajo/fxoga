# FLEX Pilates Studio - Define tu fuerza, encuentra tu flexibilidad

Una página web moderna y elegante para un estudio de Pilates, inspirada en el diseño de MyHealthPrac con enfoque en la experiencia del usuario y la accesibilidad.

## 🧘‍♀️ Características

### Diseño y UX
- **Diseño Responsivo**: Optimizado para todos los dispositivos (desktop, tablet, móvil)
- **Interfaz Moderna**: Inspirada en MyHealthPrac con gradientes y efectos visuales elegantes
- **Navegación Suave**: Scroll suave y navegación intuitiva
- **Animaciones Fluidas**: Transiciones y efectos visuales que mejoran la experiencia del usuario

### Funcionalidades
- **Navegación Fija**: Barra de navegación con efecto de transparencia
- **Secciones Informativas**: Hero, características, clases, profesores, horarios
- **Formulario de Contacto**: Con validación y notificaciones
- **Estadísticas Animadas**: Contadores animados en la sección hero
- **Efectos Parallax**: Para crear profundidad visual
- **Notificaciones**: Sistema de alertas para feedback del usuario

### Contenido
- **Clases de Pilates**: Mat Pilates, Reformer Avanzado, Pilates Restaurativo
- **Instructores**: Información detallada de los profesionales certificados
- **Horarios**: Programación semanal de clases
- **Información de Contacto**: Ubicación, teléfono, email

## 🚀 Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: 
  - Flexbox y Grid para layouts
  - Gradientes y efectos visuales
  - Animaciones CSS
  - Media queries para responsividad
- **JavaScript Vanilla**:
  - Intersection Observer API
  - Event handling
  - Form validation
  - Smooth scrolling
  - Performance optimization

## 📁 Estructura del Proyecto

```
flex-pilates-studio/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript
├── flex3.png           # Logo actualizado (en uso)
├── flex2.png           # Logo moderno (principal)
├── grupo.016Z.png      # Imagen de comunidad
├── chica yoga.750Z.png # Imagen principal hero
├── espacio.443Z.png    # Imagen del espacio
├── Maria.963Z.png      # Foto de María González
├── carlos.220Z.png     # Foto de Carlos Mendoza
├── ana.181Z.png        # Foto de Ana Silva
├── favicon.svg         # Favicon del sitio
├── branding-guide.md   # Guía de branding
├── README.md           # Documentación
└── PrimerosBocetosAjuste.pdf  # Branding original
```

## 🛠️ Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, para desarrollo)

### Instalación Local

1. **Clona o descarga el proyecto**
   ```bash
       git clone [url-del-repositorio]
    cd flex-pilates-studio
   ```

2. **Abre el archivo index.html**
   - Doble clic en `index.html` para abrir en el navegador
   - O usa un servidor local:
   ```bash
   # Con Python 3
   python -m http.server 8000
   
   # Con Node.js (si tienes http-server instalado)
   npx http-server
   
   # Con PHP
   php -S localhost:8000
   ```

3. **Accede a la página**
   - Abre tu navegador y ve a `http://localhost:8000`

## 🎨 Personalización

### Colores
Los colores principales están definidos en CSS variables:
```css
/* Gradiente principal */
background: linear-gradient(135deg, #E67A5B 0%, #89A3D9 100%);

/* Colores de texto */
color: #333333; /* Texto principal */
color: #666666; /* Texto secundario */
```

### Fuentes
El sitio usa las fuentes Playfair Display y Poppins de Google Fonts:
```css
font-family: 'Playfair Display', serif; /* Para títulos */
font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; /* Para texto */
```

### Contenido
Para personalizar el contenido:
1. Edita `index.html` para cambiar textos e información
2. Modifica `styles.css` para ajustar estilos
3. Actualiza `script.js` para cambiar funcionalidades

## 📱 Responsividad

El sitio está optimizado para:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Móvil**: 320px - 767px

### Breakpoints
```css
@media (max-width: 768px) { /* Tablet y móvil */ }
@media (max-width: 480px) { /* Solo móvil */ }
```

## ⚡ Performance

### Optimizaciones Implementadas
- **Debouncing**: Para eventos de scroll
- **Lazy Loading**: Para imágenes (preparado)
- **Intersection Observer**: Para animaciones eficientes
- **CSS Optimizado**: Con transiciones hardware-accelerated

### Métricas Objetivo
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔧 Funcionalidades JavaScript

### Navegación
- Toggle de menú móvil
- Scroll suave a secciones
- Cambio de fondo en scroll

### Animaciones
- Contadores animados
- Efectos parallax
- Animaciones de entrada
- Efectos ripple en botones

### Formularios
- Validación de email
- Notificaciones de estado
- Prevención de envíos múltiples

### UX
- Tooltips informativos
- Navegación por teclado
- Cierre con Escape

## 🌐 Compatibilidad

### Navegadores Soportados
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Características Web Modernas
- CSS Grid y Flexbox
- Intersection Observer API
- CSS Custom Properties
- ES6+ JavaScript

## 📞 Contacto y Soporte

Para preguntas o soporte técnico:
- **Email**: info@flexpilates.com
- **Teléfono**: +54 351 123-4567
- **Ubicación**: Av. Hipólito Yrigoyen 123, Córdoba, Argentina

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usar, modificar y distribuir libremente.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 🎯 Roadmap

### Próximas Funcionalidades
- [ ] Sistema de reservas online
- [ ] Galería de fotos
- [ ] Blog de yoga
- [ ] Integración con redes sociales
- [ ] Sistema de membresías
- [ ] Página de precios
- [ ] Testimonios de estudiantes
- [ ] Integración con Google Maps

### Mejoras Técnicas
- [ ] PWA (Progressive Web App)
- [ ] SEO optimizado
- [ ] Analytics integrado
- [ ] Backend para formularios
- [ ] Sistema de notificaciones push

---

**Desarrollado con ❤️ para la comunidad de Pilates**
