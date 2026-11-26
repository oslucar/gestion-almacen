
<?php

// Permitimos las peticiones desde React
header("Access-Control-Allow-Origin: *");

// Indicamos que la respuesta será JSON
header("Content-Type: application/json; charset=utf-8");

// Incluimos el archivo de conexión
require_once "../config/conexion.php";

try {

    // Recuperamos el dato enviado desde React mediante POST
    $marca = trim($_POST["texto"] ?? ""); 
    // trim() elimina los espacios al principio y al final.
    // ?? "" si en texto no hay nada en categoria se guarda un string vacio

    // Comprobamos que el nombre no esté vacío
    if ($marca === "") {
        echo json_encode([
            "error" => "El nombre de la categoría es obligatorio"
        ]);
        exit;
    }

    // Comprobamos si la categoría ya existe
    // obtenemos el id de la categoría que se repite si se da el caso
    $sql = "SELECT id FROM marcas WHERE nombre = :nombre"; 
   

    $stmt = $conexion->prepare($sql);

    $stmt->execute([
        ":nombre" => $marca
    ]);

    // Si encontramos una categoría, evitamos duplicarla  
    // Si existe, recuperaremos su ID mediante fetch().
    if ($stmt->fetch()) {
        echo json_encode([
            "error" => "Esta marca ya existe"
        ]);
        exit;
    }

    // Preparamos la consulta SQL para insertar la categoría
    $sql = "INSERT INTO marcas (nombre)
            VALUES (:nombre)";

    $stmt = $conexion->prepare($sql);

    // Asociamos el nombre recibido con el parámetro SQL
    $stmt->execute([
        ":nombre" => $marca
    ]);

    // Enviamos una respuesta de éxito a React
    echo json_encode([
        "mensaje" => "Marca creada correctamente"
    ]);

} catch (PDOException $e) {

    // Controlamos posibles errores de base de datos
    http_response_code(500);

    echo json_encode([
        "error" => "Error al crear la Marca"
    ]);

}

?>