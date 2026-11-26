
// Componente que crea el formulario de forma no controlada
function CrearProducto({ obtenerProductos, categorias, marcas }) {

    // función que gestiona el envío
    function crearProducto(event) {

        event.preventDefault()

        // Evita el comportamiento predeterminado del formulario HTML: enviar
        // los datos y recargar la página perdiendose todos los estados.


        const formulario = new FormData(event.target)

        // FormData es una clase de JavaScript que permite recoger los datos de un formulario.
        // formulario almacena esos datos.
 
        // ---------------------- VALIDACIIÓN -------------------
        // vamos a comprobar que el nombre no esté formado únicamente por espacios
        const nombre = formulario.get("nombre").trim(); // Trim() elimina espacios en blanco al principio y al final
                    // formulario.get("nombre"): recupera el valor del campo nombre.
        if (nombre === "") {
            alert("El nombre del producto no puede estar vacío.");
            return;
        }

        // Para que además se envíe el nombre sin espacios sobrantes al principio y al final
        formulario.set("nombre", nombre);
        // -------------------------------------------------------

        console.log([...formulario.entries()])
        /*
        veremos algo así:
        [
        ["nombre", "Teclado mecánico"],
        ["descripcion", "Teclado RGB"],
        ["categoria", "Periféricos"],
        ["marca", "Logitech"],
        ["precio", "59.99"],
        ["stock", "10"]
        ]
        */
        // nomnbre, descripción, ... se extrae del atributo name de los input y textarea

        // Enviamos los datos al backend PHP
        fetch("http://localhost/09.0_react_crud_gestion_almacen/backend/api/crear_producto.php", {
            method: "POST",
            body: formulario
        })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                obtenerProductos() // actualiza la tabla automaticamente
                event.target.reset() // limpia los datos de los camplos 
            })
            .catch(error => console.error("Error al crear el producto:", error))

        /*
        REPASO TEORIA:
        Si utilizáramos el método GET, los datos viajarían en la propia URL como parámetros.

            Por ejemplo:
            http://localhost/productos.php?nombre=teclado&precio=59.99&stock=10


            Fíjate en las partes:
            - ? indica el comienzo de los parámetros.
            - nombre=teclado es un parámetro con su valor.
            - & separa los distintos parámetros.
            En PHP los recuperaríamos mediante $_GET:
            $nombre = $_GET["nombre"];
            $precio = $_GET["precio"];
            $stock = $_GET["stock"];


            En cambio, con POST, los datos viajan en el cuerpo (body) de la petición HTTP, no aparecen
            en la URL, y PHP los recupera mediante $_POST.
        */

    }


    return (
        <div className='form-card'>
            <h2>Añadir producto</h2>

            <form className='product-form' onSubmit={crearProducto}>
                <label htmlFor="nombre">Nombre:</label>     {/*mínimo tiene que escribir dos carácteres*/}
                <input type="text" id="nombre" name="nombre" minLength="2" maxLength="100" required />

                <label htmlFor="descripcion">Descripción:</label>
                <textarea id="descripcion" name="descripcion"></textarea>


                <label htmlFor="categoria">Categoría:</label>

                <select name="categoria" id="categoria" required>
                    <option value="">Selecciona una categoría</option>

                    {categorias.map((categoria) => (
                        <option key={categoria.id} value={categoria.id}>
                            {categoria.nombre}
                        </option>
                    ))}
                </select>



                <label htmlFor="marca">Marca:</label>

                <select name="marca" id="marca" required>
                    <option value="">Selecciona una marca</option>

                    {marcas.map((marca) => (
                        <option key={marca.id} value={marca.id}>
                            {marca.nombre}
                        </option>
                    ))}
                </select>


                <label htmlFor="precio">Precio:</label>
                <input type="number" id="precio" name="precio" step="0.01" min="0" max="999999" required />

                <label htmlFor="stock">Stock:</label>
                <input type="number" id="stock" name="stock" min="0" max="999999" defaultValue="0" />

                <button type="submit" className='btn-save'>Guardar producto</button>
            </form>
        </div>
    )
}

export default CrearProducto


/*
Explicación de como funcioan los select por ej.:

Aquí intervienen dos atributos importantes:
1. name="marca_id"
Es el nombre del campo que se enviará a PHP.

Cuando utilizamos:
$_POST["marca_id"]


PHP busca el dato que llega identificado con ese nombre.
2. value={marca.id}
Es el valor que enviamos.

Por ejemplo, si el usuario selecciona Logitech y su ID es 1:
name  = marca_id
value = 1


PHP recibirá:
$marca_id = $_POST["marca_id"];


Y $marca_id tendrá el valor 1.
*/