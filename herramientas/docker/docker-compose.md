<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/docker-compose.svg" alt="Docker Compose" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../git/README.md) · [Docker](README.md) · [Dockerfile](dockerfile.md) · **Docker Compose** |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [Docker](README.md)
<!-- cabecera:fin -->

Define varios contenedores en un archivo YAML y los levanta con un solo comando.

## Ejemplo: API + base de datos

`compose.yaml`:

```yaml
services:
  api:
    build: .
    ports:
      - "8080:8080"
    environment:
      DB_HOST: db
      DB_NAME: ${DB_NAME}
      DB_USER: ${DB_USER}
      DB_PASSWORD: ${DB_PASSWORD}
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: postgres:17
    environment:
      POSTGRES_DB: ${DB_NAME}
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - db_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER} -d ${DB_NAME}"]
      interval: 5s
      timeout: 3s
      retries: 10
    restart: unless-stopped

volumes:
  db_data:
```

`.env`, en la misma carpeta:

```dotenv
DB_NAME=tienda
DB_USER=app
DB_PASSWORD=cambia_esta_clave
```

> [!IMPORTANT]
> Mete `.env` en `.gitignore` y sube un `.env.example` sin los valores reales.

## Qué hace cada parte

| Clave | Qué hace |
|---|---|
| `build` / `image` | Construye desde un Dockerfile o usa una imagen hecha |
| `ports` | Publica puertos: `anfitrión:contenedor` |
| `environment` | Variables dentro del contenedor |
| `env_file` | Carga esas variables desde un archivo |
| `volumes` | Datos persistentes o carpetas montadas |
| `depends_on` | Orden de arranque |
| `healthcheck` | Comprueba si el servicio está listo |
| `restart` | Qué hacer si se cae |
| `command` / `entrypoint` | Sustituye el comando de la imagen |
| `container_name` | Nombre fijo del contenedor |
| `networks` | Redes a las que se conecta |
| `expose` | Puertos visibles solo para otros servicios |
| `profiles` | Servicios que solo arrancan si se piden |
| `secrets` / `configs` | Archivos sensibles o de configuración |
| `deploy.resources.limits` | Límites de CPU y memoria |
| `user` / `working_dir` | Usuario y carpeta de trabajo |
| `logging` | Destino y tamaño de los registros |
| `extends` / `include` | Reutiliza otra configuración |
| `develop.watch` | Sincroniza el código durante el desarrollo |

Compose crea una red para el proyecto, y cada servicio se alcanza por su nombre. Por eso la API usa `db` como host. La base de datos no publica puertos: solo la ve la API.

## Comandos

| Comando | Qué hace |
|---|---|
| `docker compose up -d` | Crea y arranca en segundo plano |
| `docker compose up -d --build` | Reconstruye antes de arrancar |
| `docker compose up -d --scale api=3` | Varias réplicas; el servicio no puede tener un puerto fijo |
| `docker compose down` | Para y elimina contenedores y redes |
| `docker compose down -v` | Elimina también los volúmenes |
| `docker compose start` / `stop` / `restart` | Arranca, para o reinicia |
| `docker compose pause` / `unpause` | Congela y reanuda |
| `docker compose kill` | Para de inmediato |
| `docker compose rm` | Elimina los contenedores parados |
| `docker compose create` | Crea sin arrancar |
| `docker compose ps` | Estado de los servicios |
| `docker compose ls` | Proyectos en marcha |
| `docker compose logs -f api` | Sigue los registros |
| `docker compose exec db sh` | Terminal en un servicio activo |
| `docker compose run --rm api comando` | Contenedor nuevo para una tarea |
| `docker compose build` | Construye las imágenes |
| `docker compose pull` / `push` | Descarga o sube las imágenes |
| `docker compose images` | Imágenes utilizadas |
| `docker compose top` | Procesos |
| `docker compose stats` | Consumo de recursos |
| `docker compose port api 8080` | Puerto publicado |
| `docker compose cp api:/ruta ./` | Copia archivos |
| `docker compose events` | Eventos en tiempo real |
| `docker compose watch` | Actualiza al cambiar el código |
| `docker compose config` | Muestra la configuración resuelta |
| `docker compose version` | Versión |

Opciones generales: `-f archivo.yaml` (otro archivo), `-p nombre` (nombre del proyecto), `--env-file archivo` y `--profile nombre`.

> [!WARNING]
> `docker compose down -v` borra los datos de la base de datos.

## Configuración para desarrollo

`compose.override.yaml` se aplica solo encima del principal:

```yaml
services:
  db:
    ports:
      - "127.0.0.1:5432:5432"     # accesible solo desde tu equipo
```

En producción, indica el archivo para no cargarlo: `docker compose -f compose.yaml up -d`.
