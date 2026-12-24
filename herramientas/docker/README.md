<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/docker.svg" alt="Docker" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../git/README.md) · **Docker** · [Dockerfile](dockerfile.md) · [Docker Compose](docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>
<!-- cabecera:fin -->

Plataforma que empaqueta una aplicación con todo lo que necesita para que funcione igual en cualquier máquina.

**Documentos:** Docker (esta página) · [Dockerfile](dockerfile.md) · [Docker Compose](docker-compose.md)

## Índice

- [Cómo funciona](#cómo-funciona)
- [Crear contenedores](#crear-contenedores)
- [Gestionar contenedores](#gestionar-contenedores)
- [Inspeccionar contenedores](#inspeccionar-contenedores)
- [Imágenes](#imágenes)
- [Construcción](#construcción)
- [Registros](#registros)
- [Volúmenes](#volúmenes)
- [Redes](#redes)
- [Sistema y limpieza](#sistema-y-limpieza)
- [Contextos](#contextos)
- [Docker Swarm](#docker-swarm)
- [Seguridad](#seguridad)

## Cómo funciona

```text
Cliente (docker) → API → Demonio (dockerd) → containerd → Contenedores
                             ↕
                    Registro (Docker Hub)
```

| Concepto | Qué es |
|---|---|
| Imagen | Plantilla de solo lectura formada por capas |
| Contenedor | Instancia en ejecución de una imagen |
| Dockerfile | Instrucciones para construir una imagen |
| Volumen | Datos que sobreviven al contenedor |
| Red | Comunicación entre contenedores |
| Registro | Almacén de imágenes |

Un contenedor comparte el kernel del anfitrión. Por eso arranca más rápido y ocupa menos que una máquina virtual.

Los comandos tienen una forma larga, agrupada por objeto, y otra corta: `docker container ls` equivale a `docker ps`.

## Crear contenedores

```bash
docker run -d --name web -p 8080:80 nginx
```

| Opción de `docker run` | Qué hace |
|---|---|
| `-d` | Ejecuta en segundo plano |
| `-it` | Terminal interactiva |
| `--name nombre` | Asigna un nombre |
| `--rm` | Lo elimina al pararse |
| `-p 8080:80` | Puerto del anfitrión y del contenedor |
| `-P` | Publica todos los puertos expuestos |
| `-e CLAVE=valor` | Variable de entorno |
| `--env-file .env` | Variables desde un archivo |
| `-v datos:/ruta` | Monta un volumen |
| `--mount type=bind,src=/a,dst=/b` | Montaje con sintaxis explícita |
| `--tmpfs /tmp` | Carpeta en memoria |
| `-w /app` | Directorio de trabajo |
| `-u 1000:1000` | Usuario y grupo |
| `--network red` | Red a la que se conecta |
| `--hostname nombre` | Nombre del equipo interno |
| `--add-host nombre:ip` | Añade una entrada a `/etc/hosts` |
| `--restart unless-stopped` | Política de reinicio |
| `--memory 512m` / `--cpus 1.5` | Límites de recursos |
| `--entrypoint comando` | Sustituye el punto de entrada |
| `--read-only` | Sistema de archivos de solo lectura |
| `--cap-drop ALL` | Retira privilegios del kernel |
| `--platform linux/amd64` | Arquitectura |
| `--gpus all` | Acceso a las GPU |
| `--pull always` | Descarga siempre la imagen |

Políticas de reinicio: `no`, `on-failure`, `always` y `unless-stopped`.

## Gestionar contenedores

| Comando | Qué hace |
|---|---|
| `docker ps` | Contenedores en marcha |
| `docker ps -a` | Todos |
| `docker ps -q` | Solo los identificadores |
| `docker create imagen` | Crea sin arrancar |
| `docker start web` | Arranca uno parado |
| `docker stop web` | Lo para de forma ordenada |
| `docker restart web` | Lo reinicia |
| `docker kill web` | Lo para de inmediato |
| `docker pause web` / `docker unpause web` | Congela y reanuda |
| `docker wait web` | Espera a que termine y devuelve el código |
| `docker rename web nuevo` | Lo renombra |
| `docker update --memory 1g web` | Cambia los límites |
| `docker rm web` | Lo elimina |
| `docker rm -f web` | Lo para y lo elimina |
| `docker container prune` | Elimina todos los parados |

## Inspeccionar contenedores

| Comando | Qué hace |
|---|---|
| `docker logs web` | Muestra los registros |
| `docker logs -f --tail 100 web` | Los sigue desde las últimas 100 líneas |
| `docker logs --since 1h web` | Registros de la última hora |
| `docker exec -it web sh` | Abre una terminal dentro |
| `docker exec web comando` | Ejecuta un comando |
| `docker attach web` | Se conecta al proceso principal |
| `docker inspect web` | Configuración completa en JSON |
| `docker top web` | Procesos internos |
| `docker stats` | Consumo en tiempo real |
| `docker port web` | Puertos publicados |
| `docker diff web` | Archivos modificados |
| `docker cp web:/ruta ./` | Copia desde el contenedor |
| `docker cp archivo web:/ruta` | Copia hacia el contenedor |
| `docker commit web imagen:1.0` | Crea una imagen a partir del contenedor |
| `docker export web -o web.tar` | Exporta su sistema de archivos |

```bash
docker inspect -f '{{.State.Status}}' web
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' web
```

## Imágenes

| Comando | Qué hace |
|---|---|
| `docker images` | Lista las imágenes |
| `docker pull postgres:17` | Descarga una imagen |
| `docker tag miapp:1.0 usuario/miapp:1.0` | Añade otro nombre |
| `docker rmi miapp:1.0` | Elimina una imagen |
| `docker image inspect nginx` | Muestra sus detalles |
| `docker history nginx` | Muestra sus capas |
| `docker save miapp:1.0 -o miapp.tar` | Guarda en un archivo |
| `docker load -i miapp.tar` | Carga desde un archivo |
| `docker import web.tar miapp:base` | Crea una imagen desde un `export` |
| `docker image prune` | Elimina las que no tienen etiqueta |
| `docker image prune -a` | Elimina todas las que no se usan |

## Construcción

| Comando | Qué hace |
|---|---|
| `docker build -t miapp:1.0 .` | Construye una imagen |
| `docker build -f Dockerfile.dev .` | Con otro Dockerfile |
| `docker build --no-cache .` | Sin usar la caché |
| `docker build --target build .` | Hasta una etapa concreta |
| `docker build --build-arg V=1 .` | Pasa un argumento |
| `docker build --secret id=token,src=token.txt .` | Pasa un secreto sin guardarlo |
| `docker buildx build --platform linux/amd64,linux/arm64 -t usuario/app --push .` | Varias arquitecturas |
| `docker buildx ls` | Lista los constructores |
| `docker buildx create --use` | Crea y selecciona uno |
| `docker buildx du` | Espacio de la caché |
| `docker builder prune` | Limpia la caché |

## Registros

| Comando | Qué hace |
|---|---|
| `docker login` | Inicia sesión en Docker Hub |
| `docker login ghcr.io` | En otro registro |
| `docker logout` | Cierra la sesión |
| `docker push usuario/miapp:1.0` | Sube una imagen |
| `docker search nginx` | Busca en Docker Hub |
| `docker manifest inspect nginx` | Muestra las arquitecturas disponibles |

## Volúmenes

| Comando | Qué hace |
|---|---|
| `docker volume create datos` | Crea un volumen |
| `docker volume ls` | Los lista |
| `docker volume inspect datos` | Muestra sus detalles |
| `docker volume rm datos` | Lo elimina con sus datos |
| `docker volume prune` | Elimina los anónimos sin uso |
| `docker volume prune -a` | Elimina también los que tienen nombre |

| Tipo de montaje | Ejemplo | Uso |
|---|---|---|
| Volumen | `-v datos:/var/lib/mysql` | Datos persistentes, lo gestiona Docker |
| Bind mount | `-v "$(pwd)":/app` | Código durante el desarrollo |
| tmpfs | `--tmpfs /tmp` | Datos temporales en memoria |

Copia de seguridad de un volumen:

```bash
docker run --rm -v datos:/origen:ro -v "$(pwd)":/copia alpine \
    tar czf /copia/datos.tar.gz -C /origen .
```

## Redes

| Comando | Qué hace |
|---|---|
| `docker network create mired` | Crea una red |
| `docker network ls` | Las lista |
| `docker network inspect mired` | Muestra sus detalles |
| `docker network connect mired web` | Conecta un contenedor |
| `docker network disconnect mired web` | Lo desconecta |
| `docker network rm mired` | La elimina |
| `docker network prune` | Elimina las que no se usan |

| Controlador | Características |
|---|---|
| `bridge` | Por defecto, red privada en el equipo |
| `host` | Usa directamente la red del anfitrión |
| `none` | Sin red |
| `overlay` | Une contenedores de varios equipos |
| `macvlan` | Da al contenedor su propia dirección MAC |

En una red creada por el usuario, los contenedores se localizan por su nombre. Dentro de un contenedor, `localhost` es el propio contenedor.

```bash
docker network create mired
docker run -d --name db --network mired -e POSTGRES_PASSWORD=cambiame postgres:17
docker run -d --name api --network mired miapp:1.0      # se conecta a db:5432
```

## Sistema y limpieza

| Comando | Qué hace |
|---|---|
| `docker version` | Versión del cliente y del servidor |
| `docker info` | Información del sistema |
| `docker system df` | Espacio utilizado |
| `docker system events` | Eventos en tiempo real |
| `docker system prune` | Elimina contenedores, redes e imágenes sin uso |
| `docker system prune -a --volumes` | Incluye todas las imágenes sin uso y los volúmenes anónimos |

> [!WARNING]
> Los comandos `prune` no se pueden deshacer. Conviene revisar antes `docker volume ls`.

## Contextos

Permiten gestionar varios servidores Docker desde un mismo equipo.

| Comando | Qué hace |
|---|---|
| `docker context ls` | Lista los contextos |
| `docker context create srv --docker "host=ssh://usuario@servidor"` | Añade un servidor |
| `docker context use srv` | Lo selecciona |
| `docker context rm srv` | Lo elimina |

## Docker Swarm

Orquestador integrado para repartir servicios entre varios equipos.

| Comando | Qué hace |
|---|---|
| `docker swarm init` | Crea el clúster |
| `docker swarm join-token worker` | Muestra cómo unir un nodo |
| `docker swarm leave` | Abandona el clúster |
| `docker node ls` | Lista los nodos |
| `docker node update --availability drain nodo` | Vacía un nodo |
| `docker service create --name web --replicas 3 nginx` | Crea un servicio |
| `docker service ls` / `docker service ps web` | Lista los servicios o sus tareas |
| `docker service logs web` | Muestra los registros |
| `docker service scale web=5` | Cambia el número de réplicas |
| `docker service update --image nginx:1.27 web` | Actualiza sin parar |
| `docker service rollback web` | Vuelve a la versión anterior |
| `docker service rm web` | Lo elimina |
| `docker stack deploy -c compose.yaml app` | Despliega un archivo Compose |
| `docker stack ls` / `docker stack rm app` | Lista o elimina despliegues |
| `docker secret create nombre archivo` | Guarda un secreto |
| `docker config create nombre archivo` | Guarda una configuración |

## Seguridad

- Ejecutar los procesos con un usuario sin privilegios.
- Fijar la versión de las imágenes y actualizarlas con regularidad.
- No incluir secretos en la imagen ni en el Dockerfile.
- Publicar solo los puertos necesarios; en local, con `-p 127.0.0.1:5432:5432`.
- Evitar `--privileged` y no montar `/var/run/docker.sock` sin necesidad.
- Pertenecer al grupo `docker` equivale en la práctica a tener permisos de root.
- Analizar vulnerabilidades con `docker scout cves imagen` o con Trivy.
