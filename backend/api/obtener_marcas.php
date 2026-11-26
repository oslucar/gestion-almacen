
<?php

// Permitimos las peticiones desde React.
header("Access-Control-Allow-Origin: *");

// Indicamos que la respuesta será JSON.
header("Content-Type: application/json; charset=utf-8");

// Importamos la conexión con la base de datos.
require_once("../config/conexion.php");

// Consultamos todas las marcas.
$sql = "SELECT id, nombre FROM marcas";

// Ejecutamos la consulta.
$resultado = $conexion->query($sql);

// Recuperamos los resultados como un array asociativo.
$marcas = $resultado->fetchAll(PDO::FETCH_ASSOC);

// Devolvemos los datos en formato JSON.
echo json_encode($marcas);

/*
JSON:
[
{"id":1,"nombre":"Nike"},
{"id":2,"nombre":"Levi's"},
{"id":3,"nombre":"Logitech"},
{"id":4,"nombre":"ASUS"}
]
*/
