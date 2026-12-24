# dev-handbook

Documentación técnica de referencia sobre lenguajes, frameworks, bases de datos, herramientas y sistemas. Cada tema reúne los conceptos esenciales, ejemplos de código y los errores más habituales.

## Contenido

### Lenguajes

| Tema | Contenido |
|---|---|
| [Java](lenguajes/java/README.md) | Sintaxis, POO, colecciones, streams, excepciones |
| [JavaScript](lenguajes/javascript/README.md) | Sintaxis, arrays, objetos, asincronía, DOM |
| [PHP](lenguajes/php/README.md) | Sintaxis, arrays, POO, formularios, PDO |

### Frameworks

| Tema | Contenido |
|---|---|
| [Spring Boot](frameworks/spring-boot/README.md) | API REST, capas, JPA, validación, errores, seguridad |
| [Angular](frameworks/angular/README.md) | Componentes, signals, servicios, rutas, formularios, HTTP |
| [Laravel](frameworks/laravel/README.md) | Rutas, controladores, Eloquent, migraciones, validación |

### Bases de datos

| Tema | Contenido |
|---|---|
| [MySQL](bases-de-datos/mysql/README.md) | Consultas, joins, índices, transacciones, usuarios |
| [PostgreSQL](bases-de-datos/postgresql/README.md) | psql, tipos propios, JSONB, diferencias con MySQL |

### Herramientas

| Tema | Contenido |
|---|---|
| [Git](herramientas/git/README.md) | Flujo de trabajo, ramas, deshacer cambios, remotos |
| [Docker](herramientas/docker/README.md) | Imágenes, contenedores, volúmenes, redes |
| [Dockerfile](herramientas/docker/dockerfile.md) | Instrucciones, multi-stage, buenas prácticas |
| [Docker Compose](herramientas/docker/docker-compose.md) | Servicios, healthchecks, variables de entorno |

### Sistemas

| Tema | Contenido |
|---|---|
| [Linux](sistemas/linux/README.md) | Archivos, permisos, procesos, servicios, red |
| [Windows](sistemas/windows/README.md) | PowerShell, procesos, servicios, red, WSL |

## Próximos contenidos

- **Lenguajes:** Python
- **Ciberseguridad:** bastionado, puesta en producción segura, hacking ético, gestión de incidentes y análisis forense

## Estructura del repositorio

```text
dev-handbook/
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