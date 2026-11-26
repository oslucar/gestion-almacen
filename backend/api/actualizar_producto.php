<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");

require_once "../config/conexion.php";
require_once "./funciones/validaciones.php";

// Recogemos los datos enviados desde React
$id = $_POST["id"] ?? "";
$nombre = $_POST["nombre"] ?? "";
$descripcion = $_POST["descripcion"] ?? "";
$categoria = $_POST["categoria"] ?? "";
$marca = $_POST["marca"] ?? "";
$precio = $_POST["precio"] ?? "";
$stock = $_POST["stock"] ?? "";

// ----------------- VALIDACIONES ---------------------
// Validamos el nombre del producto
if (!validarNombre($nombre)) {
    echo json_encode([
        "error" => "El nombre debe tener al menos 2 caracteres"
    ]);
    exit;
}

// Eliminamos espacios sobrantes
$nombre = trim($nombre);

// Validamos el precio
if (!validarNumero($precio)) {
    echo json_encode([
        "error" => "El precio debe ser un número igual o superior a cero"
    ]);
    exit;
}

// Validamos el stock
if (!validarStock($stock)) {
    echo json_encode([
        "error" => "El stock debe ser un número entero igual o superior a cero"
    ]);
    exit;
}

// Comprobamos que la categoría existe
if (!existeId($conexion, "categorias", $categoria)) {
    echo json_encode([
        "error" => "La categoría seleccionada no existe"
    ]);
    exit;
}

// Comprobamos que la marca existe
if (!existeId($conexion, "marcas", $marca)) {
    echo json_encode([
        "error" => "La marca seleccionada no existe"
    ]);
    exit;
}

// ----------------------------------------------------

// Consulta SQL para actualizar el producto
$sql = "UPDATE productos
        SET nombre = :nombre,
            descripcion = :descripcion,
            categoria_id = :categoria_id,
            marca_id = :marca_id,
            precio = :precio,
            stock = :stock
        WHERE id = :id"; // especificamos el id para que PHP sepa que producto hay que actualizar

$stmt = $conexion->prepare($sql);

$stmt->execute([
    ":id" => $id,
    ":nombre" => $nombre,
    ":descripcion" => $descripcion,
    ":categoria_id" => $categoria,
    ":marca_id" => $marca,
    ":precio" => $precio,
    ":stock" => $stock
]);

echo json_encode([
    "mensaje" => "Producto actualizado correctamente"
]);

?>