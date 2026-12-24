<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/javascript.svg" alt="JavaScript" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../java/README.md) · **JavaScript** · [PHP](../php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [Angular](../../frameworks/angular/README.md)
<!-- cabecera:fin -->

Lenguaje de tipado dinámico y basado en prototipos. Se ejecuta en el navegador y en el servidor con Node.js.

## Índice

- [Ejecutar](#ejecutar)
- [Variables y tipos](#variables-y-tipos)
- [Operadores](#operadores)
- [Strings](#strings)
- [Números y fechas](#números-y-fechas)
- [Condicionales](#condicionales)
- [Bucles](#bucles)
- [Manejo de errores](#manejo-de-errores)
- [Funciones](#funciones)
- [Arrays](#arrays)
- [Objetos](#objetos)
- [Colecciones](#colecciones)
- [Programación orientada a objetos](#programación-orientada-a-objetos)
- [Iteradores y generadores](#iteradores-y-generadores)
- [Asincronía](#asincronía)
- [Fetch](#fetch)
- [DOM y eventos](#dom-y-eventos)
- [Almacenamiento](#almacenamiento)
- [Módulos](#módulos)

## Ejecutar

```html
<script src="main.js" defer></script>
```

```bash
node main.js                 # ejecuta un archivo
node --watch main.js         # lo reinicia al guardar
node                         # consola interactiva
npm init -y                  # crea package.json
npm install paquete          # añade una dependencia
npm run nombre               # ejecuta un script de package.json
```

## Variables y tipos

### Declaración

| Palabra | Ámbito | Reasignable | Se puede redeclarar | Uso |
|---|---|---|---|---|
| `const` | Bloque | No | No | Por defecto |
| `let` | Bloque | Sí | No | Si el valor va a cambiar |
| `var` | Función | Sí | Sí | Código antiguo |

`const` impide reasignar la variable, pero el contenido de un objeto o array sí puede cambiar.

`var` se eleva (*hoisting*) con valor `undefined`. `let` y `const` no pueden usarse antes de su declaración.

### Tipos

| Tipo | Ejemplo | `typeof` |
|---|---|---|
| String | `"hola"` | `"string"` |
| Number | `42`, `3.14`, `NaN`, `Infinity` | `"number"` |
| BigInt | `9007199254740993n` | `"bigint"` |
| Boolean | `true`, `false` | `"boolean"` |
| Undefined | Variable sin valor asignado | `"undefined"` |
| Null | `null`, ausencia intencionada | `"object"` (rareza histórica) |
| Symbol | `Symbol("id")` | `"symbol"` |
| Object | `{}`, `[]`, `new Date()` | `"object"` |
| Function | `() => {}` | `"function"` |

Los siete primeros son primitivos: son inmutables y se copian por valor. Los objetos se copian por referencia.

```javascript
const a = { n: 1 };
const b = a;
b.n = 2;
console.log(a.n);            // 2: apuntan al mismo objeto
```

### Conversiones

```javascript
Number("42");                // 42
Number("hola");              // NaN
parseInt("42px", 10);        // 42
parseFloat("3.5kg");         // 3.5
String(42);                  // "42"
Boolean("");                 // false
```

Valores falsos (*falsy*): `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` y `NaN`. Todos los demás son verdaderos, incluidos `[]` y `{}`.

## Operadores

### Aritméticos

| Operador | Operación | Ejemplo | Resultado |
|---|---|---|---|
| `+` | Suma o concatenación | `5 + 2`, `"5" + 2` | `7`, `"52"` |
| `-` | Resta | `5 - 2` | `3` |
| `*` | Multiplicación | `5 * 2` | `10` |
| `/` | División | `5 / 2` | `2.5` |
| `%` | Resto | `5 % 2` | `1` |
| `**` | Potencia | `5 ** 2` | `25` |
| `++` / `--` | Incremento y decremento | `i++` | Usa y luego suma |

### Asignación

`=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=`, `&=`, `|=`, `^=`, `<<=`, `>>=`, `>>>=`, y las lógicas `&&=`, `||=` y `??=`.

### Comparación

| Operador | Significado | Ejemplo | Resultado |
|---|---|---|---|
| `==` | Igual, convierte tipos | `1 == "1"` | `true` |
| `===` | Igual en valor y tipo | `1 === "1"` | `false` |
| `!=` | Distinto, convierte tipos | `1 != "1"` | `false` |
| `!==` | Distinto en valor o tipo | `1 !== "1"` | `true` |
| `>` `<` `>=` `<=` | Mayor y menor | `5 >= 5` | `true` |

Se recomienda usar siempre `===` y `!==`.

### Lógicos

| Operador | Significado | Ejemplo | Resultado |
|---|---|---|---|
| `&&` | Y | `true && "ok"` | `"ok"` |
| `\|\|` | O, por defecto si es falsy | `0 \|\| 10` | `10` |
| `??` | Por defecto si es `null` o `undefined` | `0 ?? 10` | `0` |
| `!` | No | `!true` | `false` |

### De bits

`&` (AND), `|` (OR), `^` (XOR), `~` (NOT), `<<`, `>>` y `>>>` (desplazamientos). Trabajan con enteros de 32 bits.

### Otros

```javascript
const edad = 20;
const tipo = edad >= 18 ? "adulto" : "menor";   // ternario

const usuario = { nombre: "Ana" };
usuario.direccion?.calle;                       // undefined, sin lanzar error
usuario.saludar?.();                            // llama solo si existe
"nombre" in usuario;                            // true
delete usuario.nombre;                          // elimina la propiedad
[] instanceof Array;                            // true
typeof edad;                                    // "number"

const partes = [1, 2];
const copia = [...partes, 3];                   // spread
```

## Strings

```javascript
const nombre = "Ana";
const saludo = `Hola, ${nombre}`;               // plantilla, admite varias líneas
```

| Método con `const s = "Hola Mundo"` | Resultado |
|---|---|
| `s.length` | `10` |
| `s[0]`, `s.at(-1)` | `"H"`, `"o"` |
| `s.slice(0, 4)` | `"Hola"` |
| `s.indexOf("Mundo")` | `5` |
| `s.includes("Hola")` | `true` |
| `s.startsWith("Ho")` / `s.endsWith("do")` | `true` |
| `s.toUpperCase()` / `s.toLowerCase()` | `"HOLA MUNDO"` / `"hola mundo"` |
| `s.replace("Hola", "Adiós")` | Sustituye la primera aparición |
| `s.replaceAll("o", "0")` | `"H0la Mund0"` |
| `s.split(" ")` | `["Hola", "Mundo"]` |
| `" a ".trim()` | `"a"` |
| `"5".padStart(3, "0")` | `"005"` |
| `"ab".repeat(2)` | `"abab"` |

Expresiones regulares:

```javascript
/^\d{5}$/.test("06011");                        // true
"a1b2".match(/\d/g);                            // ["1", "2"]
"2026-01-31".replace(/(\d+)-(\d+)-(\d+)/, "$3/$2/$1");
```

## Números y fechas

```javascript
(3.14159).toFixed(2);                           // "3.14"
Number.isInteger(5);                            // true
Number.isNaN(NaN);                              // true
Math.round(2.5);                                // 3
Math.floor(2.9);                                // 2
Math.ceil(2.1);                                 // 3
Math.max(1, 5, 3);                              // 5
Math.floor(Math.random() * 6) + 1;              // entero de 1 a 6

new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(12.5);

const fecha = new Date(2026, 0, 31);            // los meses empiezan en 0
fecha.getFullYear();                            // 2026
fecha.toISOString();
fecha.toLocaleDateString("es-ES");              // "31/1/2026"
Date.now();                                     // milisegundos desde 1970
```

## Condicionales

### if, else if, else

```javascript
const nota = 7;
if (nota >= 9) {
  console.log("Sobresaliente");
} else if (nota >= 5) {
  console.log("Aprobado");
} else {
  console.log("Suspenso");
}
```

### switch

Compara con `===`. Sin `break` continúa en el siguiente caso.

```javascript
const dia = 6;
switch (dia) {
  case 6:
  case 7:
    console.log("Fin de semana");
    break;
  default:
    console.log("Laborable");
}
```

## Bucles

| Bucle | Recorre | Admite `break` |
|---|---|---|
| `for` | Un contador | Sí |
| `for...of` | Los valores de un iterable | Sí |
| `for...in` | Las claves de un objeto | Sí |
| `for await...of` | Un iterable asíncrono | Sí |
| `while` | Mientras se cumpla la condición | Sí |
| `do...while` | Igual, con al menos una vuelta | Sí |
| `forEach` | Los elementos de un array | No |

```javascript
for (let i = 0; i < 3; i++) console.log(i);

const letras = ["a", "b"];
for (const letra of letras) console.log(letra);
for (const [indice, letra] of letras.entries()) console.log(indice, letra);

const persona = { nombre: "Ana", edad: 20 };
for (const clave in persona) console.log(clave, persona[clave]);
for (const [clave, valor] of Object.entries(persona)) console.log(clave, valor);

let n = 0;
while (n < 3) n++;

do {
  n--;
} while (n > 0);

letras.forEach((letra, indice) => console.log(indice, letra));
```

```javascript
exterior: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j === 1) continue;            // siguiente vuelta
    if (i === 2) break exterior;      // sale de los dos bucles
    console.log(i, j);
  }
}
```

## Manejo de errores

```javascript
try {
  JSON.parse("{mal}");
} catch (error) {
  console.error(error.name, error.message);
} finally {
  console.log("Se ejecuta siempre");
}
```

| Error | Cuándo aparece |
|---|---|
| `SyntaxError` | Código o JSON mal formado |
| `ReferenceError` | La variable no existe |
| `TypeError` | Operación no válida para ese tipo |
| `RangeError` | Valor fuera del rango permitido |

```javascript
class ValidacionError extends Error {
  constructor(campo, mensaje) {
    super(mensaje);
    this.name = "ValidacionError";
    this.campo = campo;
  }
}

function validar(edad) {
  if (edad < 0) throw new ValidacionError("edad", "Edad no válida");
}

try {
  validar(-1);
} catch (error) {
  if (error instanceof ValidacionError) console.error(error.campo);
  else throw error;                   // lo desconocido se relanza
}
```

## Funciones

```javascript
function sumar(a, b = 0) {            // declaración: se puede usar antes de definirla
  return a + b;
}

const restar = function (a, b) {      // expresión
  return a - b;
};

const doble = (x) => x * 2;           // flecha
const crear = () => ({ id: 1 });      // devolver un objeto requiere paréntesis

const total = (...nums) => nums.reduce((acc, x) => acc + x, 0);   // rest
total(1, 2, 3);                       // 6

(() => console.log("Se ejecuta al momento"))();                   // IIFE
```

Las funciones flecha no tienen `this` ni `arguments` propios: usan los del contexto donde se definen.

| Método | Qué hace |
|---|---|
| `fn.call(obj, a, b)` | Llama con ese `this` y los argumentos sueltos |
| `fn.apply(obj, [a, b])` | Igual, con los argumentos en un array |
| `fn.bind(obj)` | Devuelve una función con el `this` fijado |

**Closures.** Una función recuerda las variables del lugar donde se creó:

```javascript
function crearContador() {
  let cuenta = 0;
  return () => ++cuenta;
}
const siguiente = crearContador();
siguiente();                          // 1
siguiente();                          // 2
```

## Arrays

```javascript
const nums = [3, 1, 2];
const ceros = new Array(3).fill(0);               // [0, 0, 0]
const rango = Array.from({ length: 3 }, (_, i) => i);   // [0, 1, 2]
const matriz = [[1, 2], [3, 4]];
matriz[1][0];                                     // 3
const [primero, ...resto] = nums;                 // desestructuración
```

### Modifican el original

| Método | Qué hace |
|---|---|
| `push(x)` / `pop()` | Añade o quita al final |
| `unshift(x)` / `shift()` | Añade o quita al principio |
| `splice(i, n, ...items)` | Borra `n` desde `i` e inserta |
| `sort((a, b) => a - b)` | Ordena; sin función, ordena como texto |
| `reverse()` | Invierte |
| `fill(x)` | Rellena |

### Devuelven un resultado nuevo

| Método | Qué hace |
|---|---|
| `map(fn)` | Transforma cada elemento |
| `filter(fn)` | Se queda con los que cumplen |
| `reduce(fn, inicial)` | Acumula en un solo valor |
| `find(fn)` / `findIndex(fn)` | Primer elemento o su posición |
| `findLast(fn)` | Último que cumple |
| `some(fn)` / `every(fn)` | Alguno o todos cumplen |
| `includes(x)` / `indexOf(x)` | Si existe o en qué posición |
| `slice(a, b)` | Copia un tramo |
| `concat(otro)` | Une arrays |
| `flat(n)` / `flatMap(fn)` | Aplana niveles |
| `join(", ")` | Une en un texto |
| `toSorted()`, `toReversed()`, `toSpliced()` | Versiones que no modifican el original |

```javascript
const productos = [
  { nombre: "Agua", precio: 1, tipo: "bebida" },
  { nombre: "Pan", precio: 2, tipo: "comida" },
  { nombre: "Vino", precio: 8, tipo: "bebida" },
];

const importe = productos
  .filter((p) => p.tipo === "bebida")
  .map((p) => p.precio)
  .reduce((acc, precio) => acc + precio, 0);      // 9
```

## Objetos

```javascript
const clave = "rol";
const user = {
  nombre: "Ana",
  edad: 20,
  [clave]: "admin",                               // clave calculada
  saludar() { return `Hola, soy ${this.nombre}`; },
};

user.nombre;                                      // acceso con punto
user["edad"];                                     // acceso con corchetes

const { nombre: alias, pais = "España" } = user;  // renombrar y valor por defecto
const editado = { ...user, edad: 21 };            // copia superficial

Object.keys(user);
Object.values(user);
Object.entries(user);
Object.fromEntries([["a", 1]]);                   // { a: 1 }
Object.assign({}, user);
Object.freeze(user);                              // impide modificarlo
Object.hasOwn(user, "nombre");                    // true

const profunda = structuredClone({ a: { b: 1 } });
JSON.stringify({ a: 1 }, null, 2);
JSON.parse('{"a":1}');
```

## Colecciones

| Colección | Contenido | Uso |
|---|---|---|
| `Array` | Valores ordenados | Listas |
| `Object` | Claves de texto o símbolo | Datos con estructura conocida |
| `Map` | Claves de cualquier tipo | Diccionarios que cambian mucho |
| `Set` | Valores únicos | Eliminar duplicados |
| `WeakMap` / `WeakSet` | Claves objeto, sin impedir su limpieza de memoria | Datos asociados a objetos |

```javascript
const mapa = new Map([["agua", 5]]);
mapa.set("vino", 2);
mapa.get("agua");                                 // 5
mapa.has("vino");                                 // true
mapa.delete("vino");
mapa.size;                                        // 1
for (const [producto, cantidad] of mapa) console.log(producto, cantidad);

const conjunto = new Set([1, 1, 2]);
conjunto.add(3);
conjunto.has(2);                                  // true
const unicos = [...new Set([1, 1, 2])];           // [1, 2]

const agrupado = Object.groupBy([1, 2, 3], (x) => (x % 2 ? "impar" : "par"));
```

## Programación orientada a objetos

```javascript
class Cuenta {
  #saldo = 0;                                     // privado
  static total = 0;                               // de la clase

  constructor(titular) {
    this.titular = titular;
    Cuenta.total++;
  }

  get saldo() { return this.#saldo; }

  set titularNuevo(valor) {
    if (!valor) throw new Error("Titular vacío");
    this.titular = valor;
  }

  ingresar(importe) {
    this.#validar(importe);
    this.#saldo += importe;
    return this;                                  // permite encadenar
  }

  #validar(importe) {                             // método privado
    if (importe <= 0) throw new RangeError("Importe no válido");
  }

  static crear(titular) { return new Cuenta(titular); }
}

const cuenta = Cuenta.crear("Ana");
cuenta.ingresar(50).ingresar(20);
cuenta.saldo;                                     // 70
```

### Herencia y polimorfismo

```javascript
class Animal {
  constructor(nombre) {
    if (new.target === Animal) throw new TypeError("Clase abstracta");
    this.nombre = nombre;
  }
  sonido() { throw new Error("Sin implementar"); }
  presentarse() { return `${this.nombre}: ${this.sonido()}`; }
}

class Perro extends Animal {
  sonido() { return "Guau"; }
}

class Gato extends Animal {
  constructor(nombre, color) {
    super(nombre);                                // antes de usar this
    this.color = color;
  }
  sonido() { return "Miau"; }
  presentarse() { return `${super.presentarse()}!`; }
}

[new Perro("Toby"), new Gato("Misi", "gris")].map((x) => x.presentarse());
```

JavaScript no tiene clases abstractas ni interfaces; se simulan como en el ejemplo.

### Composición con mixins

```javascript
const Volador = (Base) => class extends Base {
  volar() { return `${this.nombre} vuela`; }
};

class Ave { constructor(nombre) { this.nombre = nombre; } }
class Aguila extends Volador(Ave) {}
new Aguila("Real").volar();
```

### Prototipos

Las clases son una sintaxis sobre los prototipos. Si un objeto no tiene una propiedad, se busca en su prototipo.

```javascript
const base = { saludar() { return `Hola, ${this.nombre}`; } };
const hijo = Object.create(base);
hijo.nombre = "Ana";
hijo.saludar();
Object.getPrototypeOf(hijo) === base;             // true
```

### Valor de this

| Contexto | `this` |
|---|---|
| Método `obj.fn()` | `obj` |
| Función suelta en modo estricto | `undefined` |
| Función flecha | El del contexto exterior |
| Constructor con `new` | El objeto nuevo |
| Listener con `function` | El elemento que escucha |

## Iteradores y generadores

```javascript
function* contar(hasta) {
  for (let i = 1; i <= hasta; i++) yield i;       // se pausa en cada valor
}
[...contar(3)];                                   // [1, 2, 3]

const rango = {
  desde: 1,
  hasta: 3,
  *[Symbol.iterator]() {
    for (let i = this.desde; i <= this.hasta; i++) yield i;
  },
};
for (const x of rango) console.log(x);
```

## Asincronía

JavaScript ejecuta el código en un solo hilo. Las operaciones lentas se delegan y su resultado vuelve mediante el *event loop*: primero el código síncrono, después las promesas y, por último, los temporizadores.

```javascript
console.log(1);
setTimeout(() => console.log(4), 0);
Promise.resolve().then(() => console.log(3));
console.log(2);                                   // orden: 1, 2, 3, 4
```

Una promesa puede estar pendiente, cumplida o rechazada.

```javascript
const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

esperar(10)
  .then(() => "hecho")
  .then((texto) => console.log(texto))
  .catch((error) => console.error(error))
  .finally(() => console.log("fin"));

async function tarea() {
  await esperar(10);
  return "hecho";
}

const [uno, dos] = await Promise.all([tarea(), tarea()]);
```

| Método | Se resuelve cuando |
|---|---|
| `Promise.all` | Todas se cumplen; falla si una falla |
| `Promise.allSettled` | Todas terminan, bien o mal |
| `Promise.race` | Termina la primera |
| `Promise.any` | Se cumple la primera |

`await` fuera de una función solo funciona en módulos. Los temporizadores son `setTimeout`, `setInterval`, `clearTimeout` y `clearInterval`.

## Fetch

```javascript
async function crearUsuario(datos) {
  const res = await fetch("/api/usuarios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
    signal: AbortSignal.timeout(5000),            // cancela a los 5 segundos
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);   // fetch no falla con 404 ni 500
  return res.json();
}
```

## DOM y eventos

| Operación | Código |
|---|---|
| Buscar uno | `document.querySelector(".clase")` |
| Buscar varios | `document.querySelectorAll("li")` |
| Buscar por id | `document.getElementById("id")` |
| Crear | `document.createElement("li")` |
| Insertar | `padre.append(el)`, `prepend`, `before`, `after` |
| Eliminar | `el.remove()` |
| Texto | `el.textContent = "Hola"` |
| Clases | `el.classList.add("x")`, `remove`, `toggle`, `contains` |
| Atributos | `el.getAttribute("href")`, `setAttribute` |
| Datos | `el.dataset.id` para `data-id` |
| Estilos | `el.style.color = "red"` |
| Navegar | `el.parentElement`, `children`, `closest("ul")` |

```javascript
const lista = document.querySelector("ul");
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();                             // evita la recarga
  const datos = Object.fromEntries(new FormData(formulario));
  const li = document.createElement("li");
  li.textContent = datos.nombre;
  lista.append(li);
});

// Delegación: un listener para todos los hijos, también los futuros
lista.addEventListener("click", (e) => e.target.closest("li")?.remove());
```

Eventos habituales: `click`, `dblclick`, `input`, `change`, `submit`, `keydown`, `keyup`, `focus`, `blur`, `mouseenter`, `mouseleave`, `scroll`, `load` y `DOMContentLoaded`.

> [!IMPORTANT]
> Los datos del usuario no deben insertarse con `innerHTML`, porque permite ataques XSS. Se usa `textContent`.

## Almacenamiento

| Opción | Duración | Se envía al servidor |
|---|---|---|
| `localStorage` | Hasta que se borra | No |
| `sessionStorage` | Hasta cerrar la pestaña | No |
| Cookies | La que se indique | Sí |

```javascript
localStorage.setItem("tema", JSON.stringify({ oscuro: true }));
JSON.parse(localStorage.getItem("tema"));
localStorage.removeItem("tema");
```

## Módulos

`utils.js`:

```javascript
export const PI = 3.14;
export default function sumar(a, b) { return a + b; }
```

`main.js`:

```javascript
import sumar, { PI as pi } from "./utils.js";
import * as utils from "./utils.js";
const { PI } = await import("./utils.js");        // carga dinámica
```

En el navegador se cargan con `<script type="module" src="main.js"></script>`. En Node, con `"type": "module"` en `package.json`. El sistema antiguo, CommonJS, usa `require` y `module.exports`.
