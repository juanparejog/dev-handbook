<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/git.svg" alt="Git" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | **Git** · [Docker](../docker/README.md) · [Dockerfile](../docker/dockerfile.md) · [Docker Compose](../docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>
<!-- cabecera:fin -->

Sistema de control de versiones distribuido. Guarda el historial del proyecto y permite trabajar en paralelo con ramas. Los comandos marcados como *destructivos* pueden perder trabajo sin guardar.

## Índice

- [Cómo funciona](#cómo-funciona)
- [Configuración](#configuración)
- [Crear y clonar](#crear-y-clonar)
- [Estado y diferencias](#estado-y-diferencias)
- [Añadir y confirmar](#añadir-y-confirmar)
- [Historial](#historial)
- [Ramas](#ramas)
- [Merge](#merge)
- [Rebase](#rebase)
- [Cherry-pick](#cherry-pick)
- [Resolver conflictos](#resolver-conflictos)
- [Remotos](#remotos)
- [Deshacer cambios](#deshacer-cambios)
- [Stash](#stash)
- [Etiquetas](#etiquetas)
- [Buscar errores](#buscar-errores)
- [Worktrees](#worktrees)
- [Submódulos y subárboles](#submódulos-y-subárboles)
- [Parches y archivos](#parches-y-archivos)
- [Mantenimiento](#mantenimiento)
- [Comandos internos](#comandos-internos)
- [Repositorios grandes](#repositorios-grandes)
- [Archivos especiales](#archivos-especiales)
- [Hooks](#hooks)
- [GitHub CLI](#github-cli)
- [Convenciones](#convenciones)

## Cómo funciona

```text
Directorio de trabajo → Área de preparación → Repositorio local → Repositorio remoto
                  git add               git commit             git push
```

| Término | Significado |
|---|---|
| Commit | Instantánea del proyecto con un identificador único |
| Rama | Puntero móvil a un commit |
| `HEAD` | Commit en el que se está trabajando |
| `HEAD~2` | Dos commits antes de `HEAD` |
| `HEAD^2` | Segundo padre de un commit de merge |
| `origin` | Nombre habitual del repositorio remoto |

## Configuración

| Comando | Qué hace |
|---|---|
| `git config --global user.name "Nombre"` | Define el autor |
| `git config --global user.email "correo"` | Define el correo |
| `git config --global init.defaultBranch main` | Rama inicial por defecto |
| `git config --global core.editor "code --wait"` | Editor de mensajes |
| `git config --global pull.rebase true` | Usa rebase al hacer pull |
| `git config --global core.autocrlf input` | Guarda los finales de línea como LF |
| `git config --global alias.lg "log --oneline --graph --all"` | Crea el alias `git lg` |
| `git config --list --show-origin` | Muestra la configuración y su archivo |
| `git config --global --unset clave` | Elimina un valor |
| `git config --global --edit` | Abre el archivo de configuración |
| `git help comando` | Abre la ayuda |
| `git version` | Muestra la versión |

Los niveles son `--system`, `--global` y `--local`. Tiene prioridad el más específico.

Clave SSH para GitHub:

```bash
ssh-keygen -t ed25519 -C "tu@email.com"
cat ~/.ssh/id_ed25519.pub            # se añade en GitHub > Settings > SSH and GPG keys
ssh -T git@github.com                # comprueba la conexión
```

## Crear y clonar

| Comando | Qué hace |
|---|---|
| `git init` | Crea un repositorio en la carpeta actual |
| `git init --bare` | Crea un repositorio sin directorio de trabajo |
| `git clone url` | Copia un repositorio |
| `git clone url carpeta` | Lo copia en otra carpeta |
| `git clone -b rama url` | Clona y cambia a esa rama |
| `git clone --depth 1 url` | Solo el último commit |
| `git clone --recurse-submodules url` | Incluye los submódulos |

## Estado y diferencias

| Comando | Qué hace |
|---|---|
| `git status` | Estado del directorio |
| `git status -sb` | Formato corto con la rama |
| `git diff` | Cambios sin preparar |
| `git diff --staged` | Cambios preparados |
| `git diff HEAD` | Todos los cambios desde el último commit |
| `git diff rama1 rama2` | Diferencias entre ramas |
| `git diff main...rama` | Cambios de la rama desde que se separó |
| `git diff --stat` | Resumen por archivo |
| `git diff --name-only` | Solo los nombres |
| `git diff --word-diff` | Diferencias por palabras |
| `git difftool` | Las abre en una herramienta visual |

## Añadir y confirmar

| Comando | Qué hace |
|---|---|
| `git add archivo` | Prepara un archivo |
| `git add .` | Prepara la carpeta actual |
| `git add -A` | Prepara todo el repositorio |
| `git add -u` | Solo los archivos ya seguidos |
| `git add -p` | Permite elegir fragmentos |
| `git commit -m "mensaje"` | Crea un commit |
| `git commit -am "mensaje"` | Prepara lo ya seguido y confirma |
| `git commit --amend` | Modifica el último commit |
| `git commit --amend --no-edit` | Igual, con el mismo mensaje |
| `git commit --allow-empty -m "mensaje"` | Commit sin cambios |
| `git commit --fixup hash` | Corrección para fusionar después |
| `git commit -S -m "mensaje"` | Commit firmado |
| `git rm archivo` | Elimina un archivo y prepara el cambio |
| `git rm --cached archivo` | Deja de seguirlo sin borrarlo del disco |
| `git mv origen destino` | Mueve o renombra |

## Historial

| Comando | Qué hace |
|---|---|
| `git log` | Historial completo |
| `git log --oneline --graph --all` | Resumen con todas las ramas |
| `git log -n 5` | Últimos cinco commits |
| `git log -p archivo` | Cambios de un archivo |
| `git log --follow archivo` | Incluye los renombrados |
| `git log --author="Ana"` | Por autor |
| `git log --since="2 weeks ago"` | Por fecha |
| `git log --grep="texto"` | Por mensaje |
| `git log -S "texto"` | Commits que añaden o quitan ese texto |
| `git log -L 10,20:archivo` | Historia de unas líneas |
| `git log main..rama` | Commits de la rama que no están en main |
| `git show hash` | Detalle de un commit |
| `git show hash:archivo` | Un archivo en ese commit |
| `git blame archivo` | Autor de cada línea |
| `git shortlog -sn` | Commits por autor |
| `git reflog` | Movimientos de `HEAD` |
| `git describe --tags` | Nombre legible a partir de la última etiqueta |
| `git range-diff main v1 v2` | Compara dos versiones de una serie de commits |

## Ramas

| Comando | Qué hace |
|---|---|
| `git branch` | Lista las ramas locales |
| `git branch -a` | Incluye las remotas |
| `git branch -vv` | Muestra la rama remota asociada |
| `git branch rama` | Crea una rama |
| `git switch rama` | Cambia de rama |
| `git switch -c rama` | Crea y cambia |
| `git switch -` | Vuelve a la anterior |
| `git switch --detach hash` | Se sitúa en un commit concreto |
| `git switch --orphan rama` | Rama nueva sin historial |
| `git branch -m nuevo` | Renombra la rama actual |
| `git branch -d rama` | Borra una rama fusionada |
| `git branch -D rama` | Borra sin comprobarlo (destructivo) |
| `git branch --merged` / `--no-merged` | Ramas fusionadas o pendientes |
| `git branch -u origin/rama` | Asocia una rama remota |
| `git checkout rama` | Forma clásica de `switch` y `restore` |

## Merge

| Comando | Qué hace |
|---|---|
| `git merge rama` | Integra la rama en la actual |
| `git merge --no-ff rama` | Crea siempre un commit de merge |
| `git merge --ff-only rama` | Solo si puede avanzar sin commit de merge |
| `git merge --squash rama` | Reúne los cambios para un único commit |
| `git merge --abort` | Cancela el merge en curso |
| `git merge --continue` | Continúa tras resolver conflictos |
| `git merge-base rama1 rama2` | Antecesor común |

## Rebase

| Comando | Qué hace |
|---|---|
| `git rebase main` | Recoloca los commits sobre main |
| `git rebase -i HEAD~3` | Edita los últimos tres commits |
| `git rebase --onto main vieja rama` | Mueve la rama a otra base |
| `git rebase -i --autosquash main` | Aplica los commits `fixup` |
| `git rebase --continue` | Continúa tras resolver conflictos |
| `git rebase --skip` | Omite el commit actual |
| `git rebase --abort` | Cancela |

Acciones del rebase interactivo: `pick` (mantener), `reword` (cambiar el mensaje), `edit` (parar para modificar), `squash` (unir con el anterior), `fixup` (unir sin conservar el mensaje), `drop` (eliminar) y `exec` (ejecutar un comando).

| | Merge | Rebase |
|---|---|---|
| Historial | Conserva las ramas | Lineal |
| Commits | Puede añadir uno de merge | Reescribe los existentes |
| Uso habitual | Integrar en la rama principal | Actualizar una rama propia |

> [!WARNING]
> No se debe hacer rebase de commits que otras personas ya estén usando.

## Cherry-pick

| Comando | Qué hace |
|---|---|
| `git cherry-pick hash` | Copia un commit en la rama actual |
| `git cherry-pick a..b` | Copia un rango, sin incluir `a` |
| `git cherry-pick -n hash` | Aplica los cambios sin crear el commit |
| `git cherry-pick --continue` / `--abort` | Continúa o cancela |
| `git cherry main rama` | Commits de la rama aún no aplicados en main |

## Resolver conflictos

```text
<<<<<<< HEAD
versión de la rama actual
=======
versión que llega
>>>>>>> feature/login
```

Se deja el contenido definitivo, se borran las marcas y se continúa:

```bash
git add archivo.txt
git merge --continue                 # o git rebase --continue
```

| Comando | Qué hace |
|---|---|
| `git mergetool` | Abre una herramienta visual |
| `git checkout --ours archivo` | Conserva la versión actual |
| `git checkout --theirs archivo` | Conserva la que llega |
| `git diff --check` | Busca marcas de conflicto pendientes |
| `git config --global rerere.enabled true` | Recuerda las soluciones aplicadas |

En un rebase, `ours` y `theirs` quedan invertidos.

## Remotos

| Comando | Qué hace |
|---|---|
| `git remote -v` | Lista los remotos |
| `git remote add origin url` | Añade un remoto |
| `git remote set-url origin url` | Cambia la dirección |
| `git remote rename origin otro` | Lo renombra |
| `git remote remove origin` | Lo elimina |
| `git remote show origin` | Muestra los detalles |
| `git fetch` | Descarga sin modificar el trabajo local |
| `git fetch --all --prune` | Todos los remotos y limpia ramas borradas |
| `git pull` | Descarga e integra |
| `git pull --rebase` | Integra con rebase |
| `git push` | Sube los commits |
| `git push -u origin rama` | Sube y asocia la rama |
| `git push --all` | Sube todas las ramas |
| `git push origin --delete rama` | Borra una rama remota |
| `git push --force-with-lease` | Fuerza si nadie ha subido cambios (destructivo) |
| `git push --force` | Fuerza sin comprobar (destructivo) |
| `git ls-remote` | Lista las referencias remotas |

## Deshacer cambios

| Comando | Qué hace |
|---|---|
| `git restore archivo` | Descarta los cambios (destructivo) |
| `git restore --staged archivo` | Lo quita del área de preparación |
| `git restore --source=hash archivo` | Recupera la versión de un commit |
| `git reset --soft HEAD~1` | Quita el commit y deja los cambios preparados |
| `git reset HEAD~1` | Quita el commit y deja los cambios sin preparar |
| `git reset --hard HEAD~1` | Quita el commit y los cambios (destructivo) |
| `git revert hash` | Crea un commit que deshace otro |
| `git revert -m 1 hash` | Deshace un merge |
| `git clean -n` | Muestra qué archivos sin seguir se borrarían |
| `git clean -fd` | Borra archivos y carpetas sin seguir (destructivo) |

Para commits ya publicados se usa `revert`, porque no reescribe el historial.

Recuperar un commit perdido:

```bash
git reflog
git switch -c recuperada hash
```

## Stash

| Comando | Qué hace |
|---|---|
| `git stash` | Guarda los cambios temporalmente |
| `git stash push -m "mensaje"` | Con mensaje |
| `git stash -u` | Incluye archivos sin seguir |
| `git stash push -p` | Permite elegir fragmentos |
| `git stash list` | Lista lo guardado |
| `git stash show -p stash@{0}` | Muestra el contenido |
| `git stash apply` | Recupera y lo conserva |
| `git stash pop` | Recupera y lo elimina |
| `git stash branch rama` | Lo recupera en una rama nueva |
| `git stash drop stash@{0}` | Elimina uno (destructivo) |
| `git stash clear` | Elimina todos (destructivo) |

## Etiquetas

| Comando | Qué hace |
|---|---|
| `git tag` | Lista las etiquetas |
| `git tag v1.0.0` | Etiqueta ligera |
| `git tag -a v1.0.0 -m "mensaje"` | Etiqueta anotada |
| `git tag -a v0.9 hash -m "mensaje"` | Etiqueta un commit anterior |
| `git tag -d v1.0.0` | Borra la local |
| `git tag -v v1.0.0` | Verifica la firma |
| `git push origin v1.0.0` | Sube una etiqueta |
| `git push --tags` | Sube todas |
| `git push origin --delete v1.0.0` | Borra la remota |

## Buscar errores

| Comando | Qué hace |
|---|---|
| `git grep "texto"` | Busca en los archivos seguidos |
| `git bisect start` | Inicia una búsqueda binaria |
| `git bisect bad` / `git bisect good hash` | Marca commits con y sin el error |
| `git bisect run ./test.sh` | Automatiza la búsqueda |
| `git bisect reset` | Termina y vuelve a la rama |

## Worktrees

Permiten tener varias ramas abiertas a la vez en carpetas distintas.

| Comando | Qué hace |
|---|---|
| `git worktree add ../carpeta rama` | Abre una rama en otra carpeta |
| `git worktree list` | Lista los existentes |
| `git worktree remove ../carpeta` | Elimina uno |
| `git worktree prune` | Limpia referencias antiguas |

## Submódulos y subárboles

| Comando | Qué hace |
|---|---|
| `git submodule add url ruta` | Añade un repositorio dentro de otro |
| `git submodule update --init --recursive` | Descarga los submódulos |
| `git submodule update --remote` | Los actualiza a la última versión |
| `git submodule status` | Muestra su estado |
| `git submodule foreach 'git pull'` | Ejecuta un comando en cada uno |
| `git submodule deinit ruta` | Lo desactiva |
| `git subtree add --prefix=ruta url rama` | Integra otro repositorio como carpeta |

## Parches y archivos

| Comando | Qué hace |
|---|---|
| `git format-patch -1 hash` | Crea un parche de un commit |
| `git am archivo.patch` | Aplica un parche como commit |
| `git apply archivo.patch` | Aplica un diff sin crear commit |
| `git send-email archivo.patch` | Envía parches por correo, requiere el paquete `git-email` |
| `git request-pull main url` | Genera un resumen de cambios |
| `git archive -o app.zip HEAD` | Exporta el código sin historial |
| `git bundle create repo.bundle --all` | Empaqueta el repositorio en un archivo |
| `git notes add -m "nota" hash` | Añade una nota a un commit |

## Mantenimiento

| Comando | Qué hace |
|---|---|
| `git gc` | Limpia y optimiza |
| `git maintenance start` | Programa el mantenimiento |
| `git fsck` | Comprueba la integridad |
| `git prune` | Elimina objetos sin referencias |
| `git count-objects -vH` | Tamaño del repositorio |
| `git repack -ad` | Reempaqueta los objetos |

Para eliminar un archivo de todo el historial se usa la herramienta externa `git filter-repo`. Si se ha publicado una clave, lo primero es revocarla.

## Comandos internos

Se usan sobre todo en scripts y para entender el funcionamiento de Git.

| Comando | Qué hace |
|---|---|
| `git rev-parse HEAD` | Devuelve el hash completo |
| `git rev-parse --show-toplevel` | Raíz del repositorio |
| `git rev-list --count HEAD` | Número de commits |
| `git cat-file -p hash` | Contenido de un objeto |
| `git hash-object archivo` | Calcula el hash de un archivo |
| `git ls-files` | Archivos seguidos |
| `git ls-tree -r HEAD` | Archivos de un commit |
| `git show-ref` | Lista las referencias |
| `git for-each-ref` | Recorre las referencias con formato |
| `git symbolic-ref HEAD` | Rama a la que apunta `HEAD` |
| `git update-ref ref hash` | Cambia una referencia |
| `git update-index --skip-worktree archivo` | Ignora los cambios locales de un archivo |
| `git check-ignore -v archivo` | Indica qué regla lo ignora |
| `git write-tree` / `git commit-tree` | Crean árboles y commits a bajo nivel |

## Repositorios grandes

| Comando | Qué hace |
|---|---|
| `git clone --filter=blob:none url` | Descarga los archivos cuando hacen falta |
| `git sparse-checkout set carpeta` | Trabaja solo con parte del repositorio |
| `git sparse-checkout disable` | Recupera todos los archivos |
| `git fetch --unshallow` | Completa un clon parcial |
| `git lfs track "*.psd"` | Gestiona binarios grandes, requiere Git LFS |

## Archivos especiales

**`.gitignore`** indica qué no se sigue. Solo afecta a archivos que aún no están en el repositorio.

```gitignore
.env
node_modules/
vendor/
target/
*.log
!importante.log
/build
**/temp/
```

**`.gitattributes`** define el tratamiento por tipo de archivo:

```gitattributes
* text=auto
*.sh text eol=lf
*.png binary
```

## Hooks

Scripts que se ejecutan ante ciertos eventos. Se guardan en `.git/hooks` y deben ser ejecutables.

| Hook | Cuándo se ejecuta |
|---|---|
| `pre-commit` | Antes de crear el commit |
| `commit-msg` | Al validar el mensaje |
| `pre-push` | Antes de subir |
| `post-merge` | Después de un merge |
| `pre-receive` | En el servidor, antes de aceptar cambios |

`git config core.hooksPath .githooks` permite compartirlos en el repositorio.

## GitHub CLI

Herramienta aparte de Git para trabajar con GitHub desde la terminal.

| Comando | Qué hace |
|---|---|
| `gh auth login` | Inicia sesión |
| `gh repo create` | Crea un repositorio |
| `gh repo clone usuario/repo` | Clona |
| `gh pr create` | Abre una pull request |
| `gh pr checkout 12` | Descarga una pull request |
| `gh pr merge 12` | La fusiona |
| `gh issue list` | Lista las incidencias |
| `gh run watch` | Sigue una ejecución de Actions |

## Convenciones

Mensajes según [Conventional Commits](https://www.conventionalcommits.org): `tipo: descripción`.

| Tipo | Uso |
|---|---|
| `feat` | Función nueva |
| `fix` | Corrección |
| `docs` | Documentación |
| `style` | Formato, sin cambios de lógica |
| `refactor` | Cambio interno sin alterar el comportamiento |
| `perf` | Mejora de rendimiento |
| `test` | Tests |
| `build` / `ci` | Compilación e integración continua |
| `chore` | Mantenimiento |

| Estrategia de ramas | Características |
|---|---|
| GitHub Flow | `main` siempre desplegable y ramas cortas con pull request |
| Git Flow | `main`, `develop`, `feature/*`, `release/*` y `hotfix/*` |
| Trunk-based | Cambios pequeños y frecuentes sobre la rama principal |
