
<?php

// Datos para la conexión
$host = "localhost";
$bd = "nombre_de_tu_base_de_datos";
$usuario = "tu_usuario";
$password = "tu_contraseña";

try {

    $conexion = new PDO(
        "mysql:host=$host;dbname=$bd;charset=utf8mb4",
        $usuario,
        $password
    );

    $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {

    echo "Error de conexión: " . $e->getMessage();

}

?>
