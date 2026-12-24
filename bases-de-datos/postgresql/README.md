<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/postgresql.svg" alt="PostgreSQL" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | [MySQL](../mysql/README.md) · **PostgreSQL** |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [MySQL](../mysql/README.md)
<!-- cabecera:fin -->

Base de datos relacional muy fiel al estándar SQL, con tipos avanzados y extensiones. El SQL común (CRUD, joins, agrupaciones) está en [MySQL](../mysql/README.md); aquí va lo propio de Postgres.

## Índice

- [Conexión y psql](#conexión-y-psql)
- [Diferencias con MySQL](#diferencias-con-mysql)
- [Crear tablas](#crear-tablas)
- [RETURNING y upsert](#returning-y-upsert)
- [JSONB](#jsonb)
- [Funciones de ventana](#funciones-de-ventana)
- [Índices](#índices)
- [Usuarios y permisos](#usuarios-y-permisos)
- [Backups](#backups)

## Conexión y psql

```bash
psql -h localhost -p 5432 -U app -d tienda
sudo -u postgres psql               # como administrador en Linux
```

| Comando | Qué hace |
|---|---|
| `\l` | Lista las bases de datos |
| `\c tienda` | Cambia de base de datos |
| `\dt` | Lista las tablas |
| `\d usuarios` | Describe una tabla |
| `\du` | Lista los roles |
| `\x` | Alterna la vista vertical |
| `\i archivo.sql` | Ejecuta un archivo |
| `\q` | Sale |

## Diferencias con MySQL

| | MySQL | PostgreSQL |
|---|---|---|
| Puerto | 3306 | 5432 |
| Autoincremental | `AUTO_INCREMENT` | `GENERATED ALWAYS AS IDENTITY` |
| Booleano | `TINYINT(1)` | `BOOLEAN` real |
| Comillas de identificadores | `` `tabla` `` | `"tabla"` |
| Buscar sin mayúsculas | `LIKE` (según collation) | `ILIKE` |
| Upsert | `ON DUPLICATE KEY UPDATE` | `ON CONFLICT ... DO UPDATE` |
| `CREATE TABLE` en transacción | Hace commit implícito | Se puede deshacer |
| Esquemas | Equivalen a la base de datos | Van dentro de cada base de datos |

## Crear tablas

```sql
CREATE TYPE estado_pedido AS ENUM ('pendiente', 'pagado', 'enviado');

CREATE TABLE usuarios (
    id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email     TEXT NOT NULL UNIQUE,
    nombre    TEXT NOT NULL,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE pedidos (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id BIGINT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    total      NUMERIC(10,2) NOT NULL CHECK (total >= 0),
    estado     estado_pedido NOT NULL DEFAULT 'pendiente',
    etiquetas  TEXT[] NOT NULL DEFAULT '{}',
    datos      JSONB
);
```

`TEXT` y `VARCHAR` rinden igual en Postgres: usa `VARCHAR(n)` solo si necesitas el límite.

## RETURNING y upsert

```sql
-- Devuelve la fila sin tener que consultarla después
INSERT INTO usuarios (email, nombre)
VALUES ('ana@mail.com', 'Ana')
RETURNING id, creado_en;

-- Inserta, o actualiza si el email ya existe
INSERT INTO usuarios (email, nombre)
VALUES ('ana@mail.com', 'Ana María')
ON CONFLICT (email) DO UPDATE SET nombre = EXCLUDED.nombre;
```

## JSONB

```sql
SELECT datos->>'metodo' AS metodo          -- ->> devuelve texto, -> devuelve JSON
FROM pedidos
WHERE datos @> '{"metodo": "tarjeta"}';    -- contiene

UPDATE pedidos
SET datos = jsonb_set(datos, '{metodo}', '"efectivo"')
WHERE datos ? 'metodo';                    -- tiene la clave

CREATE INDEX idx_pedidos_datos ON pedidos USING GIN (datos);
```

Usa `JSONB` antes que `JSON`: se guarda en binario y admite índices GIN.

## Funciones de ventana

Calculan sobre un grupo de filas sin juntarlas en una. MySQL 8 también las tiene.

```sql
SELECT usuario_id,
       total,
       ROW_NUMBER() OVER (PARTITION BY usuario_id ORDER BY total DESC) AS puesto,
       SUM(total)   OVER (PARTITION BY usuario_id) AS total_usuario
FROM pedidos;
```

## Índices

```sql
CREATE INDEX idx_pedidos_usuario ON pedidos(usuario_id);

-- Parcial: solo indexa lo que consultas
CREATE INDEX idx_pendientes ON pedidos(usuario_id) WHERE estado = 'pendiente';

-- Sobre una expresión
CREATE INDEX idx_email_lower ON usuarios(lower(email));

EXPLAIN ANALYZE SELECT * FROM pedidos WHERE usuario_id = 1;
```

- `EXPLAIN ANALYZE` **ejecuta** la consulta de verdad. Cuidado con `UPDATE` y `DELETE`.
- `Seq Scan` recorre toda la tabla. En tablas pequeñas es normal.
- Postgres no crea índices para las claves foráneas: créalos tú.

## Usuarios y permisos

```sql
CREATE ROLE app LOGIN PASSWORD 'cambia_esta_clave';
GRANT CONNECT ON DATABASE tienda TO app;
GRANT USAGE ON SCHEMA public TO app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app;

-- Para las tablas que cree este mismo rol más adelante
ALTER DEFAULT PRIVILEGES IN SCHEMA public
    GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app;
```

## Backups

```bash
pg_dump -U postgres -Fc tienda > tienda.dump          # formato comprimido
pg_restore -U postgres -d tienda --clean --if-exists tienda.dump   # reemplaza lo que haya

pg_dump -U postgres tienda > tienda.sql               # SQL plano
psql -U postgres -d tienda -f tienda.sql
```
