function RegistrarMovimiento({ productoMovimiento, setProductoMovimiento, obtenerProductos, setActualizarMovimientos }) {

    // Registrar un movimiento de stock
    async function registrarMovimiento(e) {

        e.preventDefault();

        // Recoger los datos del formulario
        const formulario = new FormData(e.target);

        // Añadir el ID del producto seleccionado
        formulario.append("producto_id", productoMovimiento.id);

        try {

            const respuesta = await fetch(
                "/backend/api/registrar_movimiento.php",
                {
                    method: "POST",
                    body: formulario
                }
            );

            const datos = await respuesta.json();

            console.log(datos);

            await obtenerProductos() // El await espera a que termine la actualización de la tabla antes
            // de continuar.

            // Avisar a PanelResumen de que debe actualizar los movimientos.
            setActualizarMovimientos(prev => prev + 1); // Primera ejecución: prev vale 0 y devuelve 1.

            setProductoMovimiento(null)

        } catch (error) {
            console.error("Error al registrar el movimiento:", error);
        }
    }

    return (
        <div className="modal-overlay">

            <div className="modal-content">
                <h2>Registrar movimiento de stock</h2>

                <form onSubmit={registrarMovimiento} className="product-form">

                    <label htmlFor="producto">Producto:</label>

                    <input
                        type="text"
                        id="producto"
                        value={productoMovimiento.nombre}
                        readOnly
                    />

                    <label>Tipo de movimiento:</label>

                    <select name="tipo" required>
                        <option value="">Selecciona un movimiento</option>
                        <option value="entrada">Entrada</option>
                        <option value="salida">Salida</option>
                    </select>

                    <label htmlFor="cantidad">Cantidad:</label>

                    <input
                        type="number"
                        id="cantidad"
                        name="cantidad"
                        min="1"
                        step="1"
                        required
                    />
                    {/* min="1" impide introducir valores inferiores a 1.
                    step indica los incrementos permitidos.
                    step="1" permite introducir números enteros.
                    step="0.5" permite introducir decimales en incrementos de 0.5,
                    p. ej.: 1, 1.5, 2, 2.5, etc.
                    */}

                    <button type="submit" className="btn-save">
                        Registrar movimiento
                    </button>
                    <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => setProductoMovimiento(null)}
                    >
                        Cancelar
                    </button>

                </form>
            </div>

        </div>
    );
}

export default RegistrarMovimiento;