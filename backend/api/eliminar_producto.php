<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");

require_once "../config/conexion.php";

// Recogemos el ID enviado desde React
$id = $_POST["id"];

try {

    // Consulta SQL para eliminar el producto
    $sql = "DELETE FROM productos WHERE id = :id";

    $stmt = $conexion->prepare($sql);

    $stmt->execute([
        ":id" => $id
    ]);

    echo json_encode([
        "mensaje" => "Producto eliminado correctamente"
    ]);

} catch (PDOException $error) { // captura la excepción con try/catch

    http_response_code(409); // devuelve un JSON con código HTTP 409

    echo json_encode([
        "error" => "No se puede eliminar este producto porque tiene movimientos registrados."
    ]);

}

/*
NOTA MUY IMPORTANTE
Si tratamos de borrar un producto que no tenga movimientos registrados,
no habrá ningún problema.

Pero si intentamos eliminar un producto que tenga movimientos de entrada
y salida, la integridad referencial de la BD no nos dejará borrarlo,
porque existen registros relacionados en movimientos_stock. En ese caso
mostramos un mensaje informando al usuario.
*/

/*
Explicación de como se trata el error:

Imagina que intentamos eliminar un producto que tiene movimientos registrados.
1. React hace la petición
fetch(url, {
    method: "POST",
    body: formulario
})


React envía el ID del producto a PHP para que lo elimine.

2. PHP intenta eliminarlo
PHP ejecuta esta consulta:
DELETE FROM productos WHERE id = :id


Pero MySQL detecta que ese producto tiene movimientos relacionados y no permite eliminarlo.

Entonces PHP captura el error y devuelve:
http_response_code(409);

echo json_encode([
    "error" => "No se puede eliminar este producto porque tiene movimientos registrados."
]);


Aquí tenemos dos cosas importantes:
- Un código HTTP: 409.
- Un contenido JSON con el mensaje de error.

3. React recibe la respuesta
Ahora llegamos a nuestro código:
.then(async response => {
    const datos = await response.json();

    if (!response.ok) {
        throw new Error(datos.error);
    }

    return datos;
})


Vamos a detenernos aquí.

Primera línea:
const datos = await response.json();


¿Qué ocurre?
1. response contiene la respuesta completa que ha enviado PHP.
2. response.json() lee el contenido JSON y lo convierte en un objeto JavaScript.
{
    status: 409,
    ok: false
}
{    
    error: "No se puede eliminar este producto porque tiene movimientos registrados."
}
3. await espera a que termine esa conversión.
4. El resultado se guarda en datos.
Ahora datos contiene:
datos: {
            error: "No se puede eliminar este producto porque tiene movimientos registrados."
        }


Fíjate: todavía no hemos decidido si la operación ha salido bien o mal. Simplemente hemos
leído la respuesta.

4. Comprobamos response.ok
Ahora ejecutamos:
if (!response.ok) {
    throw new Error(datos.error);
}


Como PHP ha devuelto el código 409:
response.ok // false


Y al poner el símbolo ! delante:
!response.ok // true


Por tanto, entramos en el if.

Ejecutamos:
throw new Error(datos.error);


Esto lanza un error utilizando el mensaje que acabamos de guardar en datos.error.
5. Saltamos al catch
Como hemos lanzado un error, JavaScript interrumpe la cadena normal de promesas y salta directamente al .catch():
.catch(error => {
    console.error("Error al eliminar el producto:", error);
    alert(error.message);
});


- console.error() muestra el error en la consola.
- alert(error.message) muestra el mensaje de PHP en la ventana emergente.*/
?>