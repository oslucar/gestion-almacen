<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");

require_once "../config/conexion.php";

// Recogemos el ID enviado desde React
$id = $_POST["id"];

/*3. Comprobar si la categoría está asociada a productos
     Recuerda que nuestra tabla productos tiene el campo categoria_id, que relaciona cada producto con su categoría.
     Antes de eliminar, debemos comprobar si existen productos que utilicen ese ID.*/

$sql = "SELECT COUNT(*) FROM productos WHERE categoria_id = :id";
/*¿Qué hace?
- Busca productos cuya categoria_id coincida con el ID recibido.
- COUNT(*) cuenta cuántos encuentra.
- Si devuelve un número mayor que cero, esa marca está siendo utilizada.*/

$stmt = $conexion->prepare($sql);

$stmt->execute([
    ":id" => $id
]);

$total = $stmt->fetchColumn();

if($total > 0){
    echo json_encode([
        "mensaje" => "La categoria no se puede eliminar"
    ]);
    exit;
}

// Consulta SQL para eliminar el producto y reasignamos el valor de la variable $sql
$sql = "DELETE FROM categorias WHERE id = :id";

$stmt = $conexion->prepare($sql);

$stmt->execute([
    ":id" => $id
]);

echo json_encode([
    "mensaje" => "Categoria eliminada correctamente"
]);

?>