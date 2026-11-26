import { useState } from 'react'

function CrearMarca({ actualizarMarcas, marcas }) {

    const [texto, setTexto] = useState("");
    const [marcaSeleccionada, setMarcaSeleccionada] = useState("");

    // Crear una nueva marca
    async function crearMarca(e) {

        e.preventDefault();

        const formulario = new FormData();
        formulario.append("texto", texto);

        try {
            const respuesta = await fetch(
                "http://localhost/09.0_react_crud_gestion_almacen/backend/api/crear_marca.php",
                {
                    method: "POST",
                    body: formulario
                }
            );

            const datos = await respuesta.json();

            console.log(datos);

            setTexto("")

            actualizarMarcas()

        } catch (error) {
            console.error("Error al crear marca:", error);
        }
    }

    async function eliminarMarca(e) {

        e.preventDefault();

        const confirmar = confirm("¿Estás seguro de que quieres eliminar esta marca?");
        if (!confirmar) return;

        const formulario = new FormData();
        formulario.append("id", marcaSeleccionada);

        try {
            const respuesta = await fetch(
                "http://localhost/09.0_react_crud_gestion_almacen/backend/api/eliminar_marca.php",
                {
                    method: "POST",
                    body: formulario
                }
            );

            const datos = await respuesta.json();

            console.log(datos);

            setMarcaSeleccionada("")
            actualizarMarcas()

        } catch (error) {
            console.error("Error al crear marca:", error);
        }

    }

    return (
        <div className="search-container">

            <form onSubmit={crearMarca}>

                <label htmlFor="nueva-marca">
                    Crear Marca
                </label>

                <div className="search-input-container">

                    <input
                        id="nueva-marca"
                        type="text"
                        placeholder="Nombre de la marca..."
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

            <form onSubmit={eliminarMarca}>

                <label htmlFor="eliminar-marca">
                    Eliminar Marca
                </label>

                <div className="search-input-container">

                    <select
                        id="eliminar-marca"
                        value={marcaSeleccionada}
                        onChange={(e) => setMarcaSeleccionada(e.target.value)}
                        required
                    >
                        <option value="">Selecciona una marca</option>

                        {marcas.map((marca) => (
                            <option key={marca.id} value={marca.id}>
                                {marca.nombre}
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

export default CrearMarca