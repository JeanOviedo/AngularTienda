# 🛒 AngularTienda - Premium E-commerce Template

AngularTienda es una plantilla moderna, hermosa y profesional de una tienda online, desarrollada con **Angular 15** y diseñada bajo estándares **UI/UX Premium**. La aplicación consume datos en tiempo real desde la API pública de `FakeStoreAPI`.

## ✨ Características Principal

- 🏠 **Home Page**: Hero de alto impacto, banners promocionales y sección de productos destacados.
- 🛍️ **Tienda Completa**: Listado dinámico de productos desde API con estados de carga (skeletons).
- 📂 **Categorías**: Navegación por departamentos (Electrónica, Joyería, Ropa).
- 📦 **Detalle de Producto**: Vista detallada con rating dinámico, descripción y selector de cantidad.
- 🛒 **Carrito de Compras**: Gestión de estado con RxJS, cálculo de totales y simulador de checkout seguro.
- 📰 **Blog & Contacto**: Secciones informativas con diseño minimalista y moderno.
- 📱 **Responsive Design**: Experiencia optimizada para móviles, tablets y escritorio.

## 🛠️ Stack Tecnológico

- **Core**: Angular 15
- **Estilos**: TailwindCSS (Utility-first CSS)
- **Estado**: RxJS (BehaviorSubjects para el carrito)
- **API**: [FakeStoreAPI](https://fakestoreapi.com/)
- **Iconos**: Heroicons & Font Awesome
- **Gestor de Paquetes**: NPM

## 🚀 Instalación y Desarrollo

Sigue estos pasos para ejecutar el proyecto localmente:

1. **Clonar el repositorio**:
   ```bash
   git clone <url-del-repositorio>
   cd AngularTienda
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Ejecutar el servidor de desarrollo**:
   ```bash
   npm start
   ```
   Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente si cambias los archivos.

## 📦 Despliegue en GitHub Pages

Para desplegar esta plantilla de forma rápida en GitHub Pages, sigue estos pasos:

### 1. Preparación Automática (Recomendado)

Se ha configurado un **GitHub Action** que despliega automáticamente el contenido cuando haces un `push` a la rama `main`. Solo asegúrate de:
- Habilitar GitHub Pages en la configuración de tu repositorio (`Settings > Pages`).
- Seleccionar `GitHub Actions` como fuente de despliegue.

### 2. Despliegue Manual con Angular CLI

Si prefieres hacerlo manualmente desde tu terminal:

1. **Instala el paquete de despliegue**:
   ```bash
   npm install -g angular-cli-ghpages
   ```

2. **Construye el proyecto**:
   ```bash
   ng build --base-href /<nombre-de-tu-repo>/
   ```

3. **Sube a GitHub Pages**:
   ```bash
   npx angular-cli-ghpages --dir=dist/angular-tienda
   ```

## 📐 Arquitectura

El proyecto sigue una estructura limpia y escalable:
- `src/app/core`: Servicios globales, interceptores y modelos de datos.
- `src/app/shared`: Componentes reutilizables (Navbar, Footer, Product Card).
- `src/app/pages`: Componentes de páginas principales.
- `src/app/services`: Lógica de negocio y comunicación con la API.

---
Desarrollado con ❤️ para la comunidad de Angular.
