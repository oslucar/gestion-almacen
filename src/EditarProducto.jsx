
function EditarProducto({ productoEditar, obtenerProductos, setProductoEditar, categorias, marcas }) {

    function actualizarProducto(event) {

        event.preventDefault() // evita que el formulario provoque una recarga de la página.

        const formulario = new FormData(event.target) // recoge los campos del formulario.

        console.log([...formulario.entries()]) // muestra los datos como un array de pares
        // nombre-valor, incluido el ID oculto.

        fetch("http://localhost/09.0_react_crud_gestion_almacen/backend/api/actualizar_producto.php", {
            method: "POST",
            body: formulario
        })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                obtenerProductos()
                setProductoEditar(null)
            })
            .catch(error => console.error("Error al actualizar el producto:", error))

    }

    return (
        <div>
            <h2>Editar producto</h2>

            <form className='product-form' onSubmit={actualizarProducto}>
                <input
                    type="hidden"
                    name="id"
                    value={productoEditar.id}
                />

                <label htmlFor="nombre1">Nombre:</label>
                <input
                    type="text"
                    id="nombre1"
                    name="nombre"
                    minLength="2"
                    maxLength="100"
                    defaultValue={productoEditar.nombre}
                    required
                />

                <label htmlFor="descripcion1">Descripción:</label>
                <textarea
                    id="descripcion1"
                    name="descripcion"
                    defaultValue={productoEditar.descripcion}
                />

                <label htmlFor="categoria1">Categoría:</label>
                <select
                    id="categoria1"
                    name="categoria"
                    required
                >
                    {/*Necesitamos asociar la categoria a su id*/}
                    <option value={productoEditar.categoria_id}>{productoEditar.categoria}</option>

                    {categorias.map((categoria) => (
                        <option key={categoria.id} value={categoria.id}>
                            {categoria.nombre}
                        </option>
                    ))}
                </select>

                <label htmlFor="marca1">Marca:</label>
                <select
                    id="marca1"
                    name="marca"
                    required
                >
                    {/*Necesitamos asociar la marca a su id*/}
                    <option value={productoEditar.marca_id}>{productoEditar.marca}</option>

                    {marcas.map((marca) => (
                        <option key={marca.id} value={marca.id}>
                            {marca.nombre}
                        </option>
                    ))}
                </select>

                <label htmlFor="precio1">Precio:</label>
                <input
                    type="number"
                    id="precio1"
                    name="precio"
                    step="0.01"
                    min="0"
                    max="999999"
                    defaultValue={productoEditar.precio}
                    required
                />

                <label htmlFor="stock1">Stock:</label>
                <input
                    type="number"
                    id="stock1"
                    name="stock"
                    min="0"
                    defaultValue={productoEditar.stock}
                />

                <button type="submit" className='btn-save'>Guardar cambios</button>
                <button type="button" className='btn-cancel' onClick={() => setProductoEditar(null)}>Cancelar</button>
            </form>
        </div>
    )
}

export default EditarProducto