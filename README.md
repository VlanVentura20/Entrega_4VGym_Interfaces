# 4V GYM

## 1. Descripción

4V GYM es una aplicación web desarrollada con Angular para la gestión de actividades deportivas y monitores de un gimnasio. Permite consultar actividades, visualizar monitores y gestionar la información mediante una API REST.

## 2. Entorno de desarrollo

Tecnologías utilizadas:

- Angular y TypeScript.
- HTML5 y SCSS.
- Bootstrap, Bootstrap Icons y Font awesome.
- Node.js y Express para la API REST.
- JSON para almacenar los datos simulados.

Herramientas: Visual Studio Code, Angular CLI, npm, Git y GitHub.

## 3. Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/VlanVentura20/Entrega_4VGym_Interfaces.git
```

Instalar las dependencias:

```bash
npm install
```

Iniciar Angular:

```bash
ng serve
```

Iniciar API Express:

```bash
node mock-api/server.js
```

Acceder desde el navegador a `http://localhost:4200`.

También es necesario iniciar el servidor Express de la API para que funcionen las peticiones HTTP.

## 4. Estructura del proyecto

- **models:** Clases que representan actividades, monitores y tipos de actividad.
- **services:** Servicios encargados de las peticiones HTTP.
- **header:** Cabecera de la aplicación.
- **footer:** Pie de página con la navegación.
- **page-actividades:** Página de gestión de actividades.
- **page-monitores:** Página de gestión de monitores.
- **card-activity:** Tarjetas de actividades.
- **card-monitor:** Tarjetas de monitores.
- **pop-up-nueva-actividad:** Ventana para crear actividades.
- **pop-up-nuevo-monitor:** Ventana para crear monitores.

## 5. Continuación del desarrollo

Para continuar trabajando:

1. Clonar el repositorio e instalar las dependencias.
2. Iniciar el servidor de la API.
3. Ejecutar Angular con `ng serve`.
4. Mantener actualizados los modelos y servicios cuando se modifique la API.
5. Seguir la estructura de componentes y mantener los estilos en sus respectivos archivos SCSS.

## 6. Repositorio

GitHub: https://github.com/VlanVentura20/Entrega_4VGym_Interfaces