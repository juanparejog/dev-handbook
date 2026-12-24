<!-- cabecera:inicio -->
<h1><img src="../../assets/banners/mysql.svg" alt="MySQL" width="100%"></h1>

<details>
<summary><b>Menú de la documentación</b></summary>
<br>

**[Inicio](../../README.md)**

| Sección | Documentos |
|---|---|
| Lenguajes | [Java](../../lenguajes/java/README.md) · [JavaScript](../../lenguajes/javascript/README.md) · [PHP](../../lenguajes/php/README.md) |
| Frameworks | [Spring Boot](../../frameworks/spring-boot/README.md) · [Angular](../../frameworks/angular/README.md) · [Laravel](../../frameworks/laravel/README.md) |
| Bases de datos | **MySQL** · [PostgreSQL](../postgresql/README.md) |
| Herramientas | [Git](../../herramientas/git/README.md) · [Docker](../../herramientas/docker/README.md) · [Dockerfile](../../herramientas/docker/dockerfile.md) · [Docker Compose](../../herramientas/docker/docker-compose.md) |
| Sistemas | [Linux](../../sistemas/linux/README.md) · [Windows](../../sistemas/windows/README.md) |

</details>

Relacionado: [PostgreSQL](../postgresql/README.md)
<!-- cabecera:fin -->

Base de datos relacional muy usada en web. Los ejemplos son para MySQL 8. Casi todo el SQL de esta página vale también para [PostgreSQL](../postgresql/README.md).

## Índice

- [Conexión](#conexión)
- [Crear tablas](#crear-tablas)
- [CRUD](#crud)
- [Consultas](#consultas)
- [Joins](#joins)
- [Agrupar](#agrupar)
- [Índices](#índices)
- [Transacciones](#transacciones)
- [Usuarios y permisos](#usuarios-y-permisos)
- [Backups](#backups)

## Conexión

```bash
mysql -u root -p
mysql -h localhost -P 3306 -u app -p tienda
```

```sql
SHOW DATABASES;
USE tienda;
SHOW TABLES;
DESCRIBE usuarios;
```

## Crear tablas

```sql
CREATE DATABASE tienda CHARACTER SET utf8mb4;

CREATE TABLE usuarios (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    email      VARCHAR(255) NOT NULL UNIQUE,
    nombre     VARCHAR(100) NOT NULL,
    activo     BOOLEAN NOT NULL DEFAULT TRUE,
    creado_en  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedidos (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    total      DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

ALTER TABLE usuarios ADD COLUMN telefono VARCHAR(20);
ALTER TABLE usuarios DROP COLUMN telefono;
```

| Tipo | Uso |
|---|---|
| `INT`, `BIGINT` | Enteros e ids |
| `DECIMAL(10,2)` | Dinero: es exacto |
| `VARCHAR(n)`, `TEXT` | Texto corto y largo |
| `DATE`, `DATETIME`, `TIMESTAMP` | Fechas |
| `BOOLEAN` | Alias de `TINYINT(1)` |
| `JSON` | Datos sin esquema fijo |

`ON DELETE`: `CASCADE` borra los hijos, `SET NULL` los deja sin padre y `RESTRICT` impide el borrado.

## CRUD

```sql
INSERT INTO usuarios (email, nombre) VALUES
    ('ana@mail.com', 'Ana'),
    ('luis@mail.com', 'Luis');

SELECT id, nombre FROM usuarios WHERE activo = TRUE;

UPDATE usuarios SET nombre = 'Ana María' WHERE id = 1;

DELETE FROM usuarios WHERE id = 2;
```

> [!WARNING]
> Un `UPDATE` o `DELETE` sin `WHERE` afecta a **toda** la tabla. Prueba antes la condición con un `SELECT`.

## Consultas

```sql
SELECT DISTINCT nombre FROM usuarios;

SELECT * FROM pedidos
WHERE total BETWEEN 10 AND 50
  AND usuario_id IN (1, 2, 3)
ORDER BY total DESC
LIMIT 10 OFFSET 20;               -- página 3 de 10 en 10

SELECT * FROM usuarios WHERE nombre LIKE 'A%';   -- empieza por A
SELECT * FROM usuarios WHERE nombre IS NULL;     -- nunca = NULL

SELECT nombre,
       CASE WHEN activo THEN 'Sí' ELSE 'No' END AS esta_activo
FROM usuarios;
```

## Joins

| Join | Devuelve |
|---|---|
| `INNER JOIN` | Solo lo que coincide en ambas |
| `LEFT JOIN` | Todo lo de la izquierda + coincidencias |
| `RIGHT JOIN` | Todo lo de la derecha + coincidencias |

```sql
SELECT u.nombre, p.total
FROM usuarios u
INNER JOIN pedidos p ON p.usuario_id = u.id;

-- Usuarios sin pedidos
SELECT u.nombre
FROM usuarios u
LEFT JOIN pedidos p ON p.usuario_id = u.id
WHERE p.id IS NULL;
```

## Agrupar

```sql
SELECT u.id, u.nombre, COUNT(p.id) AS num_pedidos, SUM(p.total) AS gastado
FROM usuarios u
JOIN pedidos p ON p.usuario_id = u.id
WHERE u.activo = TRUE             -- filtra filas, antes de agrupar
GROUP BY u.id, u.nombre
HAVING SUM(p.total) > 100         -- filtra grupos, después
ORDER BY gastado DESC;
```

Funciones de agregación: `COUNT`, `SUM`, `AVG`, `MIN` y `MAX`.

**CTE**, para dar nombre a una subconsulta:

```sql
WITH gasto AS (
    SELECT usuario_id, SUM(total) AS total
    FROM pedidos
    GROUP BY usuario_id
)
SELECT u.nombre, g.total
FROM gasto g
JOIN usuarios u ON u.id = g.usuario_id;
```

## Índices

```sql
CREATE INDEX idx_pedidos_total ON pedidos(total);
CREATE INDEX idx_usuarios_activo_nombre ON usuarios(activo, nombre);

EXPLAIN SELECT * FROM pedidos WHERE total > 100;
```

- Aceleran lecturas y encarecen un poco las escrituras.
- Ponlos en columnas de `WHERE`, `JOIN` y `ORDER BY`.
- En un índice compuesto importa el orden: `(activo, nombre)` sirve para filtrar por `activo`, pero no solo por `nombre`.
- En `EXPLAIN`, `type: ALL` significa que recorre toda la tabla.

## Transacciones

```sql
START TRANSACTION;
UPDATE cuentas SET saldo = saldo - 50 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 50 WHERE id = 2;
COMMIT;        -- o ROLLBACK para deshacer
```

**ACID**: atomicidad (todo o nada), consistencia, aislamiento y durabilidad.

## Usuarios y permisos

```sql
CREATE USER 'app'@'localhost' IDENTIFIED BY 'cambia_esta_clave';
GRANT SELECT, INSERT, UPDATE, DELETE ON tienda.* TO 'app'@'localhost';
SHOW GRANTS FOR 'app'@'localhost';
```

> [!IMPORTANT]
> La aplicación no debe conectarse como `root`. Dale solo los permisos que necesite.

## Backups

```bash
mysqldump -u root -p --single-transaction tienda > backup.sql
mysql -u root -p tienda < backup.sql
```
