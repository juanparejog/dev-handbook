<!-- cabecera:inicio -->
<h1><img src="assets/banners/inicio.svg" alt="dev-handbook" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](lenguajes/java/README.md) · [JavaScript](lenguajes/javascript/README.md) · [PHP](lenguajes/php/README.md) |
| Frameworks | [Spring Boot](frameworks/spring-boot/README.md) · [Angular](frameworks/angular/README.md) · [Laravel](frameworks/laravel/README.md) |
| Bases de datos | [MySQL](bases-de-datos/mysql/README.md) · [PostgreSQL](bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](herramientas/git/README.md) · [Docker](herramientas/docker/README.md) · [Dockerfile](herramientas/docker/dockerfile.md) · [Docker Compose](herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](sistemas/linux/README.md) · [Windows](sistemas/windows/README.md) |

</details>
<!-- cabecera:fin -->

Documentación técnica de referencia sobre lenguajes, frameworks, bases de datos, herramientas y sistemas. Cada tema reúne la explicación de los conceptos, tablas de consulta rápida y ejemplos de código.

## Contenido

### Lenguajes

| Tema | Contenido |
|---|---|
| [Java](lenguajes/java/README.md) | Tipos, operadores, control de flujo, arrays, POO, colecciones, streams |
| [JavaScript](lenguajes/javascript/README.md) | Tipos, operadores, control de flujo, arrays, POO, asincronía, DOM |
| [PHP](lenguajes/php/README.md) | Tipos, operadores, control de flujo, arrays, POO, formularios, PDO |

### Frameworks

| Tema | Contenido |
|---|---|
| [Spring Boot](frameworks/spring-boot/README.md) | Funcionamiento, estructura, API REST, JPA, validación, seguridad |
| [Angular](frameworks/angular/README.md) | Funcionamiento, estructura, componentes, signals, rutas, HTTP |
| [Laravel](frameworks/laravel/README.md) | Funcionamiento, estructura, rutas, Eloquent, migraciones, validación |

### Bases de datos

| Tema | Contenido |
|---|---|
| [MySQL](bases-de-datos/mysql/README.md) | Consultas, joins, índices, transacciones, usuarios |
| [PostgreSQL](bases-de-datos/postgresql/README.md) | psql, tipos propios, JSONB, diferencias con MySQL |

### Herramientas

| Tema | Contenido |
|---|---|
| [Git](herramientas/git/README.md) | Referencia de comandos, ramas, historial, remotos, hooks |
| [Docker](herramientas/docker/README.md) | Referencia de comandos, imágenes, contenedores, volúmenes, redes |
| [Dockerfile](herramientas/docker/dockerfile.md) | Instrucciones, multi-stage, buenas prácticas |
| [Docker Compose](herramientas/docker/docker-compose.md) | Servicios, claves de configuración, comandos |

### Sistemas

| Tema | Contenido |
|---|---|
| [Linux](sistemas/linux/README.md) | Referencia de comandos por categoría y scripts de Bash |
| [Windows](sistemas/windows/README.md) | Referencia de PowerShell y CMD por categoría, WSL y scripts |

## Próximos contenidos

- **Lenguajes:** Python
- **Ciberseguridad:** bastionado, puesta en producción segura, hacking ético, gestión de incidentes y análisis forense

## Versión web

El repositorio incluye una web que muestra estos mismos documentos con menú, buscador y tema claro u oscuro. Se publica con GitHub Pages y no necesita compilación.

Para verla en local:

```bash
python -m http.server        # abrir http://localhost:8000
```

Para añadir un tema se crea su documento, se registra en `assets/contenido.json` con su logotipo en `assets/logos/` y se ejecuta `python scripts/generar.py`, que actualiza los banners y los menús.

## Estructura del repositorio

```text
dev-handbook/
├── index.html                   versión web
├── assets/                      diseño, logotipos y banners
├── scripts/                     generación de banners y menús
├── lenguajes/
│   ├── java/
│   ├── javascript/
│   └── php/
├── frameworks/
│   ├── angular/
│   ├── laravel/
│   └── spring-boot/
├── bases-de-datos/
│   ├── mysql/
│   └── postgresql/
├── herramientas/
│   ├── docker/
│   └── git/
└── sistemas/
    ├── linux/
    └── windows/
```

Cada tema tiene su propia carpeta con un `README.md`. Los temas más extensos se dividen en varios documentos dentro de ella.

## Autor

**Juan Parejo García**
Desarrollo web y ciberseguridad
