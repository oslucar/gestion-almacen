<?php

// Incluimos el archivo de conexión
require_once "../config/conexion.php";

// Preparamos la consulta SQL
// CASE permite establecer condiciones dentro de una consulta SQL.
// stock_bajo es una columna calculada por MySQL en el momento de ejecutar la consulta.
$sql = "SELECT
         p.id,
         p.nombre,
         p.descripcion,
         c.nombre AS categoria,
         m.nombre AS marca,
         p.precio,
         p.stock,
         CASE 
             WHEN p.stock < 5 THEN 1
             ELSE 0
         END AS stock_bajo,
         p.fecha_creacion,
         p.categoria_id,
         p.marca_id
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      LEFT JOIN marcas m ON p.marca_id = m.id";
     
/*
   LEFT JOIN:

   Esta consulta muestra todos los productos de la tabla `productos`.

   Cuando el ID de un producto coincide con el ID de una categoría o marca,
   se muestran sus nombres en `c.nombre` y `m.nombre`, respectivamente.

   Si no existe una coincidencia en alguna de las tablas relacionadas,
   el campo correspondiente (`c.nombre` o `m.nombre`) aparecerá como `NULL`.
*/


// Ejecutamos la consulta
$resultado = $conexion->query($sql);

// Recuperamos todos los registros como arrays asociativos
$productos = $resultado->fetchAll(PDO::FETCH_ASSOC);

// Permitimos las peticiones desde React
header("Access-Control-Allow-Origin: *"); // El * permite peticiones desde cualquier origen

// Indicamos al navegador que la respuesta será JSON y que utiliza codificación UTF-8
header("Content-Type: application/json; charset=utf-8");
/* header() no muestra información en pantalla. Le comunica al navegador cómo debe interpretar
   la respuesta que está recibiendo.

   header no solamente envía datos (HTML, JSON, etc.).

   Esa información se llama cabeceras HTTP.

    Por ejemplo, sirven para indicar:
    - Qué tipo de contenido estamos enviando.
    - Qué codificación de caracteres utilizamos.
    - Si la respuesta ha sido correcta o ha habido un error.
    - Qué orígenes pueden acceder a nuestros recursos (CORS).
   */

/* no usar utf-8 podriamos encontrarnos principalmente con problemas al mostrar
   caracteres especiales, especialmente en español.

   Si existe un problema de codificación, podríamos recibir algo parecido a esto:
  
   Camiseta bÃ¡sica
   Camiseta de algodÃ³n de niÃ±o */

// Convertimos el array de PHP a JSON y prepara los datos para enviarlos
echo json_encode($productos); 

/*
JSON 

[{"id":1,
  "nombre":"Camiseta b\u00e1sica",
  "descripcion":"Camiseta de algod\u00f3n",
  "categoria":"Ropa",
  "marca":null,
  "precio":"14.95",
  "stock":20,
  "fecha_creacion":"2026-11-01 09:13:05"}]
*/

/*
               --------------- IMPORTANTE -------------

Preparar la comunicación entre PHP y React
Hay un pequeño detalle que debemos solucionar antes de utilizar fetch().

React y PHP se ejecutan en direcciones diferentes:

- React: normalmente http://localhost:5173.
- PHP: http://localhost/09.0_react_crud_gestion_almacen/backend/api/productos.php.

El navegador considera que son orígenes diferentes porque utilizan puertos distintos. Por eso
tenemos que configurar CORS.

Añadimos esta línea:

// Permitimos las peticiones desde React
header("Access-Control-Allow-Origin: *");
*/

/*
1. INNER JOIN
Devuelve únicamente los registros que tienen coincidencia en las dos tablas.

Imagina que tenemos:

Tabla movimientos_stock
producto_id	tipo
17	entrada
18	salida
25	entrada

Tabla productos
id	nombre
17	Camiseta
18	Pantalón
20	Teclado

Consulta:
SELECT *
FROM movimientos_stock m
INNER JOIN productos p
    ON m.producto_id = p.id;


Resultado:
producto_id	tipo	nombre
17	entrada	Camiseta
18	salida	Pantalón

El movimiento del producto 25 desaparece del resultado porque no encuentra coincidencia.

2. LEFT JOIN
Devuelve todos los registros de la tabla que está a la izquierda y añade los datos
coincidentes de la tabla de la derecha.

SELECT *
FROM movimientos_stock m
LEFT JOIN productos p
    ON m.producto_id = p.id;


Resultado:
producto_id	tipo	nombre
17	entrada	Camiseta
18	salida	Pantalón
25	entrada	NULL

Fíjate en el producto 25: aparece igualmente, aunque no tenga coincidencia en la tabla
productos. Su nombre queda como NULL.*/

?>

