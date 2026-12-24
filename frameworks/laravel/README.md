<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/laravel.svg" alt="Laravel" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../spring-boot/README.md) · [Angular](../angular/README.md) · **Laravel** |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [PHP](../../lenguajes/php/README.md)
<!-- cabecera:fin -->

Framework de PHP con arquitectura MVC. Incluye ORM, migraciones, plantillas, validación y autenticación. Referencia: Laravel 13, que requiere PHP 8.3 o superior.

## Índice

- [Cómo funciona](#cómo-funciona)
- [Crear un proyecto](#crear-un-proyecto)
- [Estructura](#estructura)
- [Artisan](#artisan)
- [Rutas](#rutas)
- [Migraciones](#migraciones)
- [Modelos y Eloquent](#modelos-y-eloquent)
- [Validación](#validación)
- [Controladores](#controladores)
- [API Resources](#api-resources)
- [Blade](#blade)
- [Autenticación y autorización](#autenticación-y-autorización)
- [Tests](#tests)
- [Puesta en producción](#puesta-en-producción)

## Cómo funciona

Laravel sigue el patrón modelo-vista-controlador (MVC):

| Pieza | Responsabilidad | En Laravel |
|---|---|---|
| Modelo | Datos y relaciones | Eloquent |
| Vista | Presentación | Blade |
| Controlador | Recibe la petición y coordina | `app/Http/Controllers` |

**Recorrido de una petición:**

```text
Navegador
  → public/index.php           punto de entrada único
  → bootstrap/app.php          crea la aplicación
  → Service providers          registran y preparan los servicios
  → Middleware                 sesión, CSRF, autenticación
  → Router                     busca la ruta
  → Form Request               autoriza y valida
  → Controller ↔ Modelo        lógica y base de datos
  → Vista o JSON
  → Middleware (de vuelta)
Navegador
```

**Conceptos clave:**

| Concepto | Qué es |
|---|---|
| Service container | Crea los objetos y resuelve sus dependencias |
| Service provider | Clase donde se registran servicios al arrancar |
| Facade | Acceso breve a un servicio del contenedor, como `Cache::get()` |
| Middleware | Filtro que se ejecuta antes o después del controlador |
| Eloquent | ORM en el que cada modelo representa una tabla |
| Artisan | Consola del framework |

El contenedor inyecta dependencias a partir del tipo declarado:

```php
class PedidoController extends Controller
{
    public function __construct(private PedidoService $pedidos) {}
}
```

En PHP la aplicación arranca de nuevo en cada petición, por lo que no se comparte estado en memoria entre ellas. Laravel Octane cambia ese comportamiento.

## Crear un proyecto

```bash
composer create-project laravel/laravel tienda
cd tienda
php artisan migrate
php artisan serve            # http://localhost:8000
```

La configuración de cada entorno va en `.env`:

```dotenv
APP_ENV=local
APP_DEBUG=true
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tienda
DB_USERNAME=app
DB_PASSWORD=cambia_esta_clave
```

## Estructura

```text
tienda/
├── app/
│   ├── Http/
│   │   ├── Controllers/         controladores
│   │   ├── Middleware/          filtros propios
│   │   └── Requests/            validación
│   ├── Models/                  modelos de Eloquent
│   ├── Policies/                permisos
│   ├── Services/                lógica de negocio (convención)
│   └── Providers/               registro de servicios
├── bootstrap/app.php            rutas, middleware y excepciones
├── config/                      configuración
├── database/
│   ├── factories/               datos de prueba
│   ├── migrations/              cambios del esquema
│   └── seeders/                 datos iniciales
├── public/                      única carpeta accesible desde la web
├── resources/
│   ├── css/ y js/               recursos que compila Vite
│   └── views/                   plantillas Blade
├── routes/
│   ├── web.php                  rutas con sesión y CSRF
│   ├── api.php                  rutas de API, se crea con install:api
│   └── console.php              comandos y tareas programadas
├── storage/                     registros, caché y archivos subidos
├── tests/
├── .env                         configuración del entorno
└── artisan                      consola
```

Algunas carpetas, como `Middleware`, `Requests` o `Policies`, aparecen al crear la primera clase con Artisan.

## Artisan

| Comando | Qué hace |
|---|---|
| `php artisan list` | Lista todos los comandos |
| `php artisan serve` | Servidor de desarrollo |
| `php artisan make:model Producto -mfc` | Modelo, migración, factory y controlador |
| `php artisan make:controller ProductoController --resource` | Controlador con métodos CRUD |
| `php artisan make:request ProductoRequest` | Validación |
| `php artisan make:middleware Nombre` | Middleware |
| `php artisan make:policy ProductoPolicy --model=Producto` | Permisos |
| `php artisan make:resource ProductoResource` | Formato de respuesta de API |
| `php artisan make:job Nombre` | Tarea en segundo plano |
| `php artisan make:command Nombre` | Comando propio |
| `php artisan make:test NombreTest` | Test |
| `php artisan route:list` | Rutas registradas |
| `php artisan tinker` | Consola interactiva |
| `php artisan db:seed` | Carga los datos iniciales |
| `php artisan queue:work` | Procesa las colas |
| `php artisan schedule:work` | Ejecuta las tareas programadas en local |
| `php artisan storage:link` | Publica los archivos subidos |
| `php artisan install:api` | Prepara las rutas de API y Sanctum |
| `php artisan optimize:clear` | Limpia las cachés |

## Rutas

```php
use App\Http\Controllers\ProductoController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => view('inicio'))->name('inicio');

// index, create, store, show, edit, update y destroy
Route::resource('productos', ProductoController::class);

Route::middleware('auth')->group(function () {
    Route::get('/perfil', fn () => view('perfil'))->name('perfil');
});
```

En `routes/api.php` se usa `Route::apiResource`, que omite los formularios `create` y `edit`. Sus rutas llevan el prefijo `/api`.

## Migraciones

```php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('productos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('categoria_id')->constrained()->cascadeOnDelete();
            $table->string('nombre', 100);
            $table->decimal('precio', 10, 2);
            $table->boolean('activo')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('productos');
    }
};
```

```bash
php artisan migrate
php artisan migrate:rollback
php artisan migrate:status
php artisan migrate:fresh --seed
```

> [!WARNING]
> `migrate:fresh` elimina todas las tablas. Solo debe usarse en desarrollo.

Laravel deduce los nombres de tabla con el plural inglés. `constrained()` buscaría `categorias`, que coincide, pero con otros nombres en español conviene indicarlo: `constrained('proveedores')`.

## Modelos y Eloquent

```php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Producto extends Model
{
    protected $fillable = ['nombre', 'precio', 'activo', 'categoria_id'];

    protected function casts(): array
    {
        return ['precio' => 'decimal:2', 'activo' => 'boolean'];
    }

    public function categoria(): BelongsTo
    {
        return $this->belongsTo(Categoria::class);
    }
}
```

```php
Producto::all();
Producto::findOrFail(1);                       // 404 si no existe
Producto::where('activo', true)
    ->where('precio', '<', 20)
    ->orderByDesc('precio')
    ->paginate(15);

$producto = Producto::create(['nombre' => 'Agua', 'precio' => 1, 'categoria_id' => 1]);
$producto->update(['precio' => 1.2]);
$producto->delete();

// Carga la relación por adelantado y evita el problema N+1
Producto::with('categoria')->get();
```

| Relación | Método |
|---|---|
| Uno a uno | `hasOne` / `belongsTo` |
| Uno a muchos | `hasMany` / `belongsTo` |
| Muchos a muchos | `belongsToMany` |

Transacciones:

```php
use Illuminate\Support\Facades\DB;

DB::transaction(function () {
    // si se lanza una excepción, se deshace todo
});
```

## Validación

```php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;             // aquí va la comprobación de permisos
    }

    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'max:100'],
            'precio' => ['required', 'numeric', 'min:0'],
            'categoria_id' => ['required', 'exists:categorias,id'],
        ];
    }
}
```

Si falla, en web vuelve al formulario con los errores. En peticiones que esperan JSON responde con un 422.

## Controladores

```php
namespace App\Http\Controllers;

use App\Http\Requests\ProductoRequest;
use App\Models\Producto;

class ProductoController extends Controller
{
    public function index()
    {
        return view('productos.index', [
            'productos' => Producto::with('categoria')->paginate(15),
        ]);
    }

    public function store(ProductoRequest $request)
    {
        Producto::create($request->validated());

        return redirect()->route('productos.index')->with('ok', 'Producto creado');
    }

    // Laravel busca el producto por el id de la ruta
    public function show(Producto $producto)
    {
        return view('productos.show', compact('producto'));
    }
}
```

## API Resources

Definen qué campos devuelve la API. Se crean con `php artisan make:resource ProductoResource`.

```php
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductoResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nombre' => $this->nombre,
            'precio' => $this->precio,
        ];
    }
}
```

```php
return ProductoResource::collection(Producto::paginate(15));
```

## Blade

```blade
<x-layout>
    @if (session('ok'))
        <p>{{ session('ok') }}</p>
    @endif

    @forelse ($productos as $producto)
        <li>{{ $producto->nombre }}</li>
    @empty
        <li>No hay productos</li>
    @endforelse

    {{ $productos->links() }}

    <form method="POST" action="{{ route('productos.store') }}">
        @csrf
        <input name="nombre" value="{{ old('nombre') }}">
        @error('nombre') <small>{{ $message }}</small> @enderror
        <button>Guardar</button>
    </form>
</x-layout>
```

> [!IMPORTANT]
> `{{ }}` escapa el contenido. `{!! !!}` no lo hace y permite XSS si se usa con datos del usuario.

## Autenticación y autorización

- **Aplicaciones web:** los starter kits oficiales incluyen registro, inicio de sesión y recuperación de contraseña.
- **API:** Sanctum gestiona los tokens. Las rutas se protegen con `Route::middleware('auth:sanctum')`.
- **Permisos:** se definen en *policies*, con `php artisan make:policy ProductoPolicy --model=Producto`.

```php
use Illuminate\Support\Facades\Gate;

Gate::authorize('update', $producto);     // 403 si la policy lo deniega
```

## Tests

```php
namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductoTest extends TestCase
{
    use RefreshDatabase;

    public function test_el_nombre_es_obligatorio(): void
    {
        $this->post('/productos', ['precio' => 5])
            ->assertSessionHasErrors('nombre');
    }
}
```

```bash
php artisan test
```

## Puesta en producción

```bash
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan optimize
```

- `APP_ENV=production` y `APP_DEBUG=false`.
- El servidor web debe apuntar a la carpeta `public/`, nunca a la raíz del proyecto.
- `storage/` y `bootstrap/cache/` necesitan permisos de escritura.
