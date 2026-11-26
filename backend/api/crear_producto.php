<?php

// Permitimos las peticiones desde React
header("Access-Control-Allow-Origin: *");

// Indicamos que la respuesta será JSON
header("Content-Type: application/json; charset=utf-8");

// Incluimos el archivo de conexión
require_once "../config/conexion.php";
require_once "./funciones/validaciones.php"; // permite que crear_producto.php pueda utilizar las funciones
                                              // que hemos definido en validaciones.php

// Recuperamos los datos enviados desde React mediante POST
$nombre = $_POST["nombre"] ?? ""; 
/*Todavía no valida que el nombre sea correcto. Hace algo diferente: comprueba si existe la clave
  nombre en $_POST.
- Si existe, recoge su valor.
- Si no existe, asigna una cadena vacía ("").*/       

// ---------------- VALIDACIÓNES CAMPO NOMBRE ------------------
if (!validarNombre($nombre)) {
    echo json_encode([
        "error" => "El nombre debe tener al menos 2 caracteres"
    ]);
    exit;
}

$nombre = trim($nombre);
// -----------------------------------------------------------

$descripcion = $_POST["descripcion"] ?? "";
$categoria = $_POST["categoria"] ?? ""; // si no llega este campo, que no se produzca un aviso de PHP.
$marca = $_POST["marca"] ?? ""; // si no llega este campo, que no se produzca un aviso de PHP.

// ---------------- VALIDACIÓN CAMPO CATEGORÍA Y MARCA ----

// Comprobamos que la categoría existe en la base de datos.
if (!existeId($conexion, "categorias", $categoria)) {
    echo json_encode([
        "error" => "La categoría seleccionada no existe"
    ]);
    exit;
}

// Comprobamos que la marca existe en la base de datos.
if (!existeId($conexion, "marcas", $marca)) {
    echo json_encode([
        "error" => "La marca seleccionada no existe"
    ]);
    exit;
}
// -----------------------------------------------------------

$precio = $_POST["precio"] ?? "";

// ---------------- VALIDACIÓNES CAMPO PRECIO ------------------
if (!validarNumero($precio)) {
    echo json_encode([
        "error" => "El precio debe ser un número igual o superior a cero"
    ]);
    exit;
}
// -----------------------------------------------------------

$stock = $_POST["stock"] ?? "";

// ---------------- VALIDACIÓNES CAMPO STOCK ------------------
if (!validarStock($stock)) {
    echo json_encode([
        "error" => "El stock debe ser un número entero igual o superior a cero"
    ]);
    exit;
}
// -----------------------------------------------------------

// $nombre, $descripcion, etc son variables

/*
¿Qué hace $_POST?

$_POST es una variable superglobal de PHP que contiene los datos
recibidos mediante una petición HTTP POST.

Estos datos se almacenan en un array asociativo. Podemos acceder
a cada uno de ellos utilizando su clave, por ejemplo:
"nombre", "descripcion", "precio", etc.

Las claves del array coinciden con los atributos name de los campos del formulario.
*/

// Preparamos la consulta SQL
$sql = "INSERT INTO productos (nombre, descripcion, categoria_id, marca_id, precio, stock)
        VALUES (:nombre, :descripcion, :categoria_id, :marca_id, :precio, :stock)";

// :nombre :descripción etc son marcadores de parámetros SQL que nos ayudan a evitar
// inyecciones SQL

// No incluimos id porque es autoincremental.
// Tampoco incluimos fecha_creacion porque la base de datos tiene un valor predeterminado.
// Los nombres que empiezan por : son parámetros nombrados. Todavía no contienen los
// valores reales; los asignaremos en el siguiente paso.

// Preparamos la sentencia
$stmt = $conexion->prepare($sql);

// $conexion->prepare($sql) prepara la consulta SQL para ejecutarla posteriormente.

// Asociamos los valores recibidos con los parámetros de la consulta
$stmt->execute([
    ":nombre" => $nombre,
    ":descripcion" => $descripcion,
    ":categoria_id" => $categoria,
    ":marca_id" => $marca,
    ":precio" => $precio,
    ":stock" => $stock
]);

// Enviamos una respuesta a React
echo json_encode([
    "mensaje" => "Producto creado correctamente"
]);
?>