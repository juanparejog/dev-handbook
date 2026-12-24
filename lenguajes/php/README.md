<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/php.svg" alt="PHP" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../java/README.md) · [JavaScript](../javascript/README.md) · **PHP** |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [Laravel](../../frameworks/laravel/README.md)
<!-- cabecera:fin -->

Lenguaje de servidor de tipado dinámico, pensado para la web. Referencia: PHP 8.3.

## Índice

- [Ejecutar](#ejecutar)
- [Variables y tipos](#variables-y-tipos)
- [Operadores](#operadores)
- [Strings](#strings)
- [Condicionales](#condicionales)
- [Bucles](#bucles)
- [Excepciones](#excepciones)
- [Funciones](#funciones)
- [Arrays](#arrays)
- [Colecciones de la SPL](#colecciones-de-la-spl)
- [Programación orientada a objetos](#programación-orientada-a-objetos)
- [Espacios de nombres e inclusión](#espacios-de-nombres-e-inclusión)
- [Generadores](#generadores)
- [Fechas](#fechas)
- [Archivos](#archivos)
- [Formularios](#formularios)
- [Sesiones, cookies y contraseñas](#sesiones-cookies-y-contraseñas)
- [Base de datos con PDO](#base-de-datos-con-pdo)
- [Composer](#composer)

## Ejecutar

```bash
php script.php               # ejecuta un archivo
php -S localhost:8000        # servidor de desarrollo
php -l script.php            # comprueba la sintaxis
php -a                       # consola interactiva
php -m                       # extensiones instaladas
```

```php
<?php
declare(strict_types=1);     // no convierte tipos en las llamadas a funciones

echo "Hola";
print "Hola";
printf("%s tiene %d años", "Ana", 20);
```

En un archivo que solo contiene PHP se omite la etiqueta de cierre `?>`.

## Variables y tipos

Las variables empiezan por `$`, distinguen mayúsculas y no se declaran con tipo.

| Tipo | Ejemplo | Comprobación |
|---|---|---|
| `int` | `$n = 42;` | `is_int($n)` |
| `float` | `$f = 3.14;` | `is_float($f)` |
| `string` | `$s = "hola";` | `is_string($s)` |
| `bool` | `$b = true;` | `is_bool($b)` |
| `array` | `$a = [1, 2];` | `is_array($a)` |
| `object` | `$o = new DateTime();` | `is_object($o)` |
| `null` | `$x = null;` | `is_null($x)` |
| `callable` | `$fn = fn($x) => $x;` | `is_callable($fn)` |
| `iterable` | Arrays y objetos recorribles | `is_iterable($a)` |
| `resource` | `$r = fopen('f.txt', 'r');` | `is_resource($r)` |

En las declaraciones de funciones también existen `mixed`, `void`, `never`, `self`, `static`, los tipos anulables (`?int`), las uniones (`int|string`) y las intersecciones (`A&B`).

```php
const IVA = 0.21;                   // constante
define('MONEDA', 'EUR');            // constante, admite nombre dinámico

var_dump(42);                       // tipo y valor
gettype(42);                        // "integer"
get_debug_type(42);                 // "int"

(int) "42";                         // conversión
(string) 42;
(bool) "0";                         // false
intval("42abc");                    // 42

$x = 5;
isset($x);                          // existe y no es null
empty($x);                          // no existe o es falso
unset($x);                          // la elimina
```

Valores falsos: `false`, `0`, `0.0`, `""`, `"0"`, `[]` y `null`.

### Ámbito

```php
$global = 10;

function ejemplo(): int {
    global $global;                 // accede a la variable global
    static $veces = 0;              // conserva el valor entre llamadas
    $veces++;
    return $global + $veces;
}
```

### Superglobales

| Variable | Contenido |
|---|---|
| `$_GET` | Parámetros de la URL |
| `$_POST` | Datos del formulario |
| `$_FILES` | Archivos subidos |
| `$_COOKIE` | Cookies |
| `$_SESSION` | Datos de la sesión |
| `$_SERVER` | Servidor y petición |
| `$_ENV` | Variables de entorno |
| `$_REQUEST` | GET, POST y cookies, según configuración |

## Operadores

### Aritméticos

| Operador | Operación | Ejemplo | Resultado |
|---|---|---|---|
| `+` `-` `*` | Suma, resta y multiplicación | `5 * 2` | `10` |
| `/` | División | `5 / 2` | `2.5` |
| `%` | Resto | `5 % 2` | `1` |
| `**` | Potencia | `5 ** 2` | `25` |
| `intdiv()` | División entera | `intdiv(5, 2)` | `2` |
| `++` / `--` | Incremento y decremento | `$i++` | Usa y luego suma |

### Asignación

`=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=`, `.=` (concatena), `??=` (asigna si es `null`), `&=`, `|=`, `^=`, `<<=` y `>>=`. Con `=&` se asigna por referencia.

### Comparación

| Operador | Significado | Ejemplo | Resultado |
|---|---|---|---|
| `==` | Igual, convierte tipos | `1 == "1"` | `true` |
| `===` | Igual en valor y tipo | `1 === "1"` | `false` |
| `!=` o `<>` | Distinto, convierte tipos | `1 != "1"` | `false` |
| `!==` | Distinto en valor o tipo | `1 !== "1"` | `true` |
| `>` `<` `>=` `<=` | Mayor y menor | `5 >= 5` | `true` |
| `<=>` | Devuelve -1, 0 o 1 | `1 <=> 2` | `-1` |

### Lógicos

`&&` (y), `||` (o), `!` (no) y `xor` (solo uno de los dos). También existen `and` y `or`, con menor precedencia que `=`.

### De bits

`&`, `|`, `^`, `~`, `<<` y `>>`.

### Otros

```php
$edad = 20;
$tipo = $edad >= 18 ? 'adulto' : 'menor';       // ternario
$nombre = '' ?: 'Anónimo';                      // si el primero es falso
$ciudad = $_GET['ciudad'] ?? 'Badajoz';         // si no existe o es null
$usuario = null;
$calle = $usuario?->direccion?->calle;          // null sin lanzar error
$texto = 'Hola, ' . 'Ana';                      // concatenación
$fecha = new DateTime();
$es = $fecha instanceof DateTimeInterface;      // true
$valor = @file_get_contents('no-existe');       // @ silencia el aviso
$todos = [...[1, 2], ...[3]];                   // spread
```

## Strings

```php
$nombre = 'Ana';
echo "Hola, $nombre";               // comillas dobles: interpreta variables
echo "Hola, {$nombre}";
echo 'Hola, $nombre';               // comillas simples: texto literal

$html = <<<HTML
    <p>Hola, $nombre</p>
    HTML;                           // heredoc

$literal = <<<'TXT'
    Sin interpretar: $nombre
    TXT;                            // nowdoc
```

| Función | Resultado |
|---|---|
| `strlen('hola')` / `mb_strlen('año')` | `4` / `3` |
| `strtoupper($s)` / `strtolower($s)` | Mayúsculas y minúsculas |
| `ucfirst('ana')` / `ucwords('ana gil')` | `Ana` / `Ana Gil` |
| `trim(' a ')` | `a` |
| `substr('hola', 0, 2)` | `ho` |
| `strpos('hola', 'l')` | `2`, o `false` si no está |
| `str_contains($s, 'x')` | `true` o `false` |
| `str_starts_with()` / `str_ends_with()` | `true` o `false` |
| `str_replace('a', 'b', $s)` | Sustituye |
| `explode(',', 'a,b')` / `implode(',', $a)` | Texto a array y al revés |
| `str_pad('5', 3, '0', STR_PAD_LEFT)` | `005` |
| `str_repeat('ab', 2)` | `abab` |
| `number_format(1234.5, 2, ',', '.')` | `1.234,50` |
| `sprintf('%05.2f', 3.14159)` | `03.14` |
| `preg_match('/^\d{5}$/', $cp)` | `1` si coincide |
| `preg_replace('/\s+/', ' ', $s)` | Sustituye con expresión regular |

Con tildes y otros caracteres multibyte se usan las funciones `mb_*`.

## Condicionales

### if, elseif, else

```php
$nota = 7;
if ($nota >= 9) {
    echo 'Sobresaliente';
} elseif ($nota >= 5) {
    echo 'Aprobado';
} else {
    echo 'Suspenso';
}
```

Sintaxis alternativa para plantillas HTML:

```php
<?php if ($nota >= 5): ?>
    <p>Aprobado</p>
<?php else: ?>
    <p>Suspenso</p>
<?php endif; ?>
```

### switch

Compara con `==`. Sin `break` continúa en el siguiente caso.

```php
$dia = 6;
switch ($dia) {
    case 6:
    case 7:
        echo 'Fin de semana';
        break;
    default:
        echo 'Laborable';
}
```

### match

Compara con `===`, devuelve un valor y no necesita `break`. Lanza `UnhandledMatchError` si ningún caso coincide.

```php
$codigo = 404;
$mensaje = match (true) {
    $codigo >= 500 => 'Error del servidor',
    $codigo >= 400 => 'Error del cliente',
    default        => 'Correcto',
};

$texto = match ($codigo) {
    200, 201 => 'OK',
    404      => 'No encontrado',
    default  => 'Otro',
};
```

## Bucles

```php
for ($i = 0; $i < 3; $i++) {
    echo $i;
}

$nombres = ['Ana', 'Luis'];
foreach ($nombres as $nombre) {
    echo $nombre;
}

$user = ['nombre' => 'Ana', 'edad' => 20];
foreach ($user as $clave => $valor) {
    echo "$clave: $valor";
}

$nums = [1, 2, 3];
foreach ($nums as &$n) {            // por referencia: modifica el array
    $n *= 2;
}
unset($n);                          // rompe la referencia

$i = 0;
while ($i < 3) {
    $i++;
}

do {                                // al menos una vuelta
    $i--;
} while ($i > 0);
```

`break` sale del bucle y `continue` salta a la siguiente vuelta. Admiten un número de niveles:

```php
for ($i = 0; $i < 3; $i++) {
    for ($j = 0; $j < 3; $j++) {
        if ($j === 1) continue;
        if ($i === 2) break 2;      // sale de los dos bucles
        echo "$i,$j ";
    }
}
```

Todos los bucles tienen sintaxis alternativa: `foreach (...): ... endforeach;`, `for (...): ... endfor;` y `while (...): ... endwhile;`.

## Excepciones

```text
Throwable
├── Error          TypeError, ValueError, ArithmeticError, DivisionByZeroError
└── Exception      RuntimeException, InvalidArgumentException, JsonException, PDOException
```

```php
class SaldoException extends RuntimeException {}

function retirar(float $saldo, float $importe): float {
    if ($importe <= 0) {
        throw new InvalidArgumentException('Importe no válido');
    }
    return $importe <= $saldo
        ? $saldo - $importe
        : throw new SaldoException('Saldo insuficiente');
}

try {
    retirar(10, 50);
} catch (SaldoException $e) {
    echo $e->getMessage();
} catch (InvalidArgumentException | TypeError $e) {     // varias a la vez
    error_log($e->getMessage());
} finally {
    echo 'Se ejecuta siempre';
}

set_exception_handler(fn(Throwable $e) => error_log((string) $e));
```

## Funciones

```php
function saludar(string $nombre, string $saludo = 'Hola'): string {
    return "$saludo, $nombre";
}
saludar(saludo: 'Buenas', nombre: 'Ana');       // argumentos con nombre

function total(int ...$nums): int {             // número variable de argumentos
    return array_sum($nums);
}
total(...[1, 2, 3]);                            // 6

function incrementar(int &$n): void {           // por referencia
    $n++;
}

function buscar(int|string $id): ?array {       // unión y valor anulable
    return null;
}

$iva = 0.21;
$conIva = fn(float $p): float => $p * (1 + $iva);           // captura $iva
$otra = function (float $p) use ($iva): float {             // captura explícita
    return $p * (1 + $iva);
};

$longitud = strlen(...);                        // función como valor
$longitud('hola');                              // 4
```

## Arrays

Un array de PHP es un mapa ordenado: sirve como lista, diccionario, pila o cola.

```php
$nums = [3, 1, 2];                              // indexado
$user = ['nombre' => 'Ana', 'edad' => 20];      // asociativo
$matriz = [[1, 2], [3, 4]];                     // multidimensional

$nums[] = 4;                                    // añadir al final
$user['rol'] = 'admin';
unset($user['edad']);
echo $matriz[1][0];                             // 3

[$a, $b] = [1, 2];                              // desestructuración
['nombre' => $nombre] = $user;
```

### Añadir, quitar y extraer

| Función | Qué hace |
|---|---|
| `count($a)` | Número de elementos |
| `array_push($a, $x)` / `array_pop($a)` | Añade o quita al final |
| `array_unshift($a, $x)` / `array_shift($a)` | Añade o quita al principio |
| `array_slice($a, 1, 2)` | Extrae un tramo |
| `array_splice($a, 1, 2, $nuevos)` | Sustituye un tramo |
| `array_merge($a, $b)` | Une arrays |
| `array_combine($claves, $valores)` | Crea un asociativo |
| `array_chunk($a, 2)` | Divide en grupos |
| `range(1, 5)` / `array_fill(0, 3, 'x')` | Genera arrays |

### Buscar

| Función | Qué hace |
|---|---|
| `in_array($x, $a, true)` | Si existe el valor |
| `array_search($x, $a, true)` | Clave del valor |
| `array_key_exists('k', $a)` | Si existe la clave |
| `array_key_first($a)` / `array_key_last($a)` | Primera y última clave |
| `array_keys($a)` / `array_values($a)` | Claves o valores |
| `array_column($filas, 'nombre')` | Una columna de una lista de filas |

### Transformar

| Función | Qué hace |
|---|---|
| `array_map($fn, $a)` | Transforma cada elemento |
| `array_filter($a, $fn)` | Filtra y conserva las claves |
| `array_reduce($a, $fn, 0)` | Acumula en un valor |
| `array_walk($a, $fn)` | Ejecuta una función por elemento |
| `array_unique($a)` | Elimina duplicados |
| `array_reverse($a)` / `array_flip($a)` | Invierte el orden, o claves por valores |
| `array_sum($a)` / `array_product($a)` | Suma o producto |
| `array_diff($a, $b)` / `array_intersect($a, $b)` | Diferencia e intersección |

### Ordenar

Todas modifican el array original.

| Función | Ordena por | Conserva las claves |
|---|---|---|
| `sort` / `rsort` | Valor, ascendente o descendente | No |
| `asort` / `arsort` | Valor | Sí |
| `ksort` / `krsort` | Clave | Sí |
| `usort` | Función propia | No |
| `uasort` / `uksort` | Función propia, por valor o clave | Sí |

```php
$productos = [['nombre' => 'Vino', 'precio' => 8], ['nombre' => 'Agua', 'precio' => 1]];
usort($productos, fn($a, $b) => $a['precio'] <=> $b['precio']);

$json = json_encode($productos, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
$datos = json_decode($json, true, flags: JSON_THROW_ON_ERROR);      // true: array
```

## Colecciones de la SPL

El array cubre casi todos los casos. La biblioteca estándar añade estructuras específicas:

| Clase | Uso |
|---|---|
| `SplStack` | Pila |
| `SplQueue` | Cola |
| `SplPriorityQueue` | Cola con prioridad |
| `SplMinHeap` / `SplMaxHeap` | Montículos |
| `SplFixedArray` | Array de tamaño fijo |
| `SplObjectStorage` | Conjunto o mapa con objetos como clave |
| `ArrayObject` / `ArrayIterator` | Array como objeto o iterador |

```php
$pila = new SplStack();
$pila->push('a');
$pila->pop();

$cola = new SplQueue();
$cola->enqueue('a');
$cola->dequeue();
```

## Programación orientada a objetos

### Clases y objetos

```php
class Cuenta {
    public const MONEDA = 'EUR';
    private static int $total = 0;
    private float $saldo = 0;

    // Declara y asigna $titular en el propio constructor
    public function __construct(public readonly string $titular) {
        self::$total++;
    }

    public function ingresar(float $importe): static {
        if ($importe <= 0) throw new InvalidArgumentException('Importe no válido');
        $this->saldo += $importe;
        return $this;                           // permite encadenar
    }

    public function getSaldo(): float { return $this->saldo; }

    public static function getTotal(): int { return self::$total; }
}

$cuenta = new Cuenta('Ana');
$cuenta->ingresar(50)->ingresar(20);
echo $cuenta->getSaldo();                       // 70
echo Cuenta::getTotal();                        // 1
echo Cuenta::MONEDA;
```

| Elemento | Significado |
|---|---|
| `public` | Accesible desde cualquier sitio |
| `protected` | Desde la clase y sus hijas |
| `private` | Solo desde la clase |
| `static` | Pertenece a la clase |
| `final` | No se puede heredar o sobrescribir |
| `abstract` | No se puede instanciar, o método sin cuerpo |
| `readonly` | Solo se asigna una vez |
| `$this->` | Miembro del objeto |
| `self::` / `static::` | La clase donde se escribe / la clase que llama |
| `parent::` | La clase padre |

### Herencia, abstracción y polimorfismo

```php
abstract class Animal {
    public function __construct(protected string $nombre) {}

    abstract public function sonido(): string;

    public function presentarse(): string {
        return "{$this->nombre}: {$this->sonido()}";
    }
}

class Perro extends Animal {
    public function sonido(): string { return 'Guau'; }
}

class Gato extends Animal {
    public function __construct(string $nombre, private string $color) {
        parent::__construct($nombre);
    }

    public function sonido(): string { return 'Miau'; }

    #[Override]
    public function presentarse(): string {
        return parent::presentarse() . " ({$this->color})";
    }
}

foreach ([new Perro('Toby'), new Gato('Misi', 'gris')] as $animal) {
    echo $animal->presentarse();                // cada uno usa su sonido
}
```

### Interfaces

```php
interface Vendible {
    public function precio(): float;
}

interface Enviable {
    public function peso(): float;
}

class Libro implements Vendible, Enviable {
    public function precio(): float { return 15.0; }
    public function peso(): float { return 0.4; }
}
```

### Traits

Reutilizan métodos entre clases sin relación de herencia.

```php
trait Registrable {
    private array $registros = [];

    public function registrar(string $mensaje): void {
        $this->registros[] = $mensaje;
    }
}

class Pedido {
    use Registrable;
}

(new Pedido())->registrar('Creado');
```

### Enums

```php
enum Estado: string {
    case Activo = 'activo';
    case Inactivo = 'inactivo';

    public function etiqueta(): string {
        return match ($this) {
            self::Activo => 'En activo',
            self::Inactivo => 'De baja',
        };
    }
}

Estado::from('activo');                         // Estado::Activo
Estado::tryFrom('otro');                        // null
Estado::Activo->value;                          // "activo"
Estado::cases();
```

### Métodos mágicos

| Método | Se llama al |
|---|---|
| `__construct` / `__destruct` | Crear o destruir el objeto |
| `__get` / `__set` | Leer o escribir una propiedad inaccesible |
| `__isset` / `__unset` | Usar `isset` o `unset` sobre ella |
| `__call` / `__callStatic` | Llamar a un método inaccesible |
| `__toString` | Convertirlo a texto |
| `__invoke` | Usar el objeto como función |
| `__clone` | Clonarlo |
| `__serialize` / `__unserialize` | Serializarlo |

### Clases anónimas y clonado

```php
$logger = new class {
    public function log(string $m): void { echo $m; }
};
$logger->log('Hola');

$copia = clone $logger;                         // copia superficial
```

## Espacios de nombres e inclusión

```php
namespace App\Servicios;

use App\Modelos\Usuario;
use App\Modelos\Pedido as PedidoModelo;
use function App\Utilidades\formatear;

class UsuarioServicio {}
```

| Sentencia | Si el archivo no existe |
|---|---|
| `include` / `include_once` | Muestra un aviso y continúa |
| `require` / `require_once` | Detiene la ejecución |

Las variantes `_once` evitan cargarlo dos veces.

## Generadores

Producen los valores de uno en uno, sin cargar todo en memoria.

```php
function leerLineas(string $ruta): Generator {
    $f = fopen($ruta, 'r');
    try {
        while (($linea = fgets($f)) !== false) {
            yield rtrim($linea);
        }
    } finally {
        fclose($f);
    }
}
```

## Fechas

```php
$ahora = new DateTimeImmutable('now', new DateTimeZone('Europe/Madrid'));
$fecha = new DateTimeImmutable('2026-01-31');

$fecha->format('d/m/Y');                        // 31/01/2026
$fecha->modify('+1 week');                      // devuelve otra fecha
$fecha->add(new DateInterval('P1D'));           // suma un día
$fecha->diff(new DateTimeImmutable('2026-02-10'))->days;    // 10
date('Y-m-d H:i:s');
time();                                         // segundos desde 1970
```

## Archivos

```php
file_put_contents('datos.txt', "línea 1\n");
file_put_contents('datos.txt', "línea 2\n", FILE_APPEND | LOCK_EX);
$contenido = file_get_contents('datos.txt');
$lineas = file('datos.txt', FILE_IGNORE_NEW_LINES);

file_exists('datos.txt');
filesize('datos.txt');
mkdir('carpeta/sub', 0755, true);
rename('datos.txt', 'nuevo.txt');
copy('nuevo.txt', 'copia.txt');
unlink('copia.txt');                            // elimina el archivo
scandir('.');
```

## Formularios

```php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
    $edad = filter_input(INPUT_POST, 'edad', FILTER_VALIDATE_INT, [
        'options' => ['min_range' => 0, 'max_range' => 120],
    ]);

    if (!$email || $edad === false || $edad === null) {
        $error = 'Datos no válidos';
    } else {
        header('Location: /gracias.php');
        exit;                                   // detiene el script tras redirigir
    }
}

// Escapar siempre los datos al mostrarlos evita ataques XSS
echo htmlspecialchars($_POST['nombre'] ?? '', ENT_QUOTES, 'UTF-8');
```

Subida de archivos, con `enctype="multipart/form-data"` en el formulario:

```php
$archivo = $_FILES['foto'];
$tipos = ['image/jpeg' => 'jpg', 'image/png' => 'png'];
$tipo = $archivo['error'] === UPLOAD_ERR_OK
    ? (new finfo(FILEINFO_MIME_TYPE))->file($archivo['tmp_name'])
    : null;

if (isset($tipos[$tipo]) && $archivo['size'] <= 2_000_000) {
    $nombre = bin2hex(random_bytes(16)) . '.' . $tipos[$tipo];
    move_uploaded_file($archivo['tmp_name'], __DIR__ . "/subidas/$nombre");
}
```

## Sesiones, cookies y contraseñas

```php
session_start();                                // antes de enviar cualquier salida
$_SESSION['user_id'] = 1;
unset($_SESSION['user_id']);
session_destroy();

setcookie('tema', 'oscuro', [
    'expires' => time() + 86400,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);

$hash = password_hash($clave, PASSWORD_DEFAULT);
if (password_verify($clave, $hash)) {
    session_regenerate_id(true);                // evita la fijación de sesión
}
```

> [!IMPORTANT]
> Las contraseñas nunca se guardan en claro ni con `md5` o `sha1`.

## Base de datos con PDO

```php
$pdo = new PDO(
    'mysql:host=localhost;dbname=tienda;charset=utf8mb4',
    getenv('DB_USER'),
    getenv('DB_PASS'),
    [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]
);

// Las consultas preparadas evitan la inyección SQL
$stmt = $pdo->prepare('SELECT * FROM usuarios WHERE email = :email');
$stmt->execute(['email' => $email]);
$usuario = $stmt->fetch();                      // una fila, o false
$todos = $pdo->query('SELECT * FROM usuarios')->fetchAll();

$stmt = $pdo->prepare('INSERT INTO usuarios (nombre) VALUES (?)');
$stmt->execute(['Ana']);
$pdo->lastInsertId();
$stmt->rowCount();

$pdo->beginTransaction();
try {
    // varias consultas
    $pdo->commit();
} catch (Throwable $e) {
    $pdo->rollBack();
    throw $e;
}
```

## Composer

```bash
composer init                        # crea composer.json
composer require vendor/paquete      # añade una dependencia
composer require --dev phpunit/phpunit
composer install                     # instala lo indicado en composer.lock
composer update                      # actualiza las versiones
composer remove vendor/paquete
composer dump-autoload               # regenera la carga automática
```

```json
{
  "autoload": {
    "psr-4": { "App\\": "src/" }
  }
}
```

```php
require __DIR__ . '/vendor/autoload.php';
```

El archivo `composer.lock` se sube al repositorio y la carpeta `vendor/` se excluye.
