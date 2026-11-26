<?php
// ---------------- VALIDACIÓN NOMBRE --------------------
// Comprueba que el nombre no esté vacío y tenga al menos 2 caracteres
function validarNombre($nombre) {

    $nombre = trim($nombre);

    return strlen($nombre) >= 2; // este return devuelve true
}
// ---------------------------------------------------------

// --------------------- VALIDACIÓN PRECIO -----------------
// Comprueba que un valor sea numérico y no negativo
function validarNumero($valor) {
    return is_numeric($valor) && $valor >= 0;
}
// --------------------------------------------------------

//--------------------- VALIDACIÓN STOCK --------------------
// Comprueba que un valor sea un número entero y no negativo
function validarStock($valor) {
    return validarNumero($valor) && floor($valor) == $valor;
}
// --------------------------------------------------------

// -------------- VALIDACIÓN CATEGORIA Y MARCA ----------------

// Comprueba si un ID existe en una tabla de la base de datos
function existeId($conexion, $tabla, $id) {

    // Impedimos utilizar tablas distintas de las permitidas
    $tablasPermitidas = ["categorias", "marcas", "productos"];

    if (!in_array($tabla, $tablasPermitidas, true)) {
      /* in_array() en PHP comprueba:
           1. Si el valor de $tabla está dentro del array $tablasPermitidas.
           2. Si utilizamos true como tercer parámetro, también comprueba que coincida el tipo de dato(String)
              "marcas" "categorías".

         Resultado: true si encuentra una coincidencia; false si no la encuentra.
        */
        return false;
    }

    $sql = "SELECT id FROM $tabla WHERE id = :id";

    $stmt = $conexion->prepare($sql);

    $stmt->execute([
        ":id" => $id
    ]);

    return $stmt->fetch() !== false;
}
// ---------------------------------------------------------------
?>