<?php

header("Access-Control-Allow-Origin: *"); // permitimos las peticiones desde el frontend.
header("Content-Type: application/json; charset=utf-8"); 
// indicamos que la respuesta será JSON y utilizará UTF-8.

require_once "../config/conexion.php"; // incluimos el archivo que establece la conexión PDO
                                       // con MySQL.

try {

    // Consultar los últimos cinco movimientos
    $sql = "SELECT
                m.tipo,
                m.cantidad,
                m.fecha,
                p.nombre
            FROM movimientos_stock m
            INNER JOIN productos p
                ON m.producto_id = p.id
            ORDER BY m.fecha DESC
            LIMIT 5";

    // Preparar la consulta
    $stmt = $conexion->prepare($sql); // prepare($sql): prepara la consulta SQL para ejecutarla en MySQL.

    // Ejecutar la consulta
    $stmt->execute();

    // Recoger todos los movimientos encontrados
    $movimientos = $stmt->fetchAll(PDO::FETCH_ASSOC);
    // fetchAll(PDO::FETCH_ASSOC): recoge todos los registros devueltos y los guarda en $movimientos como
    // un array asociativo.    
    /*
    Por ejemplo, $movimientos podría contener cinco elementos, uno por cada movimiento:
                [
                    [
                        "tipo" => "entrada",
                        "cantidad" => 10,
                        "fecha" => "2026-11-23 12:00:00",
                        "nombre" => "Teclado mecánico"
                    ],
                    // Otros movimientos...
                ]*/
        // Devolver los movimientos en formato JSON

    echo json_encode($movimientos);

    /*
    Así, React recibirá un array con los últimos cinco movimientos.

    Por ejemplo, podría recibir algo parecido a esto:

                JSON:
                [
                    {
                        "tipo": "entrada",
                        "cantidad": 10,
                        "fecha": "2026-11-23 12:00:00",
                        "nombre": "Teclado mecánico"
                    }
                ]*/

} catch (Exception $e) {

    echo json_encode([
        "error" => $e->getMessage()
    ]);

}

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
productos. Su nombre queda como NULL.
*/

?>