
const URL_API = "http://localhost/09.0_react_crud_gestion_almacen/backend/api/";

// Obtener todas las categorías
export async function obtenerCategorias() {

    try {
        const respuesta = await fetch(
            URL_API + "obtener_categorias.php"
        );

        const datos = await respuesta.json();

        return datos;

    } catch (error) {
        console.error("Error al obtener categorías:", error);
    }
}

// Obtener todas las marcas
export async function obtenerMarcas() {

    try {
        const respuesta = await fetch(
            URL_API + "obtener_marcas.php"
        );

        const datos = await respuesta.json();

        return datos;

    } catch (error) {
        console.error("Error al obtener marcas:", error);
    }
}
