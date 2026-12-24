<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/angular.svg" alt="Angular" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../spring-boot/README.md) · **Angular** · [Laravel](../laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [JavaScript](../../lenguajes/javascript/README.md)
<!-- cabecera:fin -->

Framework de TypeScript para aplicaciones web de una sola página (SPA). Referencia: Angular 22, con componentes standalone, signals y el control de flujo `@if` y `@for`.

## Índice

- [Cómo funciona](#cómo-funciona)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Piezas del framework](#piezas-del-framework)
- [Ciclo de vida](#ciclo-de-vida)
- [Crear un proyecto](#crear-un-proyecto)
- [Componentes](#componentes)
- [Plantillas](#plantillas)
- [Signals](#signals)
- [Comunicación entre componentes](#comunicación-entre-componentes)
- [Servicios](#servicios)
- [HTTP](#http)
- [Interceptores](#interceptores)
- [Rutas y guards](#rutas-y-guards)
- [Formularios reactivos](#formularios-reactivos)

## Cómo funciona

El servidor entrega una única página HTML. A partir de ahí, Angular construye la interfaz en el navegador y cambia de vista sin recargar.

| Idea | En qué consiste |
|---|---|
| Componentes | La interfaz es un árbol de piezas independientes con `app-root` en la raíz |
| Plantillas declarativas | Se describe el resultado según los datos y Angular actualiza el DOM |
| Reactividad | Los signals avisan de qué ha cambiado, y solo se revisa lo afectado |
| Inyección de dependencias | Los servicios se piden con `inject()` y Angular entrega la instancia |
| Compilación previa (AOT) | Las plantillas se convierten en JavaScript al compilar, y ahí se detectan errores |

**Arranque de la aplicación:**

```text
index.html → main.ts → bootstrapApplication(App, appConfig) → <app-root> → Router → componente de la ruta
```

**Flujo de datos:**

```text
        Servicio (estado y HTTP)
            ↓ signals   ↑ métodos
        Componente padre
   input() ↓         ↑ output()
        Componente hijo
```

Los datos bajan del padre al hijo mediante entradas y los eventos suben mediante salidas.

**Detección de cambios:** cuando un signal leído en una plantilla cambia, Angular marca ese componente y actualiza su vista. Las aplicaciones nuevas no necesitan Zone.js; las antiguas lo usan para detectar eventos y revisar el árbol.

## Estructura del proyecto

```text
tienda/
├── angular.json                 configuración de compilación
├── package.json                 dependencias y scripts
├── tsconfig.json                opciones de TypeScript
├── public/                      imágenes y archivos estáticos
└── src/
    ├── index.html               página única
    ├── main.ts                  punto de entrada
    ├── styles.css               estilos globales
    └── app/
        ├── app.ts               componente raíz
        ├── app.html
        ├── app.config.ts        proveedores globales
        ├── app.routes.ts        rutas
        ├── core/                servicios únicos, guards e interceptores
        ├── shared/              componentes y pipes reutilizables
        └── features/
            └── productos/       pantallas y servicios de cada funcionalidad
```

Las carpetas `core`, `shared` y `features` son una convención habitual; no las crea el CLI.

## Piezas del framework

| Pieza | Función | Crear con |
|---|---|---|
| Componente | Interfaz y su lógica | `ng g component nombre` |
| Servicio | Lógica y estado compartidos | `ng g service nombre` |
| Directiva | Añade comportamiento a un elemento | `ng g directive nombre` |
| Pipe | Transforma un valor en la plantilla | `ng g pipe nombre` |
| Guard | Permite o impide entrar en una ruta | `ng g guard nombre` |
| Interceptor | Modifica las peticiones HTTP | `ng g interceptor nombre` |
| Resolver | Carga datos antes de mostrar una ruta | `ng g resolver nombre` |

Ejemplo de pipe propio, que se usa como `{{ texto | recortar: 20 }}`:

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'recortar' })
export class RecortarPipe implements PipeTransform {
  transform(valor: string, max = 50): string {
    return valor.length > max ? valor.slice(0, max) + '...' : valor;
  }
}
```

Pipes incluidos: `date`, `currency`, `number`, `percent`, `uppercase`, `lowercase`, `titlecase`, `json`, `slice` y `async`.

## Ciclo de vida

| Momento | Cuándo se ejecuta |
|---|---|
| `constructor` | Al crear la clase; aquí se usa `inject()` |
| `ngOnChanges` | Al cambiar una entrada |
| `ngOnInit` | Una vez, con las entradas ya disponibles |
| `ngDoCheck` | En cada revisión de cambios |
| `ngAfterContentInit` | Cuando el contenido proyectado está listo |
| `ngAfterViewInit` | Cuando la vista está lista |
| `ngOnDestroy` | Antes de eliminar el componente |
| `afterNextRender` | Tras pintar, solo en el navegador |

## Crear un proyecto

```bash
npm install -g @angular/cli
ng new tienda
cd tienda
ng serve                               # http://localhost:4200

ng generate component productos/lista
ng generate service productos/producto
ng test
ng build                               # resultado en dist/
```

## Componentes

Un componente une clase, plantilla y estilos. Los standalone son el tipo por defecto: cada uno importa lo que usa, sin `NgModule`.

```typescript
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contador',
  template: `
    <p>Total: {{ total() }}</p>
    <button (click)="sumar()">Sumar</button>
  `,
})
export class Contador {
  protected readonly total = signal(0);

  protected sumar(): void {
    this.total.update((n) => n + 1);
  }
}
```

## Plantillas

| Sintaxis | Uso |
|---|---|
| `{{ valor }}` | Mostrar un dato |
| `[propiedad]="valor"` | De la clase a la plantilla |
| `(evento)="metodo()"` | De la plantilla a la clase |
| `[(ngModel)]="valor"` | En ambos sentidos, requiere `FormsModule` |
| `[class.activo]="condicion"` | Clase CSS condicional |

```html
@if (cargando()) {
  <p>Cargando...</p>
} @else {
  <ul>
    @for (p of productos(); track p.id) {
      <li>{{ p.nombre }} - {{ p.precio | currency: 'EUR' }}</li>
    } @empty {
      <li>No hay productos</li>
    }
  </ul>
}
```

`track` es obligatorio e identifica cada elemento, para no repintar toda la lista. Los pipes como `currency` se importan en el componente: `imports: [CurrencyPipe]`.

## Signals

Un signal guarda un valor y avisa cuando cambia. Se lee como una función.

```typescript
import { computed, effect, signal } from '@angular/core';

const precio = signal(10);
const cantidad = signal(2);

const total = computed(() => precio() * cantidad());   // se recalcula solo

precio.set(12);
cantidad.update((n) => n + 1);
total();                                               // 36
```

`effect(() => ...)` ejecuta código cuando cambia un signal que lee. Debe crearse en un contexto de inyección, como el constructor. Para valores derivados se usa `computed`, no `effect`.

Los objetos y arrays no se modifican, se sustituyen:

```typescript
lista.update((actual) => [...actual, nuevo]);
```

## Comunicación entre componentes

```typescript
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-tarjeta',
  template: `
    <h3>{{ nombre() }}</h3>
    <button (click)="eliminar.emit(id())">Eliminar</button>
  `,
})
export class Tarjeta {
  readonly id = input.required<number>();
  readonly nombre = input('Sin nombre');
  readonly eliminar = output<number>();
}
```

```html
<app-tarjeta [id]="p.id" [nombre]="p.nombre" (eliminar)="borrar($event)" />
```

## Servicios

Contienen lógica y estado compartidos. Con `providedIn: 'root'` hay una única instancia en toda la aplicación.

```typescript
import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private readonly _items = signal<string[]>([]);

  readonly items = this._items.asReadonly();
  readonly cantidad = computed(() => this._items().length);

  agregar(item: string): void {
    this._items.update((lista) => [...lista, item]);
  }
}
```

Para usarlo: `private readonly carrito = inject(CarritoService);`

## HTTP

```typescript
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/productos';

  listar(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.url);
  }

  crear(datos: Omit<Producto, 'id'>): Observable<Producto> {
    return this.http.post<Producto>(this.url, datos);
  }
}
```

La petición no se envía hasta que alguien se suscribe. `toSignal` se suscribe y cancela la suscripción al destruir el componente:

```typescript
import { toSignal } from '@angular/core/rxjs-interop';

export class Lista {
  private readonly service = inject(ProductoService);
  protected readonly productos = toSignal(this.service.listar(), { initialValue: [] });
}
```

El tipo de `get<Producto[]>` no se comprueba en ejecución: solo ayuda al compilador.

## Interceptores

Actúan sobre todas las peticiones, por ejemplo para añadir el token:

```typescript
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  if (!token || !req.url.startsWith('/api')) return next(req);

  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
```

Se registra en `app.config.ts`:

```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
```

## Rutas y guards

```typescript
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.token() ? true : inject(Router).createUrlTree(['/login']);
};

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'productos/:id', component: Detalle },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./admin/admin').then((m) => m.Admin),   // carga diferida
  },
  { path: '**', redirectTo: '' },
];
```

```html
<a routerLink="/productos/5" routerLinkActive="activo">Ver producto</a>
<router-outlet />
```

Con `withComponentInputBinding()`, el parámetro `:id` llega al componente como `id = input.required<string>()`.

> [!IMPORTANT]
> Un guard solo mejora la navegación. Los permisos deben comprobarse siempre en el servidor.

## Formularios reactivos

```typescript
import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="enviar()">
      <input type="email" formControlName="email" />
      @if (form.controls.email.touched && form.controls.email.invalid) {
        <small>Email no válido</small>
      }
      <input type="password" formControlName="clave" />
      <button type="submit">Entrar</button>
    </form>
  `,
})
export class Login {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    clave: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const datos = this.form.getRawValue();
    // enviar los datos al servicio
  }
}
```
