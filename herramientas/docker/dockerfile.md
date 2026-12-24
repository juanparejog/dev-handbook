<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/dockerfile.svg" alt="Dockerfile" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../git/README.md) · [Docker](README.md) · **Dockerfile** · [Docker Compose](docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [Docker Compose](docker-compose.md)
<!-- cabecera:fin -->

Receta para construir una imagen. Las instrucciones que cambian archivos crean capas, y Docker reutiliza las que no han cambiado.

## Instrucciones

| Instrucción | Qué hace | Ejemplo |
|---|---|---|
| `FROM` | Imagen base o inicio de una etapa | `FROM node:22 AS build` |
| `WORKDIR` | Carpeta de trabajo, la crea si no existe | `WORKDIR /app` |
| `COPY` | Copia archivos | `COPY --chown=app:app . .` |
| `ADD` | Como `COPY`, y además admite URL y extrae `.tar` locales | `ADD app.tar.gz /app` |
| `RUN` | Ejecuta un comando al construir | `RUN npm ci` |
| `CMD` | Comando por defecto al arrancar | `CMD ["node", "index.js"]` |
| `ENTRYPOINT` | Ejecutable fijo; `CMD` pasa a ser sus argumentos | `ENTRYPOINT ["java", "-jar", "app.jar"]` |
| `ENV` | Variable de entorno, queda en la imagen | `ENV NODE_ENV=production` |
| `ARG` | Variable disponible solo al construir | `ARG VERSION=1.0` |
| `EXPOSE` | Documenta el puerto, no lo publica | `EXPOSE 8080` |
| `USER` | Usuario que ejecuta los procesos | `USER app` |
| `VOLUME` | Declara un punto de datos persistentes | `VOLUME /data` |
| `HEALTHCHECK` | Comprueba si el servicio responde | `HEALTHCHECK CMD curl -f http://localhost/` |
| `LABEL` | Metadatos | `LABEL version="1.0"` |
| `SHELL` | Cambia la shell de los comandos | `SHELL ["/bin/bash", "-c"]` |
| `STOPSIGNAL` | Señal de parada | `STOPSIGNAL SIGTERM` |
| `ONBUILD` | Instrucción para las imágenes derivadas | `ONBUILD COPY . .` |

La forma con corchetes (`CMD ["npm", "start"]`) ejecuta el programa directamente. La forma sin corchetes pasa por una shell y puede impedir que reciba la señal de parada.

## Ejemplo: Node

```dockerfile
FROM node:22-alpine
WORKDIR /app

# Primero las dependencias: si no cambian, se reutiliza la caché
COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

USER node
EXPOSE 3000
CMD ["node", "index.js"]
```

## Ejemplo: Java con multi-stage

Una etapa compila y otra ejecuta. La imagen final no lleva Maven ni el código fuente.

```dockerfile
# Etapa 1: compilar
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -q dependency:go-offline
COPY src ./src
RUN mvn -q package -DskipTests

# Etapa 2: ejecutar
FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system app
COPY --from=build /app/target/*.jar app.jar
USER app
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

El `*.jar` funciona si en `target/` solo hay un `.jar`. Si hay varios, pon el nombre exacto.

## .dockerignore

```text
.git
.env
node_modules
target
*.log
```

Evita meter secretos y archivos inútiles en la imagen, y acelera la construcción.

## Construir

```bash
docker build -t miapp:1.0 .
docker build --no-cache -t miapp:1.0 .
docker build -f Dockerfile.dev -t miapp:dev .
docker history miapp:1.0            # ver las capas
```

## Buenas prácticas

- Fija la versión de la imagen base. `latest` cambia sin avisar.
- Ordena de lo que menos cambia a lo que más.
- Usa imágenes pequeñas: `alpine`, `slim` o `jre`.
- No ejecutes como root: usa `USER`.
- Junta en un mismo `RUN` la instalación y la limpieza:

```dockerfile
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*
```

> [!IMPORTANT]
> No metas secretos con `ENV`, `ARG` ni `COPY`: se pueden recuperar de la imagen. Pásalos al arrancar.
