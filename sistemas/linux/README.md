<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/linux.svg" alt="Linux" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | **Linux** · [Windows](../windows/README.md) |

</details>

Relacionado: [Windows](../windows/README.md)
<!-- cabecera:fin -->

Referencia de comandos de terminal y administración. Los paquetes usan `apt` (Debian y Ubuntu), con las equivalencias de otras distribuciones. Algunos comandos requieren instalar un paquete adicional.

## Índice

- [Estructura del sistema](#estructura-del-sistema)
- [Ayuda y sesión](#ayuda-y-sesión)
- [Navegación y archivos](#navegación-y-archivos)
- [Ver contenido](#ver-contenido)
- [Buscar](#buscar)
- [Procesar texto](#procesar-texto)
- [Redirecciones y tuberías](#redirecciones-y-tuberías)
- [Compresión](#compresión)
- [Permisos y propietarios](#permisos-y-propietarios)
- [Usuarios y grupos](#usuarios-y-grupos)
- [Procesos](#procesos)
- [Servicios y registros](#servicios-y-registros)
- [Paquetes](#paquetes)
- [Red](#red)
- [SSH y transferencias](#ssh-y-transferencias)
- [Firewall](#firewall)
- [Discos y sistemas de archivos](#discos-y-sistemas-de-archivos)
- [Hardware y sistema](#hardware-y-sistema)
- [Fecha y hora](#fecha-y-hora)
- [Tareas programadas](#tareas-programadas)
- [Variables de entorno](#variables-de-entorno)
- [Seguridad y cifrado](#seguridad-y-cifrado)
- [Diagnóstico](#diagnóstico)
- [Terminal](#terminal)
- [Scripts de Bash](#scripts-de-bash)

## Estructura del sistema

| Ruta | Contenido |
|---|---|
| `/` | Raíz |
| `/bin`, `/usr/bin` | Programas |
| `/sbin`, `/usr/sbin` | Programas de administración |
| `/boot` | Arranque y kernel |
| `/dev` | Dispositivos |
| `/etc` | Configuración |
| `/home` | Carpetas de los usuarios |
| `/lib` | Librerías |
| `/media`, `/mnt` | Puntos de montaje |
| `/opt` | Software de terceros |
| `/proc`, `/sys` | Información del kernel |
| `/root` | Carpeta de root |
| `/run` | Datos en ejecución |
| `/srv` | Datos de servicios |
| `/tmp` | Temporales |
| `/usr/local` | Software instalado manualmente |
| `/var` | Datos variables; los registros están en `/var/log` |

## Ayuda y sesión

| Comando | Qué hace |
|---|---|
| `man comando` | Manual |
| `comando --help` | Ayuda breve |
| `apropos palabra` | Busca en los manuales |
| `whatis comando` | Descripción de una línea |
| `type comando` | Indica si es alias, función o programa |
| `which comando` / `whereis comando` | Localiza el programa |
| `history` | Historial |
| `!!` / `!n` | Repite el último comando o el número n |
| `clear` | Limpia la pantalla |
| `alias ll='ls -lah'` / `unalias ll` | Crea o elimina un alias |
| `exit` / `logout` | Cierra la sesión |
| `echo texto` / `printf "%s\n" texto` | Muestra texto |
| `reboot` / `shutdown -h now` | Reinicia o apaga |
| `shutdown -r +10` / `shutdown -c` | Programa un reinicio o lo cancela |

## Navegación y archivos

| Comando | Qué hace |
|---|---|
| `pwd` | Carpeta actual |
| `cd ruta` | Cambia de carpeta |
| `cd ..` / `cd ~` / `cd -` | Superior, personal o anterior |
| `pushd ruta` / `popd` | Pila de carpetas |
| `ls -lah` | Lista con detalles y ocultos |
| `ls -lt` / `ls -lS` | Ordena por fecha o tamaño |
| `tree -L 2` | Muestra el árbol |
| `mkdir -p a/b/c` | Crea carpetas anidadas |
| `rmdir carpeta` | Elimina una carpeta vacía |
| `touch archivo` | Crea o actualiza la fecha |
| `cp -r origen destino` | Copia carpetas |
| `cp -a origen destino` | Copia conservando atributos |
| `mv origen destino` | Mueve o renombra |
| `rm archivo` / `rm -r carpeta` | Elimina, sin papelera |
| `rm -i archivo` | Pide confirmación |
| `shred -u archivo` | Sobrescribe y elimina |
| `ln -s destino enlace` | Enlace simbólico |
| `ln destino enlace` | Enlace duro |
| `readlink -f enlace` / `realpath ruta` | Ruta real |
| `basename ruta` / `dirname ruta` | Nombre o carpeta |
| `stat archivo` | Metadatos |
| `file archivo` | Tipo de archivo |
| `mktemp` | Crea un temporal |
| `truncate -s 0 archivo` | Vacía un archivo |
| `split -b 100M archivo` | Lo divide en partes |

Comodines: `*` (cualquier texto), `?` (un carácter), `[abc]` (uno de ellos) y `{a,b}` (alternativas).

## Ver contenido

| Comando | Qué hace |
|---|---|
| `cat archivo` / `tac archivo` | Muestra todo, o del final al principio |
| `less archivo` | Muestra con desplazamiento |
| `head -n 20 archivo` | Primeras líneas |
| `tail -n 20 archivo` | Últimas líneas |
| `tail -f archivo` | Sigue los cambios |
| `nl archivo` | Numera las líneas |
| `wc -l archivo` | Cuenta líneas (`-w` palabras, `-c` bytes) |
| `diff a b` / `diff -u a b` | Compara archivos |
| `cmp a b` | Compara byte a byte |
| `comm a b` | Líneas comunes de archivos ordenados |
| `strings archivo` | Texto dentro de un binario |
| `xxd archivo` / `hexdump -C archivo` | Vista hexadecimal |
| `nano archivo` / `vim archivo` | Editores |

En Vim: `i` para escribir, `Esc` para volver al modo normal, `:w` guarda, `:q` sale, `:wq` guarda y sale, `:q!` sale sin guardar, `dd` borra una línea, `u` deshace y `/texto` busca.

## Buscar

| Comando | Qué hace |
|---|---|
| `find . -name "*.log"` | Por nombre |
| `find . -iname "*.log"` | Sin distinguir mayúsculas |
| `find . -type d` | Solo carpetas (`f` para archivos) |
| `find . -size +100M` | Por tamaño |
| `find . -mtime -7` | Modificados en la última semana |
| `find . -user ana -perm 644` | Por propietario y permisos |
| `find . -empty` | Vacíos |
| `find . -name "*.tmp" -delete` | Los elimina |
| `find . -name "*.sh" -exec chmod +x {} +` | Ejecuta un comando |
| `locate archivo` / `updatedb` | Búsqueda en índice y su actualización |
| `grep "texto" archivo` | Busca texto |
| `grep -rin "texto" ruta` | Recursivo, sin mayúsculas y con línea |
| `grep -v "texto" archivo` | Líneas que no lo contienen |
| `grep -c` / `grep -l` / `grep -o` | Cuenta, solo archivos o solo la coincidencia |
| `grep -E "a\|b" archivo` | Expresión regular extendida |
| `grep -A 2 -B 2 "texto" archivo` | Líneas de contexto |

## Procesar texto

| Comando | Qué hace |
|---|---|
| `sort archivo` | Ordena (`-n` numérico, `-r` inverso, `-u` únicos) |
| `sort -t, -k2 archivo` | Por la segunda columna |
| `uniq -c` | Cuenta líneas repetidas consecutivas |
| `cut -d: -f1 /etc/passwd` | Extrae columnas |
| `paste a b` / `join a b` | Une por columnas o por clave |
| `tr 'a-z' 'A-Z'` | Sustituye caracteres |
| `tr -d '\r'` | Elimina caracteres |
| `sed 's/viejo/nuevo/g' archivo` | Sustituye texto |
| `sed -i.bak 's/a/b/g' archivo` | Modifica el archivo con copia |
| `sed -n '5,10p' archivo` | Muestra un rango |
| `sed '/patrón/d' archivo` | Elimina líneas |
| `awk '{print $1}' archivo` | Muestra una columna |
| `awk -F: '$3 >= 1000 {print $1}' /etc/passwd` | Filtra por condición |
| `awk '{s += $1} END {print s}' archivo` | Suma una columna |
| `xargs` | Convierte la entrada en argumentos |
| `tee archivo` | Muestra y guarda a la vez |
| `column -t` | Alinea en columnas |
| `rev` / `fold -w 80` | Invierte o ajusta líneas |
| `iconv -f ISO-8859-1 -t UTF-8 archivo` | Cambia la codificación |
| `jq '.clave' archivo.json` | Procesa JSON |

## Redirecciones y tuberías

| Símbolo | Qué hace |
|---|---|
| `\|` | Pasa la salida al siguiente comando |
| `>` / `>>` | Sobrescribe o añade a un archivo |
| `<` | Lee de un archivo |
| `2>` | Redirige los errores |
| `&>` | Redirige salida y errores |
| `2>&1` | Une los errores a la salida |
| `/dev/null` | Descarta |
| `;` | Ejecuta en secuencia |
| `&&` / `\|\|` | Si el anterior va bien o si falla |
| `$(comando)` | Usa la salida de un comando |
| `<(comando)` | La trata como un archivo |

```bash
# Las 10 IP con más peticiones
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head
```

## Compresión

| Comando | Qué hace |
|---|---|
| `tar -czf copia.tar.gz carpeta/` | Comprime |
| `tar -xzf copia.tar.gz -C destino/` | Extrae |
| `tar -tzf copia.tar.gz` | Lista el contenido |
| `tar -cJf copia.tar.xz carpeta/` | Con mayor compresión |
| `zip -r copia.zip carpeta/` / `unzip copia.zip` | Formato ZIP |
| `gzip archivo` / `gunzip archivo.gz` | Formato GZIP |
| `xz archivo` / `unxz archivo.xz` | Formato XZ |
| `zstd archivo` / `unzstd archivo.zst` | Formato Zstandard |
| `zcat archivo.gz` / `zgrep texto archivo.gz` | Lee o busca sin extraer |

## Permisos y propietarios

```text
-rwxr-xr--
 └┬┘└┬┘└┬┘
  │  │  └── otros:       r-- = 4
  │  └───── grupo:       r-x = 5
  └──────── propietario: rwx = 7
```

Lectura vale 4, escritura 2 y ejecución 1. Se suman.

| Comando | Qué hace |
|---|---|
| `chmod 754 archivo` | Permisos numéricos |
| `chmod u+x,g-w archivo` | Permisos simbólicos |
| `chmod -R 755 carpeta` | De forma recursiva |
| `chown usuario:grupo archivo` | Cambia el propietario |
| `chgrp grupo archivo` | Cambia el grupo |
| `umask 027` | Permisos por defecto |
| `getfacl archivo` | Muestra las ACL |
| `setfacl -m u:ana:rw archivo` | Añade un permiso por usuario |
| `lsattr archivo` / `chattr +i archivo` | Atributos; `+i` lo hace inmutable |

| Permiso | Uso habitual |
|---|---|
| `600` | Claves privadas y `.env` |
| `644` | Archivos |
| `700` | Carpeta `~/.ssh` |
| `755` | Carpetas y ejecutables |

| Bit especial | Valor | Efecto |
|---|---|---|
| SUID | `4000` | Se ejecuta con los permisos del propietario |
| SGID | `2000` | Con los del grupo; en carpetas, lo hereda |
| Sticky | `1000` | Solo el propietario puede borrar, como en `/tmp` |

## Usuarios y grupos

| Comando | Qué hace |
|---|---|
| `whoami` / `id` | Usuario actual y sus grupos |
| `who` / `w` | Usuarios conectados |
| `last` / `lastb` | Inicios de sesión correctos y fallidos |
| `sudo comando` | Ejecuta como administrador |
| `sudo -i` / `su - usuario` | Abre sesión de root o de otro usuario |
| `sudo -l` | Permisos de sudo disponibles |
| `visudo` | Edita la configuración de sudo |
| `adduser ana` | Crea un usuario de forma guiada |
| `useradd -m -s /bin/bash ana` | Lo crea con opciones |
| `usermod -aG sudo ana` | Lo añade a un grupo |
| `usermod -L ana` / `usermod -U ana` | Bloquea o desbloquea |
| `deluser ana` / `userdel -r ana` | Lo elimina; `-r` borra su carpeta |
| `passwd ana` | Cambia la contraseña |
| `chage -l ana` | Caducidad de la contraseña |
| `groupadd grupo` / `groupdel grupo` | Crea o elimina un grupo |
| `gpasswd -d ana grupo` | Lo quita de un grupo |
| `groups ana` | Muestra sus grupos |
| `getent passwd` | Lista los usuarios |

Los datos están en `/etc/passwd`, `/etc/shadow` y `/etc/group`.

## Procesos

| Comando | Qué hace |
|---|---|
| `ps aux` / `ps -ef` | Lista los procesos |
| `pstree -p` | Árbol de procesos |
| `top` / `htop` | Monitor en tiempo real |
| `pgrep -a nginx` / `pidof nginx` | Busca por nombre |
| `kill PID` | Solicita que termine (SIGTERM) |
| `kill -9 PID` | Lo fuerza (SIGKILL) |
| `kill -l` | Lista las señales |
| `pkill nombre` / `killall nombre` | Termina por nombre |
| `comando &` | Ejecuta en segundo plano |
| `jobs` / `fg %1` / `bg %1` | Gestiona las tareas |
| `nohup comando &` | Continúa al cerrar la sesión |
| `disown %1` | Desvincula una tarea |
| `nice -n 10 comando` / `renice 5 -p PID` | Prioridad |
| `timeout 10s comando` | Limita la duración |
| `watch -n 2 comando` | Lo repite cada dos segundos |
| `time comando` | Mide el tiempo |
| `lsof -p PID` / `lsof -i :80` | Archivos y puertos abiertos |
| `fuser -v 80/tcp` | Proceso que usa un puerto |

## Servicios y registros

| Comando | Qué hace |
|---|---|
| `systemctl status nginx` | Estado |
| `systemctl start nginx` / `stop` / `restart` | Arranca, para o reinicia |
| `systemctl reload nginx` | Recarga la configuración |
| `systemctl enable --now nginx` | Activa al inicio y arranca |
| `systemctl disable nginx` | Lo quita del inicio |
| `systemctl mask nginx` / `unmask` | Impide que arranque, o lo permite |
| `systemctl is-active nginx` | Comprueba si está activo |
| `systemctl list-units --type=service` | Lista los servicios |
| `systemctl --failed` | Servicios con fallos |
| `systemctl cat nginx` / `edit nginx` | Muestra o modifica la unidad |
| `systemctl daemon-reload` | Recarga las unidades |
| `systemd-analyze blame` | Tiempos de arranque |
| `journalctl -u nginx -f` | Registros en directo |
| `journalctl --since "1 hour ago"` | Por fecha |
| `journalctl -p err -b` | Errores del arranque actual |
| `journalctl --vacuum-time=7d` | Elimina los antiguos |
| `dmesg -T` | Mensajes del kernel |
| `logger "mensaje"` | Escribe en el registro |

Unidad propia en `/etc/systemd/system/miapp.service`:

```ini
[Unit]
Description=Mi aplicación
After=network.target

[Service]
User=app
WorkingDirectory=/opt/miapp
ExecStart=/usr/bin/java -jar app.jar
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

## Paquetes

| Acción | Debian y Ubuntu | Fedora y RHEL | Arch |
|---|---|---|---|
| Actualizar índice | `apt update` | `dnf check-update` | `pacman -Sy` |
| Actualizar todo | `apt upgrade` | `dnf upgrade` | `pacman -Syu` |
| Instalar | `apt install pkg` | `dnf install pkg` | `pacman -S pkg` |
| Eliminar | `apt remove pkg` | `dnf remove pkg` | `pacman -R pkg` |
| Buscar | `apt search pkg` | `dnf search pkg` | `pacman -Ss pkg` |
| Información | `apt show pkg` | `dnf info pkg` | `pacman -Si pkg` |
| Instalados | `apt list --installed` | `dnf list installed` | `pacman -Q` |
| Paquete local | `apt install ./pkg.deb` | `dnf install ./pkg.rpm` | `pacman -U pkg` |

| Otros comandos | Qué hace |
|---|---|
| `apt purge pkg` | Elimina también la configuración |
| `apt autoremove` / `apt clean` | Limpia dependencias o la caché |
| `apt-mark hold pkg` | Bloquea la versión |
| `dpkg -L pkg` / `dpkg -S archivo` | Archivos de un paquete, o a cuál pertenece |
| `snap install pkg` / `flatpak install pkg` | Formatos universales |

## Red

| Comando | Qué hace |
|---|---|
| `ip a` | Interfaces y direcciones |
| `ip r` | Rutas |
| `ip neigh` | Tabla ARP |
| `ip link set eth0 up` / `down` | Activa o desactiva una interfaz |
| `ip addr add 192.168.1.10/24 dev eth0` | Asigna una dirección temporal |
| `hostname -I` | Direcciones del equipo |
| `hostnamectl set-hostname nombre` | Cambia el nombre |
| `nmcli device status` | Estado en NetworkManager |
| `nmcli device wifi list` | Redes wifi |
| `netplan apply` | Aplica la configuración en Ubuntu |
| `ping -c 4 host` | Comprueba la conexión |
| `traceroute host` / `mtr host` | Ruta hasta el destino |
| `ss -tulpn` | Puertos a la escucha |
| `ss -tanp` | Conexiones TCP |
| `dig host` / `dig +short host` | Consulta DNS |
| `nslookup host` / `host host` | Otras consultas DNS |
| `resolvectl status` | Configuración DNS |
| `whois dominio` | Datos de registro |
| `curl -I url` | Cabeceras |
| `curl -o archivo url` / `wget url` | Descarga |
| `curl -X POST -H "Content-Type: application/json" -d '{"a":1}' url` | Petición POST |
| `nc -zv host 443` | Comprueba un puerto |
| `tcpdump -i eth0 port 80` | Captura tráfico |
| `nmap -sV host` | Analiza puertos, solo en equipos autorizados |
| `ethtool eth0` | Datos de la tarjeta |
| `iperf3 -c host` | Mide el ancho de banda |

## SSH y transferencias

| Comando | Qué hace |
|---|---|
| `ssh usuario@servidor` | Se conecta |
| `ssh -i clave -p 2222 usuario@servidor` | Con clave y puerto |
| `ssh-keygen -t ed25519` | Genera un par de claves |
| `ssh-copy-id usuario@servidor` | Instala la clave pública |
| `ssh-agent` / `ssh-add clave` | Gestiona las claves en memoria |
| `ssh -L 8080:localhost:80 usuario@servidor` | Túnel local |
| `ssh -R 9000:localhost:3000 usuario@servidor` | Túnel remoto |
| `ssh -D 1080 usuario@servidor` | Proxy SOCKS |
| `ssh -J salto usuario@destino` | A través de otro servidor |
| `scp archivo usuario@servidor:/ruta/` | Copia un archivo |
| `sftp usuario@servidor` | Sesión de transferencia |
| `rsync -avz origen/ usuario@servidor:/ruta/` | Sincroniza |
| `rsync -avn --delete origen/ destino/` | Simula una sincronización exacta |

Alias en `~/.ssh/config`, para conectarse con `ssh web`:

```text
Host web
    HostName 192.168.1.10
    User ana
    IdentityFile ~/.ssh/id_ed25519
```

## Firewall

| Comando | Qué hace |
|---|---|
| `ufw allow OpenSSH` | Permite SSH, antes de activarlo |
| `ufw enable` / `ufw disable` | Activa o desactiva |
| `ufw allow 443/tcp` | Permite un puerto |
| `ufw allow from 192.168.1.0/24 to any port 22` | Restringe por origen |
| `ufw default deny incoming` | Política por defecto |
| `ufw status numbered` / `ufw delete 2` | Lista y elimina reglas |
| `iptables -L -n -v` | Reglas de iptables |
| `nft list ruleset` | Reglas de nftables |
| `firewall-cmd --add-service=https --permanent` | En Fedora y RHEL |
| `firewall-cmd --reload` | Aplica los cambios |

## Discos y sistemas de archivos

| Comando | Qué hace |
|---|---|
| `df -h` / `df -i` | Espacio e inodos |
| `du -sh *` | Tamaño de cada elemento |
| `ncdu` | Explorador de tamaños |
| `lsblk -f` | Discos y particiones |
| `blkid` | Identificadores UUID |
| `fdisk -l` / `parted -l` | Tablas de particiones |
| `mount /dev/sdb1 /mnt` / `umount /mnt` | Monta o desmonta |
| `mount -a` | Monta lo definido en `/etc/fstab` |
| `findmnt` | Puntos de montaje |
| `mkfs.ext4 /dev/sdb1` | Formatea (borra los datos) |
| `fsck /dev/sdb1` | Comprueba, con la partición desmontada |
| `resize2fs /dev/sdb1` | Ajusta el tamaño en ext4 |
| `dd if=imagen.iso of=/dev/sdb bs=4M status=progress` | Copia en bruto (borra el destino) |
| `sync` | Escribe los datos pendientes |
| `swapon --show` / `mkswap archivo` | Memoria de intercambio |
| `pvs` / `vgs` / `lvs` | Estado de LVM |
| `lvextend -r -L +5G /dev/vg/lv` | Amplía un volumen LVM |
| `mdadm --detail /dev/md0` | Estado de un RAID |
| `smartctl -a /dev/sda` | Salud del disco |

## Hardware y sistema

| Comando | Qué hace |
|---|---|
| `uname -a` | Kernel y arquitectura |
| `cat /etc/os-release` | Distribución |
| `hostnamectl` | Resumen del equipo |
| `uptime` | Tiempo encendido y carga |
| `free -h` | Memoria |
| `vmstat 1` | Memoria, procesos y CPU |
| `iostat -x 1` | Actividad de los discos |
| `sar` | Histórico de rendimiento |
| `lscpu` / `nproc` | Procesador y núcleos |
| `lsusb` / `lspci` | Dispositivos USB y PCI |
| `lshw -short` / `dmidecode` | Inventario de hardware |
| `sensors` | Temperaturas |
| `lsmod` / `modprobe modulo` | Módulos del kernel |
| `sysctl -a` / `sysctl -w clave=valor` | Parámetros del kernel |
| `ulimit -a` | Límites de la sesión |

## Fecha y hora

| Comando | Qué hace |
|---|---|
| `date "+%Y-%m-%d %H:%M"` | Fecha con formato |
| `timedatectl` | Estado del reloj |
| `timedatectl set-timezone Europe/Madrid` | Cambia la zona |
| `timedatectl set-ntp true` | Sincroniza la hora |
| `cal` | Calendario |

## Tareas programadas

| Comando | Qué hace |
|---|---|
| `crontab -e` / `crontab -l` | Edita o lista |
| `crontab -r` | Elimina todas las tareas |
| `at 22:00` / `atq` / `atrm 1` | Ejecución única, lista y cancelación |
| `systemctl list-timers` | Temporizadores de systemd |

```text
┌ minuto  ┌ hora  ┌ día del mes  ┌ mes  ┌ día de la semana (0 = domingo)
0         3       *              *      *    /opt/backup.sh
*/5       *       *              *      *    /opt/check.sh
0         9       *              *      1-5  /opt/informe.sh
```

Se usan rutas absolutas, porque cron arranca con un `PATH` mínimo.

## Variables de entorno

| Comando | Qué hace |
|---|---|
| `env` / `printenv` | Lista las variables |
| `echo "$PATH"` | Muestra una |
| `export CLAVE=valor` | La define para la sesión |
| `unset CLAVE` | La elimina |
| `CLAVE=valor comando` | Solo para ese comando |
| `source ~/.bashrc` | Recarga la configuración |

Para que sean permanentes se definen en `~/.bashrc`, `~/.profile` o `/etc/environment`.

## Seguridad y cifrado

| Comando | Qué hace |
|---|---|
| `sha256sum archivo` | Calcula el hash |
| `sha256sum -c hashes.txt` | Verifica |
| `gpg -c archivo` / `gpg archivo.gpg` | Cifra con contraseña o descifra |
| `openssl rand -hex 32` | Genera un valor aleatorio |
| `openssl x509 -in cert.pem -text -noout` | Muestra un certificado |
| `openssl s_client -connect host:443` | Prueba una conexión TLS |
| `base64 archivo` / `base64 -d archivo` | Codifica o decodifica |
| `fail2ban-client status sshd` | Direcciones bloqueadas |
| `aa-status` / `getenforce` | Estado de AppArmor o SELinux |
| `ausearch -m avc` | Consulta la auditoría |
| `find / -perm -4000 -type f 2>/dev/null` | Localiza archivos con SUID |
| `lynis audit system` | Auditoría del sistema |

## Diagnóstico

| Comando | Qué hace |
|---|---|
| `strace -p PID` | Llamadas al sistema |
| `ltrace comando` | Llamadas a librerías |
| `ldd programa` | Librerías que necesita |
| `gdb programa` | Depurador |
| `perf top` | Uso de CPU por función |

## Terminal

| Atajo | Acción |
|---|---|
| `Tab` | Autocompleta |
| `Ctrl + C` / `Ctrl + Z` | Interrumpe o suspende |
| `Ctrl + D` | Fin de entrada o cierre |
| `Ctrl + R` | Busca en el historial |
| `Ctrl + A` / `Ctrl + E` | Inicio o fin de línea |
| `Ctrl + U` / `Ctrl + K` | Borra hasta el inicio o el final |
| `Ctrl + W` | Borra una palabra |
| `Ctrl + L` | Limpia la pantalla |

| `tmux` | Acción |
|---|---|
| `tmux new -s nombre` | Nueva sesión |
| `tmux ls` / `tmux attach -t nombre` | Lista o recupera |
| `Ctrl + B`, `D` | Se desconecta sin cerrarla |
| `Ctrl + B`, `%` / `"` | Divide en vertical u horizontal |

## Scripts de Bash

```bash
#!/usr/bin/env bash
set -euo pipefail                    # se detiene ante errores

nombre="${1:-mundo}"                 # primer argumento, con valor por defecto
readonly MAXIMO=3
fecha="$(date +%F)"

# Condicionales
if [[ -f /etc/passwd && "$nombre" != "" ]]; then
    echo "Existe"
elif [[ $# -gt 1 ]]; then
    echo "Varios argumentos"
else
    echo "Otro caso"
fi

case "$nombre" in
    ana|luis) echo "Conocido" ;;
    *)        echo "Desconocido" ;;
esac

# Bucles
for i in {1..3}; do echo "$i"; done
for ((i = 0; i < MAXIMO; i++)); do echo "$i"; done
while read -r linea; do echo "$linea"; done < /etc/hostname
contador=0
until [[ $contador -ge 3 ]]; do contador=$((contador + 1)); done

# Arrays
frutas=("pera" "uva")
frutas+=("kiwi")
echo "${frutas[0]} ${#frutas[@]}"
for f in "${frutas[@]}"; do echo "$f"; done
declare -A edades=([ana]=20 [luis]=30)
echo "${edades[ana]}"

# Funciones
saludar() {
    local quien="$1"
    echo "Hola, $quien"
}
saludar "$nombre"

trap 'echo "Fin: $fecha"' EXIT       # se ejecuta al terminar
```

| Variable | Contenido |
|---|---|
| `$0` | Nombre del script |
| `$1`, `$2` | Argumentos |
| `$#` / `"$@"` | Número y lista de argumentos |
| `$?` | Código del último comando; 0 es correcto |
| `$$` / `$!` | PID del script o del último en segundo plano |

| Comprobación | Verdadero si |
|---|---|
| `-f` / `-d` / `-e` | Es archivo, carpeta o existe |
| `-r` / `-w` / `-x` | Se puede leer, escribir o ejecutar |
| `-s` | No está vacío |
| `-z` / `-n` | El texto está vacío o no |
| `==` / `!=` / `=~` | Compara textos o expresión regular |
| `-eq` `-ne` `-gt` `-ge` `-lt` `-le` | Compara números |
