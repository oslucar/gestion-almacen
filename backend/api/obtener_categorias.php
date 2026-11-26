
<?php

// Permitimos las peticiones desde React.
header("Access-Control-Allow-Origin: *");

// Indicamos que la respuesta será JSON.
header("Content-Type: application/json; charset=utf-8");

// Importamos la conexión con la base de datos.
require_once("../config/conexion.php");

// Consultamos todas las categorías.
$sql = "SELECT id, nombre FROM categorias";

// Ejecutamos la consulta.
$resultado = $conexion->query($sql);

// Recuperamos los resultados como un array asociativo.
$categorias = $resultado->fetchAll(PDO::FETCH_ASSOC);

// Devolvemos los datos en formato JSON.
echo json_encode($categorias);

/*
JSON:
[
    {"id": 1, "nombre": "Ropa"},
    {"id": 2, "nombre": "Periféricos"},
    {"id": 3, "nombre": "Monitores"}
] 
    
// Todo forma parte del json
*/