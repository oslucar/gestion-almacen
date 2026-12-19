import { useState } from 'react'

function CrearCategoria({ actualizarCategorias, categorias }) {

    const [texto, setTexto] = useState("");
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");

    // Crear una nueva categoría
    async function crearCategoria(e) {

        e.preventDefault();

        const formulario = new FormData(); // a la clase FormData() hay que indicarle de donde obtener 
                                           // los datos o con append() darselo nosotros
        formulario.append("texto", texto);

        try {
            const respuesta = await fetch(
                "http://localhost/09.0_react_crud_gestion_almacen/backend/api/crear_categoria.php",
                {
                    method: "POST",
                    body: formulario
                }
            );

            const datos = await respuesta.json();

            console.log(datos);

            setTexto("")

            actualizarCategorias()

        } catch (error) {
            console.error("Error al crear categoría:", error);
        }
    }

    async function eliminarCategoria(e) {

        e.preventDefault();

        const confirmar = confirm("¿Estás seguro de que quieres eliminar esta categoría?");
        if (!confirmar) return;

        const formulario = new FormData();
        formulario.append("id", categoriaSeleccionada);

        try {
            const respuesta = await fetch(
                "http://localhost/09.0_react_crud_gestion_almacen/backend/api/eliminar_categoria.php",
                {
                    method: "POST",
                    body: formulario
                }
            );

            const datos = await respuesta.json();

            console.log(datos);

            setCategoriaSeleccionada("")
            actualizarCategorias()

        } catch (error) {
            console.error("Error al eliminar categoría:", error);
        }

    }

    return (
        <div className="search-container">

            <form onSubmit={crearCategoria}>

                <label htmlFor="nueva-categoria">
                    Crear categoría
                </label>

                <div className="search-input-container">

                    <input
                        id="nueva-categoria"
                        type="text"
                        placeholder="Nombre de la categoría..."
                        value={texto}
                        onChange={(e) => setTexto(e.target.value)}
                    /> {/* dentro del input aparece lo que este en value={texto}
                           despues de ejecutrar la funcion crearCategoria al final
                           setTexto("") se limpia el campo y queda placeholder */}

                    <button type="submit" className='btn-edit'>
                        Guardar
                    </button>

                </div>

            </form>

            <form onSubmit={eliminarCategoria}>

                <label htmlFor="eliminar-categoria">
                    Eliminar Categoría
                </label>

                <div className="search-input-container">

                    <select
                        id="eliminar-categoria"
                        value={categoriaSeleccionada}
                        onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                        required
                    >
                        <option value="">Selecciona una categoría</option>

                        {categorias.map((categoria) => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.nombre}
                            </option>
                        ))}
                    </select>

                    <button type="submit" className='btn-delete'>
                        Eliminar
                    </button>

                </div>

            </form>

        </div>
    )
}

export default CrearCategoria

/*
                     <select
                        id="eliminar-categoria"
                        value={categoriaSeleccionada}
                        onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                        required
                    >
                        <option value="">Selecciona una categoría</option>

                        {categorias.map((categoria) => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.nombre}
                            </option>
                        ))}
                    </select>
                    
                    Seleccionada una categoria value recoge el id que le haya asignado la BD de forma automática
                    y se produce un evento onChange a traves del evento capturamos el id y a través de la función
                    setCategoriaSeleccionada actualizamos el estado de categoriaSelecciona(va a se siempre un id)

                    Lo mismo ocurre en marcas
*/