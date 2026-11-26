
<?php

require_once "./funciones/validaciones.php";

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");

require_once "../config/conexion.php";

// Recoger los datos del formulario
$producto_id = $_POST["producto_id"] ?? "";
$tipo = $_POST["tipo"] ?? "";
$cantidad = $_POST["cantidad"] ?? "";

// Comprobar que se ha recibido el ID del producto
if ($producto_id === "") {
    echo json_encode(["error" => "No se ha recibido el ID del producto"]);
    exit;
}

// Comprobar que el tipo de movimiento sea válido
if ($tipo !== "entrada" && $tipo !== "salida") {
    echo json_encode(["error" => "El tipo de movimiento no es válido"]);
    exit;
}

// Comprobar que la cantidad sea un número entero mayor o igual que 1
if (!validarStock($cantidad) || $cantidad < 1) {
    echo json_encode(["error" => "La cantidad debe ser un número entero mayor que cero"]);
    exit;
}

// Comprobar que el producto existe en la base de datos
if (!existeId($conexion, "productos", $producto_id)) {
    echo json_encode(["error" => "El producto no existe"]);
    exit;
}

try {

    //  Iniciar transacción 
    $conexion->beginTransaction();
    /*
        Aquí le decimos a MySQL:

        «Voy a realizar varias operaciones y quiero que se confirmen todas juntas».

        Todavía no hemos modificado nada.
    */

    // Consultar el stock actual
    $sql = "SELECT stock FROM productos WHERE id = ?";
    // Busca en la tabla productos el stock del producto cuyo ID te voy a indicar

    $stmt = $conexion->prepare($sql);
    $stmt->execute([$producto_id]); 
    // Sustituye el interrogante por el valor de $producto_id, que es 19.

    $producto = $stmt->fetch(PDO::FETCH_ASSOC); 
    /* fetch() recoge el resultado de la consulta y lo guarda en $producto como un array
       asociativo p.e.: $producto = [
                                         "stock" => 22
                                    ];
    */

    if (!$producto) {
        throw new Exception("Producto no encontrado");
    }

    $stock = $producto["stock"]; // Ahora $stock vale 22                                 
                                 // $sql = "SELECT stock FROM productos WHERE id = ?";
                       // El nombre de la columna se utiliza como clave del array asociativo

    // Calcular el nuevo stock
    if ($tipo == "entrada") {

        $nuevo_stock = $stock + $cantidad;
        /*
        En PHP, las variables declaradas dentro de un bloque if o else no tienen un ámbito
        local independiente. Siguen perteneciendo al ámbito de la función o del archivo donde
        se han declarado.
        */

    } else {

        $nuevo_stock = $stock - $cantidad;

        if ($nuevo_stock < 0) {
            throw new Exception("Stock insuficiente");
        }
    }

    // Actualizar el stock
    $sql = "UPDATE productos SET stock = ? WHERE id = ?";
    $stmt = $conexion->prepare($sql);
    $stmt->execute([$nuevo_stock, $producto_id]);

    // Registrar el movimiento
    $sql = "INSERT INTO movimientos_stock
            (producto_id, tipo, cantidad)
            VALUES (?, ?, ?)";

    $stmt = $conexion->prepare($sql);
    $stmt->execute([$producto_id, $tipo, $cantidad]);

    // Confirmar transacción
    $conexion->commit();

    echo json_encode([
        "mensaje" => "Movimiento registrado correctamente"
    ]);

} catch (Exception $e) {

    // Deshacer cambios si hay un error
    if ($conexion->inTransaction()) {
        $conexion->rollBack();
    }

    echo json_encode([
        "error" => $e->getMessage()
    ]);
}

