<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/spring-boot.svg" alt="Spring Boot" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | **Spring Boot** · [Angular](../angular/README.md) · [Laravel](../laravel/README.md) |
| Bases de datos | [MySQL](../../bases-de-datos/mysql/README.md) · [PostgreSQL](../../bases-de-datos/postgresql/README.md) |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [Java](../../lenguajes/java/README.md)
<!-- cabecera:fin -->

Framework de Java para crear aplicaciones y API REST con poca configuración. Incluye servidor embebido y autoconfiguración. Referencia: Spring Boot 4, que requiere Java 17 o superior.

## Índice

- [Cómo funciona](#cómo-funciona)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Anotaciones principales](#anotaciones-principales)
- [Crear un proyecto](#crear-un-proyecto)
- [Estructura por capas](#estructura-por-capas)
- [Inyección de dependencias](#inyección-de-dependencias)
- [Configuración](#configuración)
- [Entidad y repositorio](#entidad-y-repositorio)
- [DTO y validación](#dto-y-validación)
- [Servicio](#servicio)
- [Controlador](#controlador)
- [Gestión de errores](#gestión-de-errores)
- [Seguridad](#seguridad)
- [Tests](#tests)

## Cómo funciona

Spring Boot se apoya en Spring Framework y añade configuración automática. Se basa en cuatro ideas:

| Idea | En qué consiste |
|---|---|
| Inversión de control (IoC) | El contenedor (`ApplicationContext`) crea y conecta los objetos, no el programador |
| Inyección de dependencias | Cada clase recibe lo que necesita por el constructor |
| Autoconfiguración | Configura la aplicación según las librerías presentes. Con el driver de PostgreSQL y JPA, por ejemplo, prepara la conexión |
| Programación orientada a aspectos (AOP) | Añade comportamiento alrededor de los métodos, como `@Transactional`, mediante objetos intermediarios (*proxies*) |

**Arranque de la aplicación:**

1. `main` llama a `SpringApplication.run`.
2. Se lee la configuración y se activan los perfiles.
3. Se buscan componentes en el paquete principal y sus subpaquetes.
4. Se aplica la autoconfiguración.
5. Se crean los beans y se inyectan sus dependencias.
6. Arranca el servidor embebido (Tomcat por defecto).

**Recorrido de una petición:**

```text
Cliente
  → Filtros (Spring Security)
  → DispatcherServlet          recibe todas las peticiones
  → Controller                 convierte el JSON y valida
  → Service                    aplica la lógica y abre la transacción
  → Repository                 consulta la base de datos
  → Service → Controller       convierte el resultado a DTO
  → Jackson                    genera el JSON de respuesta
Cliente
```

**Ámbitos de un bean:** `singleton` (uno por aplicación, por defecto), `prototype` (uno nuevo cada vez), `request` y `session`. Como los singleton se comparten entre peticiones, no deben guardar estado del usuario.

## Estructura del proyecto

```text
tienda/
├── pom.xml                          dependencias y compilación
├── mvnw                             Maven sin instalación previa
└── src/
    ├── main/
    │   ├── java/com/ejemplo/tienda/
    │   │   ├── TiendaApplication.java
    │   │   ├── config/              seguridad, CORS y beans propios
    │   │   ├── controller/          rutas de la API
    │   │   ├── service/             lógica de negocio
    │   │   ├── repository/          acceso a datos
    │   │   ├── model/               entidades
    │   │   ├── dto/                 datos de entrada y salida
    │   │   └── exception/           errores propios y su gestión
    │   └── resources/
    │       ├── application.yaml
    │       ├── db/migration/        migraciones de Flyway
    │       └── static/              archivos públicos
    └── test/java/                   tests
```

En proyectos grandes suele organizarse por funcionalidad: un paquete `producto` con su controlador, servicio y repositorio, otro `pedido`, y así sucesivamente.

## Anotaciones principales

| Anotación | Uso |
|---|---|
| `@SpringBootApplication` | Clase principal |
| `@Component`, `@Service`, `@Repository` | Registran una clase como bean |
| `@Configuration` y `@Bean` | Registran beans mediante métodos |
| `@RestController` | Controlador que devuelve datos |
| `@RequestMapping` | Ruta base |
| `@GetMapping`, `@PostMapping`, `@PutMapping`, `@PatchMapping`, `@DeleteMapping` | Una ruta por método HTTP |
| `@Value("${clave}")` | Lee un valor de configuración |
| `@ConfigurationProperties` | Agrupa valores en una clase |
| `@Profile("dev")` | Activa un bean solo en un perfil |
| `@Transactional` | Ejecuta el método en una transacción |
| `@Scheduled` | Tarea periódica, requiere `@EnableScheduling` |
| `@Async` | Ejecución en otro hilo, requiere `@EnableAsync` |
| `@Cacheable` | Guarda el resultado, requiere `@EnableCaching` |
| `@OneToMany`, `@ManyToOne`, `@OneToOne`, `@ManyToMany` | Relaciones entre entidades |

## Crear un proyecto

Se genera en [start.spring.io](https://start.spring.io). Dependencias habituales para una API: Spring Web, Spring Data JPA, Validation, Spring Security y el driver de la base de datos.

```bash
./mvnw spring-boot:run       # ejecutar
./mvnw test                  # lanzar los tests
./mvnw clean package         # generar el .jar en target/
```

```java
@SpringBootApplication
public class TiendaApplication {
    public static void main(String[] args) {
        SpringApplication.run(TiendaApplication.class, args);
    }
}
```

## Estructura por capas

```text
Petición → Controller → Service → Repository → Base de datos
```

| Capa | Responsabilidad | Anotación |
|---|---|---|
| Controller | Recibir la petición y devolver la respuesta | `@RestController` |
| Service | Lógica de negocio | `@Service` |
| Repository | Acceso a datos | Interfaz de Spring Data |
| Entity | Representar una tabla | `@Entity` |
| DTO | Datos que entran y salen de la API | `record` |

## Inyección de dependencias

Spring crea los objetos (*beans*) y los entrega a quien los necesita. Lo recomendable es recibirlos por constructor: permite campos `final` y facilita los tests.

```java
@Service
public class PedidoService {
    private final ProductoService productos;

    public PedidoService(ProductoService productos) {
        this.productos = productos;
    }
}
```

Para registrar un objeto de una librería externa:

```java
@Configuration
public class AppConfig {
    @Bean
    public Clock clock() {
        return Clock.systemUTC();
    }
}
```

## Configuración

`src/main/resources/application.yaml`:

```yaml
spring:
  datasource:
    url: ${DB_URL:jdbc:postgresql://localhost:5432/tienda}
    username: ${DB_USER}
    password: ${DB_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: validate
    open-in-view: false

server:
  port: 8080
```

| `ddl-auto` | Efecto |
|---|---|
| `validate` | Comprueba que las tablas coinciden con las entidades |
| `update` | Modifica las tablas, solo para desarrollo |
| `create-drop` | Crea al arrancar y borra al parar, para pruebas |

En producción, los cambios de esquema se gestionan con migraciones, por ejemplo con Flyway.

**Perfiles:** `application-dev.yaml` y `application-prod.yaml` se activan con `SPRING_PROFILES_ACTIVE=dev`.

## Entidad y repositorio

```java
@Entity
@Table(name = "productos")
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal precio;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "categoria_id")
    private Categoria categoria;

    protected Producto() { }             // lo exige JPA

    public Producto(String nombre, BigDecimal precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public Long getId() { return id; }
    public String getNombre() { return nombre; }
    public BigDecimal getPrecio() { return precio; }
}
```

```java
public interface ProductoRepository extends JpaRepository<Producto, Long> {

    // Consulta deducida del nombre del método
    List<Producto> findByNombreContainingIgnoreCase(String texto);

    // Consulta explícita en JPQL
    @Query("select p from Producto p join fetch p.categoria where p.precio < :max")
    List<Producto> buscarBaratos(@Param("max") BigDecimal max);
}
```

`JpaRepository` ya incluye `findAll`, `findById`, `save`, `deleteById` y paginación.

## DTO y validación

```java
public record ProductoRequest(
        @NotBlank @Size(max = 100) String nombre,
        @NotNull @Positive BigDecimal precio
) { }

public record ProductoResponse(Long id, String nombre, BigDecimal precio) {
    public static ProductoResponse de(Producto p) {
        return new ProductoResponse(p.getId(), p.getNombre(), p.getPrecio());
    }
}
```

## Servicio

```java
@Service
@Transactional(readOnly = true)
public class ProductoService {
    private final ProductoRepository repo;

    public ProductoService(ProductoRepository repo) {
        this.repo = repo;
    }

    public List<ProductoResponse> listar() {
        return repo.findAll().stream().map(ProductoResponse::de).toList();
    }

    public ProductoResponse obtener(Long id) {
        return repo.findById(id)
                .map(ProductoResponse::de)
                .orElseThrow(() -> new NoEncontradoException("Producto " + id + " no encontrado"));
    }

    @Transactional
    public ProductoResponse crear(ProductoRequest req) {
        return ProductoResponse.de(repo.save(new Producto(req.nombre(), req.precio())));
    }
}
```

`@Transactional` deshace los cambios si se lanza una excepción unchecked. Con las checked no lo hace, salvo que se indique `rollbackFor`.

## Controlador

```java
@RestController
@RequestMapping("/api/productos")
public class ProductoController {
    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping
    public List<ProductoResponse> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public ProductoResponse obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PostMapping
    public ResponseEntity<ProductoResponse> crear(@Valid @RequestBody ProductoRequest req) {
        ProductoResponse creado = service.crear(req);
        return ResponseEntity.created(URI.create("/api/productos/" + creado.id())).body(creado);
    }
}
```

| Anotación | Origen del dato |
|---|---|
| `@PathVariable` | La ruta: `/productos/5` |
| `@RequestParam` | La query: `/productos?pagina=2` |
| `@RequestBody` | El cuerpo JSON |
| `@RequestHeader` | Una cabecera |

## Gestión de errores

```java
public class NoEncontradoException extends RuntimeException {
    public NoEncontradoException(String mensaje) { super(mensaje); }
}

@RestControllerAdvice
public class ErrorHandler {

    @ExceptionHandler(NoEncontradoException.class)
    public ProblemDetail noEncontrado(NoEncontradoException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail validacion(MethodArgumentNotValidException e) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        pd.setProperty("errores", e.getBindingResult().getFieldErrors().stream()
                .map(f -> f.getField() + ": " + f.getDefaultMessage())
                .toList());
        return pd;
    }
}
```

## Seguridad

Al añadir Spring Security, todas las rutas quedan protegidas por defecto. Configuración mínima:

```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.GET, "/api/productos/**").permitAll()
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .anyRequest().authenticated())
                .httpBasic(Customizer.withDefaults())
                .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }
}
```

> [!IMPORTANT]
> La protección CSRF viene activada. Solo debe desactivarse en API que no se autentiquen mediante cookies, por ejemplo con un token en la cabecera `Authorization`.

## Tests

```java
@ExtendWith(MockitoExtension.class)
class ProductoServiceTest {
    @Mock ProductoRepository repo;
    @InjectMocks ProductoService service;

    @Test
    void lanzaErrorSiNoExiste() {
        when(repo.findById(1L)).thenReturn(Optional.empty());

        assertThrows(NoEncontradoException.class, () -> service.obtener(1L));
    }
}
```

`@SpringBootTest` levanta la aplicación completa: es más lento y se reserva para tests de integración.
