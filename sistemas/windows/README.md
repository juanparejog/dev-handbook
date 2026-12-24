<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/windows.svg" alt="Windows" width="100%"></h1>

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
| Sistemas | [Linux](../linux/README.md) · **Windows** |

</details>

Relacionado: [Linux](../linux/README.md)
<!-- cabecera:fin -->

Referencia de comandos de PowerShell y del símbolo del sistema (CMD). Los marcados con `[Admin]` necesitan abrir la terminal como administrador.

## Índice

- [PowerShell: conceptos](#powershell-conceptos)
- [Ayuda y sesión](#ayuda-y-sesión)
- [Archivos y carpetas](#archivos-y-carpetas)
- [Contenido y texto](#contenido-y-texto)
- [Filtrar, ordenar y exportar](#filtrar-ordenar-y-exportar)
- [Procesos](#procesos)
- [Servicios](#servicios)
- [Red](#red)
- [Acceso remoto](#acceso-remoto)
- [Firewall](#firewall)
- [Usuarios y grupos](#usuarios-y-grupos)
- [Permisos](#permisos)
- [Discos y volúmenes](#discos-y-volúmenes)
- [Sistema y hardware](#sistema-y-hardware)
- [Registro de eventos](#registro-de-eventos)
- [Registro de Windows](#registro-de-windows)
- [Tareas programadas](#tareas-programadas)
- [Programas y actualizaciones](#programas-y-actualizaciones)
- [Variables de entorno](#variables-de-entorno)
- [Seguridad](#seguridad)
- [Reparación y arranque](#reparación-y-arranque)
- [Active Directory](#active-directory)
- [Símbolo del sistema](#símbolo-del-sistema)
- [Herramientas gráficas](#herramientas-gráficas)
- [WSL](#wsl)
- [Scripts de PowerShell](#scripts-de-powershell)

## PowerShell: conceptos

Los comandos (*cmdlets*) siguen el patrón `Verbo-Sustantivo` y devuelven objetos, no texto. No distinguen mayúsculas.

| Linux | PowerShell | Alias | CMD |
|---|---|---|---|
| `ls` | `Get-ChildItem` | `ls`, `dir`, `gci` | `dir` |
| `cd` | `Set-Location` | `cd` | `cd` |
| `pwd` | `Get-Location` | `pwd` | `cd` |
| `cat` | `Get-Content` | `cat`, `gc` | `type` |
| `cp` | `Copy-Item` | `cp` | `copy`, `robocopy` |
| `mv` | `Move-Item` | `mv` | `move` |
| `rm` | `Remove-Item` | `rm` | `del`, `rmdir` |
| `grep` | `Select-String` | `sls` | `findstr` |
| `ps` | `Get-Process` | `ps` | `tasklist` |
| `kill` | `Stop-Process` | `kill` | `taskkill` |
| `man` | `Get-Help` | `man` | `help` |
| `clear` | `Clear-Host` | `cls` | `cls` |

## Ayuda y sesión

| Comando | Qué hace |
|---|---|
| `Get-Help comando -Examples` | Ayuda con ejemplos |
| `Update-Help` | Descarga la ayuda `[Admin]` |
| `Get-Command *red*` | Busca comandos |
| `Get-Command -Module nombre` | Comandos de un módulo |
| `Get-Member` | Propiedades y métodos de un objeto |
| `Get-Alias` / `Set-Alias ll Get-ChildItem` | Lista o crea alias |
| `Get-History` / `Invoke-History 5` | Historial |
| `$PSVersionTable` | Versión de PowerShell |
| `Get-Module -ListAvailable` | Módulos instalados |
| `Install-Module nombre -Scope CurrentUser` | Instala un módulo |
| `Start-Transcript` / `Stop-Transcript` | Graba la sesión |
| `notepad $PROFILE` | Edita el perfil de inicio |
| `Start-Process pwsh -Verb RunAs` | Abre como administrador PowerShell 7 |

## Archivos y carpetas

| Comando | Qué hace |
|---|---|
| `Get-ChildItem -Force` | Lista con ocultos |
| `Get-ChildItem -Recurse -Filter *.log` | Busca archivos |
| `New-Item -ItemType Directory datos` | Crea una carpeta |
| `New-Item -ItemType File nota.txt` | Crea un archivo |
| `New-Item -ItemType SymbolicLink -Path enlace -Target destino` | Enlace simbólico `[Admin]` |
| `Copy-Item origen destino -Recurse` | Copia |
| `Move-Item origen destino` | Mueve |
| `Rename-Item viejo nuevo` | Renombra |
| `Remove-Item carpeta -Recurse` | Elimina, sin papelera |
| `Remove-Item carpeta -Recurse -WhatIf` | Simula el borrado |
| `Test-Path ruta` | Comprueba si existe |
| `Resolve-Path ruta` | Ruta completa |
| `Join-Path carpeta archivo` / `Split-Path ruta` | Une o separa rutas |
| `Get-Item archivo \| Select-Object *` | Metadatos |
| `Invoke-Item archivo` | Lo abre con su programa |
| `Compress-Archive datos datos.zip` | Comprime |
| `Expand-Archive datos.zip salida` | Extrae |
| `Get-FileHash archivo -Algorithm SHA256` | Calcula el hash |

Tamaño de una carpeta:

```powershell
(Get-ChildItem .\datos -Recurse -File | Measure-Object Length -Sum).Sum / 1MB
```

## Contenido y texto

| Comando | Qué hace |
|---|---|
| `Get-Content archivo` | Muestra el contenido |
| `Get-Content archivo -TotalCount 10` | Primeras líneas |
| `Get-Content archivo -Tail 20 -Wait` | Últimas líneas y sigue los cambios |
| `Set-Content archivo "texto"` | Sobrescribe |
| `Add-Content archivo "texto"` | Añade |
| `Clear-Content archivo` | Vacía |
| `Out-File archivo` | Guarda la salida |
| `Tee-Object archivo` | Muestra y guarda |
| `Select-String "error" *.log` | Busca texto |
| `Compare-Object (gc a.txt) (gc b.txt)` | Compara archivos |
| `Get-Clipboard` / `Set-Clipboard "texto"` | Portapapeles |

```powershell
(Get-Content .\app.conf) -replace 'viejo', 'nuevo' | Set-Content .\app.conf
```

## Filtrar, ordenar y exportar

| Comando | Qué hace |
|---|---|
| `Where-Object { $_.CPU -gt 10 }` | Filtra |
| `Select-Object -First 5 Name, Id` | Elige filas y propiedades |
| `Sort-Object CPU -Descending` | Ordena |
| `Group-Object Status` | Agrupa |
| `Measure-Object CPU -Sum -Average` | Calcula |
| `ForEach-Object { $_.Name }` | Ejecuta por elemento |
| `Format-Table -AutoSize` / `Format-List` | Presentación |
| `Out-GridView` | Tabla en ventana |
| `Export-Csv a.csv -NoTypeInformation` / `Import-Csv a.csv` | CSV |
| `ConvertTo-Json` / `ConvertFrom-Json` | JSON |
| `ConvertTo-Html` | HTML |

```powershell
Get-Process |
    Where-Object { $_.WorkingSet -gt 200MB } |
    Sort-Object WorkingSet -Descending |
    Select-Object -First 5 Name, Id, WorkingSet
```

## Procesos

| Comando | Qué hace |
|---|---|
| `Get-Process` | Lista los procesos |
| `Get-Process -Name chrome` | Por nombre |
| `Start-Process notepad` | Inicia un programa |
| `Start-Process app.exe -Verb RunAs` | Como administrador |
| `Stop-Process -Id 1234` | Lo termina |
| `Stop-Process -Name notepad -Force` | Lo fuerza por nombre |
| `Wait-Process -Name notepad` | Espera a que termine |
| `Start-Job { comando }` | Tarea en segundo plano |
| `Get-Job` / `Receive-Job 1` / `Remove-Job 1` | Gestiona las tareas |
| `Measure-Command { comando }` | Mide el tiempo |
| `Get-CimInstance Win32_Process \| Select-Object Name, CommandLine` | Línea de comandos completa |

## Servicios

| Comando | Qué hace |
|---|---|
| `Get-Service` | Lista los servicios |
| `Get-Service \| Where-Object Status -eq Running` | Los activos |
| `Start-Service nombre` | Lo inicia `[Admin]` |
| `Stop-Service nombre` | Lo para `[Admin]` |
| `Restart-Service nombre` | Lo reinicia `[Admin]` |
| `Set-Service nombre -StartupType Automatic` | Tipo de inicio `[Admin]` |
| `New-Service -Name app -BinaryPathName "C:\app\app.exe"` | Crea uno `[Admin]` |
| `sc.exe query nombre` / `sc.exe delete nombre` | Consulta o elimina, el segundo `[Admin]` |

## Red

| Comando | Qué hace |
|---|---|
| `Get-NetIPConfiguration` | Resumen de la red |
| `Get-NetIPAddress` | Direcciones IP |
| `Get-NetAdapter` | Adaptadores |
| `Enable-NetAdapter Ethernet` / `Disable-NetAdapter` | Activa o desactiva `[Admin]` |
| `New-NetIPAddress -InterfaceAlias Ethernet -IPAddress 192.168.1.10 -PrefixLength 24` | IP fija `[Admin]` |
| `Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 1.1.1.1` | Cambia el DNS `[Admin]` |
| `Clear-DnsClientCache` | Vacía la caché DNS |
| `Resolve-DnsName host` | Consulta DNS |
| `Test-Connection host` | Ping |
| `Test-NetConnection host -Port 443` | Comprueba un puerto |
| `Test-NetConnection host -TraceRoute` | Ruta hasta el destino |
| `Get-NetTCPConnection -State Listen` | Puertos a la escucha |
| `Get-NetRoute` / `Get-NetNeighbor` | Rutas y tabla ARP |
| `Get-NetConnectionProfile` | Perfil público o privado |
| `Invoke-WebRequest url -OutFile archivo` | Descarga |
| `Invoke-RestMethod url` | Consulta una API |
| `Get-SmbShare` | Carpetas compartidas |
| `New-SmbShare -Name datos -Path C:\datos -ReadAccess ana` | Comparte una carpeta `[Admin]` |
| `New-PSDrive -Name Z -PSProvider FileSystem -Root \\srv\datos -Persist` | Conecta una unidad |

Proceso que usa un puerto:

```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 8080 -State Listen).OwningProcess
```

## Acceso remoto

| Comando | Qué hace |
|---|---|
| `Enable-PSRemoting` | Activa el acceso remoto `[Admin]` |
| `Enter-PSSession equipo` / `Exit-PSSession` | Sesión interactiva |
| `Invoke-Command -ComputerName equipo -ScriptBlock { hostname }` | Ejecuta en otro equipo |
| `New-PSSession equipo` | Sesión reutilizable |
| `Copy-Item archivo -Destination C:\ -ToSession $s` | Copia por esa sesión |
| `mstsc /v:equipo` | Escritorio remoto |
| `ssh usuario@equipo` / `scp archivo usuario@equipo:/ruta` | Cliente OpenSSH |

## Firewall

| Comando | Qué hace |
|---|---|
| `Get-NetFirewallProfile` | Estado por perfil |
| `Get-NetFirewallRule -Enabled True` | Reglas activas |
| `Enable-NetFirewallRule -DisplayName "API"` | Activa una regla `[Admin]` |
| `Disable-NetFirewallRule -DisplayName "API"` | La desactiva `[Admin]` |
| `Remove-NetFirewallRule -DisplayName "API"` | La elimina `[Admin]` |

```powershell
# [Admin] Abre un puerto solo en redes privadas
New-NetFirewallRule -DisplayName "API" -Direction Inbound `
    -Protocol TCP -LocalPort 8080 -Action Allow -Profile Private
```

## Usuarios y grupos

| Comando | Qué hace |
|---|---|
| `whoami /all` | Usuario, grupos y privilegios |
| `Get-LocalUser` / `Get-LocalGroup` | Usuarios y grupos locales |
| `Get-LocalGroupMember Administradores` | Miembros de un grupo |
| `Set-LocalUser ana -Description "Texto"` | Modifica `[Admin]` |
| `Disable-LocalUser ana` / `Enable-LocalUser ana` | Desactiva o activa `[Admin]` |
| `Remove-LocalUser ana` | Lo elimina `[Admin]` |
| `New-LocalGroup equipo` | Crea un grupo `[Admin]` |
| `Add-LocalGroupMember equipo -Member ana` | Añade un miembro `[Admin]` |
| `Remove-LocalGroupMember equipo -Member ana` | Lo quita `[Admin]` |
| `query user` | Sesiones abiertas |

```powershell
# [Admin]
$clave = Read-Host "Contraseña" -AsSecureString
New-LocalUser -Name "ana" -Password $clave
```

En un sistema en inglés, el grupo se llama `Administrators`.

## Permisos

| Comando | Qué hace |
|---|---|
| `Get-Acl ruta \| Format-List` | Muestra los permisos |
| `icacls ruta` | Los muestra en formato breve |
| `icacls ruta /grant "ana:(OI)(CI)M"` | Permite modificar, con herencia |
| `icacls ruta /remove ana` | Quita los permisos |
| `icacls ruta /inheritance:d` | Desactiva la herencia y conserva los actuales |
| `icacls ruta /reset /T` | Restablece los heredados |
| `takeown /F ruta /R` | Toma la propiedad `[Admin]` |
| `attrib +h archivo` / `attrib -r archivo` | Oculta o quita solo lectura |

Niveles de `icacls`: `F` (control total), `M` (modificar), `RX` (leer y ejecutar), `R` (leer) y `W` (escribir).

## Discos y volúmenes

| Comando | Qué hace |
|---|---|
| `Get-PSDrive -PSProvider FileSystem` | Unidades y espacio |
| `Get-Disk` / `Get-Partition` / `Get-Volume` | Discos, particiones y volúmenes |
| `Get-PhysicalDisk` | Estado físico |
| `Initialize-Disk 1` | Inicializa un disco nuevo `[Admin]` |
| `New-Partition -DiskNumber 1 -UseMaximumSize -AssignDriveLetter` | Crea una partición `[Admin]` |
| `Format-Volume -DriveLetter E -FileSystem NTFS` | Formatea, borra los datos `[Admin]` |
| `Resize-Partition -DriveLetter E -Size 100GB` | Cambia el tamaño `[Admin]` |
| `Optimize-Volume -DriveLetter C` | Optimiza `[Admin]` |
| `Repair-Volume -DriveLetter C -Scan` | Comprueba errores `[Admin]` |
| `chkdsk C: /f` | Comprueba y repara `[Admin]` |
| `diskpart` | Gestor de discos interactivo `[Admin]` |
| `cleanmgr` | Liberador de espacio |

## Sistema y hardware

| Comando | Qué hace |
|---|---|
| `Get-ComputerInfo` / `systeminfo` | Información del equipo |
| `winver` | Versión de Windows |
| `hostname` | Nombre del equipo |
| `Rename-Computer -NewName nombre -Restart` | Lo cambia y reinicia `[Admin]` |
| `Restart-Computer` / `Stop-Computer` | Reinicia o apaga |
| `Get-Date` | Fecha y hora |
| `Set-TimeZone "Romance Standard Time"` | Zona horaria de España peninsular |
| `Get-CimInstance Win32_Processor` | Procesador |
| `Get-CimInstance Win32_PhysicalMemory` | Memoria |
| `Get-CimInstance Win32_BIOS` | BIOS y número de serie |
| `Get-PnpDevice -Status Error` | Dispositivos con errores |
| `pnputil /enum-drivers` | Controladores instalados |
| `Get-Counter '\Memory\Available MBytes'` | Contadores de rendimiento |
| `powercfg /batteryreport` | Informe de la batería |
| `powercfg /list` | Planes de energía |

Los nombres de los contadores cambian con el idioma del sistema.

## Registro de eventos

| Comando | Qué hace |
|---|---|
| `Get-WinEvent -ListLog *` | Registros disponibles |
| `Get-WinEvent -LogName System -MaxEvents 20` | Últimos eventos |
| `Get-WinEvent -FilterHashtable @{LogName='System'; Level=2}` | Solo errores |
| `wevtutil epl System copia.evtx` | Exporta un registro `[Admin]` |

```powershell
# [Admin] Inicios de sesión fallidos de las últimas 24 horas
Get-WinEvent -FilterHashtable @{
    LogName = 'Security'; Id = 4625; StartTime = (Get-Date).AddDays(-1)
}
```

| Id | Evento |
|---|---|
| 4624 / 4625 | Inicio de sesión correcto / fallido |
| 4634 | Cierre de sesión |
| 4672 | Asignación de privilegios especiales |
| 4688 | Proceso creado |
| 4720 / 4726 | Usuario creado / eliminado |
| 4732 | Miembro añadido a un grupo local |
| 1102 | Registro de seguridad borrado |
| 7045 | Servicio instalado (registro System) |

## Registro de Windows

| Comando | Qué hace |
|---|---|
| `Get-ChildItem HKLM:\SOFTWARE` | Recorre las claves |
| `Get-ItemProperty HKCU:\Ruta` | Lee los valores |
| `New-Item HKCU:\Software\MiApp` | Crea una clave |
| `Set-ItemProperty HKCU:\Software\MiApp -Name Modo -Value 1` | Escribe un valor |
| `Remove-ItemProperty HKCU:\Software\MiApp -Name Modo` | Elimina un valor |
| `reg export HKCU\Software\MiApp copia.reg` | Copia de seguridad |

`HKLM` afecta a todo el equipo y requiere administrador para escribir. `HKCU` afecta al usuario actual.

## Tareas programadas

| Comando | Qué hace |
|---|---|
| `Get-ScheduledTask` | Lista las tareas |
| `Start-ScheduledTask nombre` | La ejecuta |
| `Disable-ScheduledTask nombre` | La desactiva |
| `Unregister-ScheduledTask nombre` | La elimina |
| `schtasks /query /fo LIST` | Lista desde CMD |

```powershell
# [Admin]
$accion = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-File C:\scripts\backup.ps1'
$disparador = New-ScheduledTaskTrigger -Daily -At 3am
Register-ScheduledTask -TaskName 'Backup' -Action $accion -Trigger $disparador
```

## Programas y actualizaciones

| Comando | Qué hace |
|---|---|
| `winget search nombre` | Busca |
| `winget install --id Git.Git -e` | Instala |
| `winget list` | Instalados |
| `winget upgrade --all` | Actualiza todo |
| `winget uninstall --id Git.Git` | Desinstala |
| `winget export -o apps.json` / `winget import -i apps.json` | Exporta o importa la lista |
| `Get-AppxPackage` | Aplicaciones de la Store |
| `Get-HotFix` | Actualizaciones instaladas |
| `Get-WindowsOptionalFeature -Online` | Características `[Admin]` |
| `Enable-WindowsOptionalFeature -Online -FeatureName nombre` | Activa una `[Admin]` |

## Variables de entorno

| Comando | Qué hace |
|---|---|
| `Get-ChildItem Env:` | Lista las variables |
| `$env:PATH -split ';'` | Muestra el PATH por líneas |
| `$env:CLAVE = "valor"` | Solo en esta sesión |
| `[Environment]::SetEnvironmentVariable("CLAVE", "valor", "User")` | Permanente |

Los cambios permanentes se ven al abrir una terminal nueva.

## Seguridad

| Comando | Qué hace |
|---|---|
| `Get-MpComputerStatus` | Estado de Microsoft Defender |
| `Start-MpScan -ScanType QuickScan` | Análisis rápido |
| `Update-MpSignature` | Actualiza las firmas |
| `Get-MpThreatDetection` | Amenazas detectadas |
| `Get-BitLockerVolume` | Estado del cifrado `[Admin]` |
| `Get-ExecutionPolicy -List` | Política de scripts |
| `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` | Permite scripts locales |
| `Unblock-File script.ps1` | Desbloquea un archivo descargado de confianza |
| `Get-AuthenticodeSignature archivo` | Comprueba la firma |
| `auditpol /get /category:*` | Política de auditoría `[Admin]` |
| `secedit /export /cfg politica.txt` | Exporta la política de seguridad `[Admin]` |
| `gpupdate /force` / `gpresult /r` | Aplica o muestra las directivas |
| `certutil -hashfile archivo SHA256` | Calcula un hash |
| `Get-ChildItem Cert:\CurrentUser\My` | Certificados |

## Reparación y arranque

| Comando | Qué hace |
|---|---|
| `DISM /Online /Cleanup-Image /ScanHealth` | Comprueba la imagen `[Admin]` |
| `DISM /Online /Cleanup-Image /RestoreHealth` | La repara `[Admin]` |
| `sfc /scannow` | Repara archivos del sistema `[Admin]` |
| `bcdedit` | Configuración de arranque `[Admin]` |
| `shutdown /r /o /t 0` | Reinicia en opciones avanzadas |
| `netsh winsock reset` | Restablece la red `[Admin]` |
| `Checkpoint-Computer -Description "Antes"` | Punto de restauración `[Admin]`, en Windows PowerShell 5.1 |

## Active Directory

Requiere el módulo `ActiveDirectory` (herramientas RSAT) y permisos en el dominio.

| Comando | Qué hace |
|---|---|
| `Get-ADUser ana -Properties *` | Datos de un usuario |
| `Get-ADUser -Filter 'Enabled -eq $false'` | Usuarios desactivados |
| `New-ADUser -Name "Ana" -SamAccountName ana` | Crea un usuario |
| `Unlock-ADAccount ana` | Lo desbloquea |
| `Set-ADAccountPassword ana -Reset` | Restablece la contraseña |
| `Get-ADGroupMember grupo` | Miembros de un grupo |
| `Add-ADGroupMember grupo -Members ana` | Añade un miembro |
| `Get-ADComputer -Filter *` | Equipos |
| `Get-ADDomain` / `Get-ADDomainController` | Datos del dominio |
| `Add-Computer -DomainName empresa.local` | Une el equipo al dominio `[Admin]` |

## Símbolo del sistema

### Archivos

| Comando | Qué hace |
|---|---|
| `dir /a /s` | Lista con ocultos y subcarpetas |
| `cd /d D:\ruta` | Cambia de carpeta y unidad |
| `md carpeta` / `rd /s carpeta` | Crea o elimina una carpeta |
| `copy a b` / `xcopy a b /e` | Copia |
| `robocopy origen destino /e` | Copia avanzada |
| `robocopy origen destino /mir` | Réplica exacta; borra lo sobrante en destino |
| `move a b` / `ren a b` | Mueve o renombra |
| `del archivo` | Elimina |
| `type archivo` / `more archivo` | Muestra el contenido |
| `find "texto" archivo` / `findstr /s /i "texto" *.txt` | Busca texto |
| `fc a b` | Compara |
| `tree /f` | Árbol de carpetas |
| `mklink enlace destino` | Enlace simbólico `[Admin]` |
| `where programa` | Localiza un programa |
| `assoc` / `ftype` | Asociaciones de archivos |

### Sistema y red

| Comando | Qué hace |
|---|---|
| `tasklist` / `taskkill /PID 1234 /F` | Lista o termina procesos |
| `net start` / `net stop nombre` | Servicios |
| `net user` / `net localgroup` | Usuarios y grupos |
| `net use Z: \\srv\datos` / `net share` | Unidades y recursos compartidos |
| `ipconfig /all` | Configuración de red |
| `ipconfig /release` / `/renew` / `/flushdns` | Libera, renueva o vacía el DNS |
| `ping host` / `tracert host` / `pathping host` | Diagnóstico |
| `nslookup host` | Consulta DNS |
| `netstat -ano` | Conexiones con su PID |
| `arp -a` / `route print` | Tabla ARP y rutas |
| `getmac` | Direcciones MAC |
| `netsh wlan show profiles` | Redes wifi guardadas |
| `set` / `setx CLAVE valor` | Variables temporales o permanentes |
| `shutdown /s /t 60` / `shutdown /a` | Programa el apagado o lo cancela |
| `ver` / `date /t` / `time /t` | Versión, fecha y hora |
| `cls` / `exit` | Limpia o cierra |

## Herramientas gráficas

Se abren desde Ejecutar (`Win + R`).

| Comando | Herramienta |
|---|---|
| `taskmgr` | Administrador de tareas |
| `services.msc` | Servicios |
| `devmgmt.msc` | Administrador de dispositivos |
| `diskmgmt.msc` | Administración de discos |
| `compmgmt.msc` | Administración de equipos |
| `eventvwr.msc` | Visor de eventos |
| `taskschd.msc` | Programador de tareas |
| `regedit` | Editor del registro |
| `msconfig` | Configuración del sistema |
| `resmon` / `perfmon` | Recursos y rendimiento |
| `gpedit.msc` | Directivas locales, no incluido en Home |
| `secpol.msc` | Directiva de seguridad, no incluido en Home |
| `lusrmgr.msc` | Usuarios y grupos, no incluido en Home |
| `wf.msc` | Firewall avanzado |
| `ncpa.cpl` | Conexiones de red |
| `appwiz.cpl` | Programas |
| `control` | Panel de control |
| `msinfo32` | Información del sistema |

## WSL

Permite ejecutar Linux dentro de Windows.

| Comando | Qué hace |
|---|---|
| `wsl --install` | Instala WSL y Ubuntu `[Admin]` |
| `wsl --list --online` | Distribuciones disponibles |
| `wsl --install -d Debian` | Instala otra |
| `wsl --list --verbose` | Instaladas y su versión |
| `wsl -d Debian` | Abre una concreta |
| `wsl --set-default Debian` | La define por defecto |
| `wsl --shutdown` | Las apaga todas |
| `wsl --update` | Actualiza WSL |
| `wsl --export Debian copia.tar` / `wsl --import nombre ruta copia.tar` | Copia y restauración |
| `wsl --unregister Debian` | La elimina con sus datos |

El disco de Windows está en `/mnt/c`. Los archivos de Linux se ven en `\\wsl$`. El rendimiento es mejor si los proyectos se guardan en el sistema de archivos de Linux.

## Scripts de PowerShell

```powershell
param(
    [Parameter(Mandatory)] [string]$Nombre,
    [int]$Veces = 1
)

$ErrorActionPreference = 'Stop'

# Tipos
[int]$edad = 20
[string]$texto = "Hola, $Nombre"
$lista = @('a', 'b', 'c')
$lista += 'd'
$mapa = @{ agua = 5; vino = 2 }
$mapa['agua']

# Condicionales
if ($edad -ge 18 -and $Nombre -ne '') { 'Mayor' }
elseif ($edad -ge 13) { 'Adolescente' }
else { 'Menor' }

switch ($edad) {
    18 { 'Dieciocho' }
    { $_ -gt 18 } { 'Más de dieciocho' }
    default { 'Otro' }
}

# Bucles
for ($i = 0; $i -lt $Veces; $i++) { $i }
foreach ($item in $lista) { $item }
$lista | ForEach-Object { $_.ToUpper() }
while ($Veces -gt 0) { $Veces-- }
do { $Veces++ } while ($Veces -lt 3)
do { $Veces-- } until ($Veces -le 0)

# Errores
try {
    Get-Item 'C:\no-existe'
}
catch {
    Write-Warning "Fallo: $($_.Exception.Message)"
}
finally {
    'Se ejecuta siempre'
}

# Funciones
function Get-Saludo {
    param([string]$Quien = 'mundo')
    return "Hola, $Quien"
}
Get-Saludo -Quien $Nombre
```

| Operadores | Uso |
|---|---|
| `-eq` `-ne` `-gt` `-ge` `-lt` `-le` | Comparación |
| `-like` / `-match` | Comodines o expresión regular |
| `-contains` / `-in` | Pertenencia a una lista |
| `-and` `-or` `-not` `-xor` | Lógicos |
| `-replace` `-split` `-join` | Texto |
| `-is` / `-as` | Comprueba o convierte el tipo |
| `+ - * / %` | Aritméticos |
| `= += -= *= /= ++ --` | Asignación |
