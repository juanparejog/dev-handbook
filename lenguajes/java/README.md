<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/java.svg" alt="Java" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | **Java** · [JavaScript](../javascript/README.md) · [PHP](../php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [Spring Boot](../../frameworks/spring-boot/README.md)
<!-- cabecera:fin -->

Lenguaje compilado a bytecode, con tipado estático y orientado a objetos. El bytecode se ejecuta sobre la JVM, por lo que funciona en cualquier sistema que la tenga. Referencia: Java 21.

## Índice

- [Compilar y ejecutar](#compilar-y-ejecutar)
- [Variables y tipos](#variables-y-tipos)
- [Operadores](#operadores)
- [Strings](#strings)
- [Entrada y salida](#entrada-y-salida)
- [Condicionales](#condicionales)
- [Bucles](#bucles)
- [Excepciones](#excepciones)
- [Arrays](#arrays)
- [Métodos](#métodos)
- [Programación orientada a objetos](#programación-orientada-a-objetos)
- [Genéricos](#genéricos)
- [Colecciones](#colecciones)
- [Lambdas e interfaces funcionales](#lambdas-e-interfaces-funcionales)
- [Streams](#streams)
- [Optional](#optional)
- [Fechas](#fechas)
- [Archivos](#archivos)
- [Concurrencia](#concurrencia)

## Compilar y ejecutar

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hola");
    }
}
```

```bash
javac Main.java              # compila y genera Main.class
java Main                    # ejecuta la clase
java Main.java               # compila y ejecuta en un paso
java -jar app.jar            # ejecuta un .jar
jshell                       # consola interactiva
```

| Sigla | Qué es |
|---|---|
| JVM | Máquina virtual que ejecuta el bytecode |
| JRE | JVM y librerías para ejecutar |
| JDK | JRE, compilador y herramientas de desarrollo |

## Variables y tipos

### Tipos primitivos

Guardan el valor directamente y no admiten `null`.

| Tipo | Tamaño | Rango | Valor por defecto | Ejemplo |
|---|---|---|---|---|
| `byte` | 8 bits | -128 a 127 | `0` | `byte b = 100;` |
| `short` | 16 bits | -32.768 a 32.767 | `0` | `short s = 1000;` |
| `int` | 32 bits | ±2.147 millones aprox. | `0` | `int n = 42;` |
| `long` | 64 bits | ±9,2 × 10^18 aprox. | `0L` | `long l = 42L;` |
| `float` | 32 bits | 6-7 cifras significativas | `0.0f` | `float f = 1.5f;` |
| `double` | 64 bits | 15-16 cifras significativas | `0.0` | `double d = 1.5;` |
| `char` | 16 bits | Una unidad UTF-16 | `'\u0000'` | `char c = 'a';` |
| `boolean` | Depende de la JVM | `true` o `false` | `false` | `boolean ok = true;` |

Los valores por defecto se aplican a los atributos y a los arrays. Las variables locales deben inicializarse antes de usarse.

### Tipos de referencia

Guardan una referencia a un objeto y pueden ser `null`: `String`, arrays, clases, interfaces, enums y records.

Cada primitivo tiene una clase envoltorio (*wrapper*), necesaria en las colecciones: `Byte`, `Short`, `Integer`, `Long`, `Float`, `Double`, `Character` y `Boolean`.

```java
Integer envuelto = 5;           // autoboxing: int a Integer
int primitivo = envuelto;       // unboxing: Integer a int
```

Para importes exactos se usa `BigDecimal`:

```java
import java.math.BigDecimal;

BigDecimal precio = new BigDecimal("19.99");
BigDecimal conIva = precio.multiply(new BigDecimal("1.21"));
```

### Clases de variables

| Clase | Dónde se declara | Vida |
|---|---|---|
| Local | Dentro de un método o bloque | Mientras se ejecuta el bloque |
| Parámetro | En la firma del método | Durante la llamada |
| De instancia | En la clase | La del objeto |
| Estática | En la clase, con `static` | La de la clase, compartida por todos los objetos |

```java
final int MAXIMO = 10;          // constante: no se puede reasignar
var ciudad = "Badajoz";         // tipo inferido, solo en variables locales
int a = 1, b = 2;               // varias en una línea
```

### Literales

```java
int decimal = 1_000_000;        // los guiones bajos facilitan la lectura
int hexadecimal = 0xFF;
int octal = 017;
int binario = 0b1010;
double cientifico = 1.5e3;      // 1500.0
```

### Conversiones

```java
double ancho = 5;                       // implícita: de menor a mayor
int trunc = (int) 3.99;                 // explícita: 3, no redondea
long redondeado = Math.round(3.99);     // 4

int numero = Integer.parseInt("42");
double dec = Double.parseDouble("3.5");
String texto = String.valueOf(42);
```

## Operadores

### Aritméticos

| Operador | Operación | Ejemplo | Resultado |
|---|---|---|---|
| `+` | Suma o concatenación | `5 + 2` | `7` |
| `-` | Resta | `5 - 2` | `3` |
| `*` | Multiplicación | `5 * 2` | `10` |
| `/` | División | `5 / 2` | `2` (entera) |
| `%` | Resto | `5 % 2` | `1` |
| `++` | Incremento | `i++` | Usa y luego suma |
| `--` | Decremento | `--i` | Resta y luego usa |

### Asignación

`=`, `+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `|=`, `^=`, `<<=`, `>>=` y `>>>=`. Por ejemplo, `x += 3` equivale a `x = x + 3`.

### Comparación

`==`, `!=`, `>`, `<`, `>=` y `<=`. En objetos, `==` compara referencias; para comparar el contenido se usa `equals()`.

### Lógicos

| Operador | Significado | Detalle |
|---|---|---|
| `&&` | Y | No evalúa el segundo si el primero es falso |
| `\|\|` | O | No evalúa el segundo si el primero es verdadero |
| `!` | No | Invierte el valor |

### De bits

| Operador | Operación | Ejemplo | Resultado |
|---|---|---|---|
| `&` | AND | `5 & 3` | `1` |
| `\|` | OR | `5 \| 3` | `7` |
| `^` | XOR | `5 ^ 3` | `6` |
| `~` | NOT | `~5` | `-6` |
| `<<` | Desplazamiento a la izquierda | `5 << 1` | `10` |
| `>>` | Desplazamiento a la derecha con signo | `-8 >> 1` | `-4` |
| `>>>` | Desplazamiento a la derecha sin signo | `8 >>> 1` | `4` |

### Otros

```java
int edad = 20;
String tipo = edad >= 18 ? "adulto" : "menor";     // ternario

Object obj = "hola";
if (obj instanceof String s) {                     // comprueba y convierte
    System.out.println(s.length());
}
```

**Precedencia, de mayor a menor:** `++ --` y `!`, luego `* / %`, `+ -`, desplazamientos, `< > <= >= instanceof`, `== !=`, `&`, `^`, `|`, `&&`, `||`, ternario y asignación.

## Strings

Son inmutables: cada método devuelve un String nuevo.

```java
String frase = "Hola Mundo";
```

| Método | Resultado |
|---|---|
| `frase.length()` | `10` |
| `frase.charAt(0)` | `'H'` |
| `frase.substring(0, 4)` | `"Hola"` |
| `frase.indexOf("Mundo")` | `5` |
| `frase.contains("Hola")` | `true` |
| `frase.startsWith("Ho")` / `endsWith("do")` | `true` |
| `frase.toUpperCase()` / `toLowerCase()` | `"HOLA MUNDO"` / `"hola mundo"` |
| `frase.replace("Hola", "Adiós")` | `"Adiós Mundo"` |
| `frase.split(" ")` | `["Hola", "Mundo"]` |
| `frase.equals("hola mundo")` | `false` |
| `frase.equalsIgnoreCase("hola mundo")` | `true` |
| `frase.compareTo("Casa")` | Positivo: va después en orden alfabético |
| `" a ".strip()` | `"a"` |
| `"  ".isBlank()` / `"".isEmpty()` | `true` |
| `"ab".repeat(2)` | `"abab"` |
| `String.join("-", "a", "b")` | `"a-b"` |

```java
String formato = String.format("%s tiene %d años y %.2f euros", "Ana", 20, 15.5);

String bloque = """
        {"nombre": "Ana"}
        """;

StringBuilder sb = new StringBuilder();     // mutable, para construir textos
sb.append("a").append("b").insert(0, "x").reverse();
String resultado = sb.toString();           // "bax"
```

## Entrada y salida

```java
import java.util.Scanner;

System.out.println("Con salto de línea");
System.out.print("Sin salto");
System.out.printf("%d - %s%n", 1, "Ana");
System.err.println("Salida de error");

Scanner sc = new Scanner("Ana\n20\n");      // new Scanner(System.in) para el teclado
String leido = sc.nextLine();
int anios = Integer.parseInt(sc.nextLine());
```

## Condicionales

### if, else if, else

```java
int nota = 7;
if (nota >= 9) {
    System.out.println("Sobresaliente");
} else if (nota >= 5) {
    System.out.println("Aprobado");
} else {
    System.out.println("Suspenso");
}
```

### switch clásico

```java
int opcion = 2;
switch (opcion) {
    case 1:
        System.out.println("Uno");
        break;                  // sin break continúa en el siguiente case
    case 2:
    case 3:
        System.out.println("Dos o tres");
        break;
    default:
        System.out.println("Otro");
}
```

### switch como expresión

```java
int dia = 6;
String tipoDia = switch (dia) {
    case 1, 2, 3, 4, 5 -> "Laborable";
    case 6, 7 -> "Fin de semana";
    default -> {
        String mensaje = "Día no válido: " + dia;
        yield mensaje;          // devuelve el valor desde un bloque
    }
};
```

### switch con patrones

```java
Object valor = 42;
String descripcion = switch (valor) {
    case null -> "nulo";
    case Integer i when i > 10 -> "entero grande";
    case Integer i -> "entero";
    case String s -> "texto de " + s.length();
    default -> "otro";
};
```

## Bucles

### for

```java
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}

for (int i = 0, j = 10; i < j; i++, j--) {
    System.out.println(i + " " + j);
}
```

### for-each

```java
String[] nombres = {"Ana", "Luis"};
for (String nombre : nombres) {
    System.out.println(nombre);
}
```

### while

Comprueba la condición antes de cada vuelta.

```java
int contador = 0;
while (contador < 3) {
    contador++;
}
```

### do-while

Se ejecuta al menos una vez.

```java
int intentos = 0;
do {
    intentos++;
} while (intentos < 3);
```

### forEach con lambda

```java
java.util.List.of("a", "b").forEach(letra -> System.out.println(letra));
```

### break, continue y etiquetas

```java
exterior:
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) continue;           // salta a la siguiente vuelta
        if (i == 2) break exterior;     // sale de los dos bucles
        System.out.println(i + "," + j);
    }
}
```

## Excepciones

```text
Throwable
├── Error                     fallos graves de la JVM, no se capturan
└── Exception                 checked: obliga a tratarla o declararla
    └── RuntimeException      unchecked: no obliga
```

| Checked | Unchecked |
|---|---|
| `IOException` | `NullPointerException` |
| `SQLException` | `IllegalArgumentException` |
| `ClassNotFoundException` | `ArrayIndexOutOfBoundsException` |
| `InterruptedException` | `NumberFormatException`, `ArithmeticException` |

```java
try {
    int n = Integer.parseInt("abc");
} catch (NumberFormatException e) {
    System.err.println("No es un número: " + e.getMessage());
} catch (NullPointerException | IllegalStateException e) {   // varias a la vez
    System.err.println("Otro fallo");
} finally {
    System.out.println("Se ejecuta siempre");
}
```

**try-with-resources** cierra el recurso automáticamente:

```java
import java.io.*;

try (BufferedReader lector = new BufferedReader(new FileReader("datos.txt"))) {
    System.out.println(lector.readLine());
} catch (IOException e) {
    System.err.println(e.getMessage());
}
```

**Lanzar y crear excepciones.** `throw` lanza una excepción y `throws` declara que el método puede lanzarla.

```java
public class SaldoException extends Exception {
    public SaldoException(String mensaje) { super(mensaje); }
}

public class Cajero {
    public double retirar(double saldo, double importe) throws SaldoException {
        if (importe <= 0) throw new IllegalArgumentException("Importe no válido");
        if (importe > saldo) throw new SaldoException("Saldo insuficiente");
        return saldo - importe;
    }
}
```

## Arrays

Tienen tamaño fijo y elementos del mismo tipo. El primer índice es 0.

```java
int[] vacio = new int[3];               // {0, 0, 0}
int[] nums = {3, 1, 2};
nums[0] = 10;
int tamano = nums.length;               // sin paréntesis

int[][] matriz = {{1, 2, 3}, {4, 5, 6}};
int celda = matriz[1][2];               // 6
for (int[] fila : matriz) {
    for (int n : fila) System.out.print(n + " ");
}
```

La clase `Arrays` reúne las operaciones habituales:

```java
import java.util.Arrays;

int[] datos = {3, 1, 2};
Arrays.sort(datos);                             // {1, 2, 3}
Arrays.toString(datos);                         // "[1, 2, 3]"
Arrays.binarySearch(datos, 2);                  // 1, exige que esté ordenado
int[] copia = Arrays.copyOf(datos, 5);          // {1, 2, 3, 0, 0}
int[] tramo = Arrays.copyOfRange(datos, 0, 2);  // {1, 2}
Arrays.equals(datos, tramo);                    // false
Arrays.fill(copia, 7);
int suma = Arrays.stream(datos).sum();          // 6
```

## Métodos

```java
public class Calculadora {
    public static int sumar(int a, int b) { return a + b; }

    // Sobrecarga: mismo nombre y distintos parámetros
    public static double sumar(double a, double b) { return a + b; }

    // Varargs: número variable de argumentos
    public static int total(int... numeros) {
        int suma = 0;
        for (int n : numeros) suma += n;
        return suma;
    }

    // Recursividad
    public static long factorial(int n) {
        return n <= 1 ? 1 : n * factorial(n - 1);
    }
}
```

Java pasa siempre los parámetros por valor. En los objetos se copia la referencia, por lo que el método puede modificar el objeto, pero no sustituirlo.

## Programación orientada a objetos

### Clases y objetos

```java
public class Cuenta {
    private static int totalCuentas = 0;        // compartido por todos los objetos
    private final String titular;
    private double saldo;

    public Cuenta(String titular, double saldo) {
        this.titular = titular;                 // this: el objeto actual
        this.saldo = saldo;
        totalCuentas++;
    }

    public Cuenta(String titular) {
        this(titular, 0);                       // llama al otro constructor
    }

    public String getTitular() { return titular; }
    public double getSaldo() { return saldo; }

    public void ingresar(double importe) {
        if (importe <= 0) throw new IllegalArgumentException("Importe no válido");
        saldo += importe;
    }

    public static int getTotalCuentas() { return totalCuentas; }
}

Cuenta cuenta = new Cuenta("Ana");
cuenta.ingresar(50);
Cuenta.getTotalCuentas();                       // 1
```

### Modificadores de acceso

| Modificador | Clase | Paquete | Subclase | Todos |
|---|---|---|---|---|
| `public` | Sí | Sí | Sí | Sí |
| `protected` | Sí | Sí | Sí | No |
| (ninguno) | Sí | Sí | No | No |
| `private` | Sí | No | No | No |

| Otro modificador | Efecto |
|---|---|
| `static` | Pertenece a la clase, no al objeto |
| `final` | Variable sin reasignar, método sin sobrescribir o clase sin heredar |
| `abstract` | Clase que no se instancia o método sin cuerpo |
| `synchronized` | Un solo hilo a la vez |
| `volatile` | Los cambios son visibles para todos los hilos |
| `transient` | Se excluye de la serialización |

### Los cuatro pilares

| Pilar | Idea |
|---|---|
| Encapsulación | Atributos privados y acceso controlado por métodos |
| Abstracción | Mostrar qué hace un objeto y ocultar cómo |
| Herencia | Una clase reutiliza y amplía otra con `extends` |
| Polimorfismo | Un mismo método actúa según el tipo real del objeto |

### Herencia, clases abstractas y polimorfismo

```java
public abstract class Animal {
    protected final String nombre;

    protected Animal(String nombre) { this.nombre = nombre; }

    public abstract String sonido();                    // sin cuerpo

    public String presentarse() { return nombre + ": " + sonido(); }
}

public class Perro extends Animal {
    public Perro(String nombre) { super(nombre); }      // constructor del padre

    @Override
    public String sonido() { return "Guau"; }
}

public class Gato extends Animal {
    public Gato(String nombre) { super(nombre); }

    @Override
    public String sonido() { return "Miau"; }

    @Override
    public String presentarse() { return super.presentarse() + "!"; }
}

Animal animal = new Gato("Misi");
animal.presentarse();                                   // "Misi: Miau!"
```

Una clase solo hereda de otra, pero puede implementar varias interfaces.

### Interfaces

```java
public interface Volador {
    int ALTURA_MAXIMA = 1000;                           // public static final
    void volar();                                       // public abstract
    default String estado() { return "En el aire"; }    // con implementación
    static Volador simple() { return () -> System.out.println("Vuela"); }
}

public interface Nadador {
    void nadar();
}

public class Pato implements Volador, Nadador {
    @Override public void volar() { System.out.println("Vuela bajo"); }
    @Override public void nadar() { System.out.println("Nada"); }
}
```

| | Clase abstracta | Interfaz |
|---|---|---|
| Atributos | De cualquier tipo | Solo constantes |
| Constructor | Sí | No |
| Cuántas se admiten | Una | Varias |
| Uso | Compartir estado y código | Definir una capacidad |

### Métodos de Object

Todas las clases heredan de `Object`. Si se sobrescribe `equals`, también hay que sobrescribir `hashCode`.

```java
import java.util.Objects;

public class Punto {
    private final int x, y;

    public Punto(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        return o instanceof Punto p && x == p.x && y == p.y;
    }

    @Override
    public int hashCode() { return Objects.hash(x, y); }

    @Override
    public String toString() { return "Punto(" + x + ", " + y + ")"; }
}
```

### Records

Clases de datos inmutables. Generan constructor, accesores, `equals`, `hashCode` y `toString`.

```java
public record Usuario(String nombre, int edad) {
    public Usuario {                                    // validación
        if (edad < 0) throw new IllegalArgumentException("Edad no válida");
    }
}

Usuario ana = new Usuario("Ana", 20);
ana.nombre();                                           // "Ana"
```

### Enums

```java
public enum Estado {
    ACTIVO("Activo"), INACTIVO("Inactivo");

    private final String etiqueta;

    Estado(String etiqueta) { this.etiqueta = etiqueta; }

    public String getEtiqueta() { return etiqueta; }
}

Estado estado = Estado.valueOf("ACTIVO");
estado.name();                                          // "ACTIVO"
estado.ordinal();                                       // 0
Estado[] todos = Estado.values();
```

### Clases selladas

Limitan qué clases pueden heredar. El `switch` puede comprobar que se cubren todos los casos.

```java
public class Figuras {
    sealed interface Figura permits Circulo, Cuadrado { }
    record Circulo(double radio) implements Figura { }
    record Cuadrado(double lado) implements Figura { }

    static double area(Figura f) {
        return switch (f) {
            case Circulo c -> Math.PI * c.radio() * c.radio();
            case Cuadrado c -> c.lado() * c.lado();
        };
    }
}
```

### Clases internas

| Tipo | Característica |
|---|---|
| Interna | Accede a los miembros del objeto exterior |
| Estática anidada | No necesita un objeto exterior |
| Local | Se declara dentro de un método |
| Anónima | Se declara y se instancia a la vez, sin nombre |

```java
Runnable tarea = new Runnable() {
    @Override
    public void run() { System.out.println("Clase anónima"); }
};
```

## Genéricos

Permiten escribir código para distintos tipos con comprobación al compilar.

```java
public class Caja<T> {
    private T contenido;
    public void guardar(T valor) { contenido = valor; }
    public T sacar() { return contenido; }
}

public class Utilidades {
    public static <T extends Comparable<T>> T mayor(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }

    public static double sumar(java.util.List<? extends Number> lista) {
        double total = 0;
        for (Number n : lista) total += n.doubleValue();
        return total;
    }
}
```

`? extends T` sirve para leer de una colección y `? super T` para escribir en ella.

## Colecciones

```text
Iterable
└── Collection
    ├── List     ArrayList, LinkedList
    ├── Set      HashSet, LinkedHashSet, TreeSet
    └── Queue    PriorityQueue
        └── Deque    ArrayDeque, LinkedList

Map              HashMap, LinkedHashMap, TreeMap   (no hereda de Collection)
```

| Clase | Orden | Duplicados | Uso |
|---|---|---|---|
| `ArrayList` | Inserción | Sí | Lista de uso general, acceso rápido por índice |
| `LinkedList` | Inserción | Sí | Inserciones y borrados en los extremos |
| `HashSet` | Ninguno | No | Comprobar existencia con rapidez |
| `LinkedHashSet` | Inserción | No | Sin duplicados y con orden de inserción |
| `TreeSet` | Ordenado | No | Elementos siempre ordenados |
| `HashMap` | Ninguno | Claves únicas | Clave y valor de uso general |
| `LinkedHashMap` | Inserción | Claves únicas | Mapa con orden de inserción |
| `TreeMap` | Por clave | Claves únicas | Mapa ordenado |
| `ArrayDeque` | Por extremos | Sí | Pilas y colas |
| `PriorityQueue` | Por prioridad | Sí | Sacar siempre el menor |

### List

```java
import java.util.*;

List<String> lista = new ArrayList<>();
lista.add("b");
lista.add(0, "a");                  // en una posición
lista.addAll(List.of("c", "d"));
lista.get(0);                       // "a"
lista.set(1, "z");                  // sustituir
lista.remove("c");                  // por valor
lista.remove(0);                    // por índice
lista.contains("z");                // true
lista.indexOf("z");                 // 0
lista.size();                       // 2
lista.isEmpty();                    // false
lista.removeIf(s -> s.equals("d"));
lista.sort(Comparator.naturalOrder());

List<String> inmutable = List.of("a", "b");
```

### Set

```java
Set<Integer> pares = new HashSet<>(List.of(2, 4, 6));
pares.add(2);                       // false: ya estaba
Set<Integer> otros = Set.of(4, 6, 8);

Set<Integer> union = new HashSet<>(pares);
union.addAll(otros);                // unión
Set<Integer> comunes = new HashSet<>(pares);
comunes.retainAll(otros);           // intersección: 4 y 6
Set<Integer> resta = new HashSet<>(pares);
resta.removeAll(otros);             // diferencia: 2
```

### Map

```java
Map<String, Integer> stock = new HashMap<>();
stock.put("agua", 5);
stock.putIfAbsent("vino", 2);
stock.get("agua");                          // 5
stock.getOrDefault("ron", 0);               // 0
stock.merge("agua", 3, Integer::sum);       // 8
stock.computeIfAbsent("ron", k -> 1);
stock.containsKey("vino");                  // true
stock.remove("vino");

for (Map.Entry<String, Integer> e : stock.entrySet()) {
    System.out.println(e.getKey() + ": " + e.getValue());
}
stock.keySet();
stock.values();
stock.forEach((k, v) -> System.out.println(k + "=" + v));
```

### Colas y pilas

```java
Deque<String> pila = new ArrayDeque<>();        // último en entrar, primero en salir
pila.push("a");
pila.push("b");
pila.peek();                                    // "b", sin sacarlo
pila.pop();                                     // "b"

Queue<String> cola = new ArrayDeque<>();        // primero en entrar, primero en salir
cola.offer("a");
cola.poll();                                    // "a"; null si está vacía

Queue<Integer> prioridad = new PriorityQueue<>(Comparator.reverseOrder());
prioridad.addAll(List.of(1, 3, 2));
prioridad.poll();                               // 3
```

### Iterator y Collections

```java
List<Integer> valores = new ArrayList<>(List.of(3, 1, 2));

Iterator<Integer> it = valores.iterator();
while (it.hasNext()) {
    if (it.next() == 1) it.remove();            // borrado seguro al recorrer
}

Collections.sort(valores);
Collections.reverse(valores);
Collections.shuffle(valores);
Collections.max(valores);
Collections.frequency(valores, 3);
List<Integer> soloLectura = Collections.unmodifiableList(valores);
```

### Ordenar objetos

`Comparable` define el orden natural dentro de la clase. `Comparator` define órdenes externos.

```java
record Persona(String nombre, int edad) implements Comparable<Persona> {
    @Override
    public int compareTo(Persona otra) { return Integer.compare(edad, otra.edad); }
}

List<Persona> personas = new ArrayList<>(List.of(new Persona("Luis", 30), new Persona("Ana", 20)));
Collections.sort(personas);                                     // por edad
personas.sort(Comparator.comparing(Persona::nombre));           // por nombre
personas.sort(Comparator.comparingInt(Persona::edad).reversed()
        .thenComparing(Persona::nombre));
```

## Lambdas e interfaces funcionales

Una interfaz funcional tiene un único método abstracto y se puede implementar con una lambda.

| Interfaz | Método | Recibe | Devuelve |
|---|---|---|---|
| `Predicate<T>` | `test` | `T` | `boolean` |
| `Function<T, R>` | `apply` | `T` | `R` |
| `BiFunction<T, U, R>` | `apply` | `T` y `U` | `R` |
| `Consumer<T>` | `accept` | `T` | Nada |
| `Supplier<T>` | `get` | Nada | `T` |
| `UnaryOperator<T>` | `apply` | `T` | `T` |
| `Runnable` | `run` | Nada | Nada |

```java
import java.util.function.*;

Predicate<Integer> esPar = n -> n % 2 == 0;
Function<String, Integer> longitud = String::length;    // referencia a método
Supplier<List<String>> nuevaLista = ArrayList::new;     // referencia a constructor
BiFunction<Integer, Integer, Integer> producto = (x, y) -> x * y;

esPar.and(n -> n > 10).test(12);                        // true
longitud.andThen(n -> n * 2).apply("hola");             // 8
```

## Streams

Procesan datos en cadena: un origen, operaciones intermedias y una operación final. No modifican el origen y solo se consumen una vez.

| Intermedias | Finales |
|---|---|
| `filter`, `map`, `flatMap` | `toList`, `collect`, `forEach` |
| `sorted`, `distinct` | `reduce`, `count`, `min`, `max` |
| `limit`, `skip`, `peek` | `anyMatch`, `allMatch`, `noneMatch` |
| `takeWhile`, `dropWhile` | `findFirst`, `findAny` |

```java
import java.util.stream.*;

List<Persona> gente = List.of(new Persona("Ana", 20), new Persona("Luis", 15), new Persona("Eva", 30));

List<String> adultos = gente.stream()
        .filter(p -> p.edad() >= 18)
        .map(Persona::nombre)
        .sorted()
        .toList();                                              // [Ana, Eva]

int sumaEdades = gente.stream().mapToInt(Persona::edad).sum();
double media = gente.stream().mapToInt(Persona::edad).average().orElse(0);
int productoTotal = Stream.of(1, 2, 3).reduce(1, (x, y) -> x * y);

Map<Boolean, List<Persona>> partes = gente.stream()
        .collect(Collectors.partitioningBy(p -> p.edad() >= 18));
Map<Integer, Long> porLongitud = gente.stream()
        .collect(Collectors.groupingBy(p -> p.nombre().length(), Collectors.counting()));
String unidos = gente.stream().map(Persona::nombre).collect(Collectors.joining(", "));

IntStream.rangeClosed(1, 3).forEach(System.out::println);
```

## Optional

Representa un valor que puede no existir y evita trabajar con `null`.

```java
Optional<String> op = Optional.of("Ana");
Optional<String> vacio = Optional.empty();
Optional<String> quiza = Optional.ofNullable(null);

op.isPresent();                                 // true
op.map(String::toUpperCase).orElse("Nadie");    // "ANA"
vacio.orElseGet(() -> "Calculado");
op.ifPresentOrElse(System.out::println, () -> System.out.println("Vacío"));
op.orElseThrow(() -> new IllegalStateException("No existe"));
```

## Fechas

```java
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

LocalDate hoy = LocalDate.now();
LocalDate fecha = LocalDate.of(2026, 1, 31);
LocalDateTime ahora = LocalDateTime.now();
ZonedDateTime conZona = ZonedDateTime.now(ZoneId.of("Europe/Madrid"));
Instant instante = Instant.now();

fecha.plusMonths(1);                                    // 2026-02-28
fecha.isBefore(hoy);
ChronoUnit.DAYS.between(fecha, fecha.plusWeeks(2));     // 14
Duration.ofMinutes(90).toHours();                       // 1

DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy");
fecha.format(fmt);                                      // "31/01/2026"
LocalDate.parse("31/01/2026", fmt);
```

## Archivos

```java
import java.nio.file.*;

Path ruta = Files.createTempFile("ejemplo", ".txt");
Files.writeString(ruta, "línea 1\nlínea 2\n");
Files.writeString(ruta, "línea 3\n", StandardOpenOption.APPEND);
String contenido = Files.readString(ruta);
List<String> lineas = Files.readAllLines(ruta);
Files.exists(ruta);
Files.size(ruta);
Files.deleteIfExists(ruta);
```

## Concurrencia

```java
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

Thread hilo = new Thread(() -> System.out.println("En otro hilo"));
hilo.start();
hilo.join();                                            // espera a que termine

try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
    Future<Integer> futuro = pool.submit(() -> 21 * 2);
    System.out.println(futuro.get());                   // 42
}

CompletableFuture<Integer> asincrono = CompletableFuture
        .supplyAsync(() -> 10)
        .thenApply(n -> n * 2);
asincrono.join();                                       // 20

AtomicInteger seguro = new AtomicInteger();             // contador entre hilos
seguro.incrementAndGet();
Map<String, Integer> mapaSeguro = new ConcurrentHashMap<>();
```
