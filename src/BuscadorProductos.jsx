
function BuscadorProductos({ productos, setProductosFiltrados }) {

    // Gestionar los cambios del campo de búsqueda
    function manejarBusqueda(e) {

        const texto = e.target.value      

        // Convertimos el texto a minúsculas
        const textoBusqueda = texto.toLowerCase()      

        // Filtramos por nombre, marca o categoría
        const resultados = productos.filter((producto) => // filter() crea un nuevo array con los valores true
            (producto.nombre || "").toLowerCase().includes(textoBusqueda) ||
            (producto.marca || "").toLowerCase().includes(textoBusqueda) ||
            (producto.categoria || "").toLowerCase().includes(textoBusqueda)
        )

        // Enviamos los resultados filtrados a App.jsx
        setProductosFiltrados(resultados)
    }


    return (
        <div className="search-container">

            <label htmlFor="buscar-productos">Buscar productos</label>

            <div className="search-input-container">
                <span className="search-icon">⌕</span>

                <input
                    id="buscar-productos"
                    type="text"
                    placeholder="Nombre, marca o categoría..."                   
                    onChange={manejarBusqueda}
                />
                
            </div>

        </div>
    )
}

export default BuscadorProductos
