import { useState, useEffect } from 'react'

function PanelResumen({ productos, totalStockBajo, actualizarMovimientos }) {
    // cada vez que cambie actualizarMovimientos se ejecuta useEffect actualizando los movimientos

    // vamos a añadir un estado para guardar los movimientos que recibamos desde PHP.
    const [movimientos, setMovimientos] = useState([]);

    // Obtener los últimos cinco movimientos
    async function obtenerMovimientos() {

        try {

            const respuesta = await fetch(
                "/backend/api/ultimos_movimientos.php"
            );

            const datos = await respuesta.json();

            setMovimientos(datos);

        } catch (error) {

            console.error("Error al obtener los movimientos:", error);

        }
    }

    useEffect(() => {
        obtenerMovimientos();
    }, [actualizarMovimientos]);

    // Sumamos las unidades disponibles de todos los productos
    const totalUnidades = productos.reduce(
        (total, producto) => total + Number(producto.stock),
        0
    ); // si en stock: "12" number() lo convierte a nº

    return (


        <section className="panel-resumen">

            <h2>Resumen del almacén</h2>

            <div className="resumen-tarjetas">

                <div className="tarjeta-resumen">
                    <h3>Total productos</h3>
                    <p>{productos.length}</p>
                </div>

                <div className="tarjeta-resumen">
                    <h3>Unidades disponibles</h3>
                    <p>{totalUnidades}</p>
                </div>

                <div className="tarjeta-resumen">
                    <h3>Productos con stock bajo</h3>
                    <p>{totalStockBajo}</p>
                </div>

            </div>

            {/* Últimos movimientos */}
            <div className="ultimos-movimientos">

                <h3>Últimos movimientos</h3>

                <div className="lista-movimientos">

                    {/* index representa la posición que ocupa cada movimiento dentro del array */}
                    {movimientos.map((movimiento, index) => (

                        <div className="movimiento-item" key={index}>

                            {/* React utiliza la propiedad key para identificar cada elemento
                        de una lista renderizada. En este caso utiliza el índice
                        (index) como identificador. */}

                            <p>{movimiento.nombre}</p>

                            <p className={movimiento.tipo === "entrada" ? "tipo-entrada" : "tipo-salida"}>
                                {movimiento.tipo === "entrada" ? "Entrada" : "Salida"}
                            </p>

                            <p>{movimiento.cantidad} unidades</p>

                            <p>{movimiento.fecha}</p>

                        </div>

                    ))}

                </div>

            </div>

        </section>


    );
}

export default PanelResumen;

/*
1. ¿Qué hace reduce()?
Recorre un array y va acumulando un resultado.

Imagina que tenemos estos productos:
Producto	Stock
Camiseta	10
Pantalón	5
Teclado	8

Queremos obtener: 10 + 5 + 8 = 23 unidades.
2. ¿Qué significa cada elemento?
- productos: nuestro array de productos.
- reduce(): el método que recorre el array y acumula un resultado.
- total: el acumulador, donde guardamos la suma.
- producto: el producto que estamos recorriendo en ese momento.
- Number(producto.stock): convierte el stock a número.
- 0: valor inicial del acumulador.

¿Por qué utilizamos Number()?
Porque los datos que recibimos de PHP pueden llegar como cadenas de texto.

Por ejemplo, "10" es un texto, mientras que 10 es un número.

Con Number() nos aseguramos de que JavaScript realice una suma numérica.
*/