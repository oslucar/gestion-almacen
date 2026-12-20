
import { useState, useEffect } from 'react'
import CrearProducto from './crearProducto'
import EditarProducto from './EditarProducto'
import BuscadorProductos from './BuscadorProductos'
import CrearCategoria from './CrearCategoria'
import CrearMarca from './CrearMarca'
import { obtenerCategorias, obtenerMarcas } from './service/categoriasMarcas'
import RegistrarMovimiento from './RegistrarMovimiento';
import PanelResumen from './PanelResumen'
import './App.css'

function App() {

    // Creamos el estado para almacenar los productos recibidos desde PHP
    const [productos, setProductos] = useState([])
    const [productoEditar, setProductoEditar] = useState(null)
    // null porque inicialmente no tenemos ningún producto seleccionado para editar
    const [productosFiltrados, setProductosFiltrados] = useState(null)
    const [categorias, setCategorias] = useState([]);
    const [marcas, setMarcas] = useState([]);
    const [productoMovimiento, setProductoMovimiento] = useState(null);

    // Creamos un Estado que actúa como señal para actualizar los movimientos
    const[actualizarMovimientos, setActualizarMovimientos] = useState(0)

    // Obtener categorías y actualizar el estado
    function actualizarCategorias() {

        obtenerCategorias().then(data => setCategorias(data));

    }

    // Obtener categorías y actualizar el estado
    function actualizarMarcas() {

        obtenerMarcas().then(data => setMarcas(data));

    }

    // Función para obtener los productos desde PHP
    function obtenerProductos() {

        // Realizamos la petición asíncrona al backend PHP
        fetch("/backend/api/productos.php")

            .then(response => response.json()) // Convertimos la respuesta JSON a un objeto JavaScript

            .then(data => setProductos(data)) // Actualizamos el estado con los productos recibidos

            .catch(error => console.error("Error al obtener los productos:", error)) // Capturamos posibles errores

    }


    function eliminarProducto(id) {

        const confirmar = confirm("¿Estás seguro de que quieres eliminar este producto?");
        // confirm(), una función integrada del navegador que muestra una ventana con dos
        // opciones: Aceptar y Cancelar.

        if (confirmar) { // si le damos a aceptar devuelve true / Cancelar false

            console.log("ID del producto que vamos a eliminar:", id);

            const formulario = new FormData(); // FormData almacena datos en forma de pares nombre-valor

            formulario.append("id", id); // append() añade el par "id" (nombre del campo)
            // y id (valor del campo)

            fetch("/backend/api/eliminar_producto.php", {
                method: "POST",
                body: formulario
            })
                .then(async response => {
                    const datos = await response.json();

                    // Comprobamos si la respuesta HTTP ha sido correcta
                    if (!response.ok) {
                        /*response.ok es una propiedad de JavaScript que nos permite comprobar si la
                          respuesta HTTP del servidor ha sido correcta.

                          Devuelve un valor booleano:
                            - true: la respuesta tiene un código HTTP entre 200 y 299.
                            - false: la respuesta tiene un código HTTP fuera de ese rango.*/
                        throw new Error(datos.error);
                    }

                    return datos;// Entrega los datos al siguiente .then().
                                 // Como la función flecha tiene varias instrucciones y utilizamos llaves {},
                                 // debemos escribir return para devolver el resultado.
                                 // Si utilizamos una función flecha con una sola expresión y sin llaves,
                                 // JavaScript devuelve el resultado(return) automáticamente.
                })
                .then(data => {
                    console.log(data);
                    obtenerProductos();
                })
                .catch(error => {
                    console.error("Error al eliminar el producto:", error);
                    alert(error.message);
                });
        }
    }


    useEffect(() => {

        obtenerProductos()
        actualizarCategorias();
        actualizarMarcas();

    }, []) // Array de dependencias vacío: se ejecuta al montar el componente

    // Comprobamos que la conexión entre React, PHP y MySQL funciona correctamente
    console.log(productos)
    console.log(categorias)
    console.log(marcas)
    console.log(productoEditar)

    // Contamos los productos con stock bajo
    const totalStockBajo = productos.filter(
        producto => producto.stock_bajo === 1
    ).length;

    const productosMostrar = productosFiltrados === null
        ? productos
        : productosFiltrados

    return (
        <div className='app-container'>


            {/* Cabecera */}
            <header className="app-header">
                <h1>Gestión de almacén</h1>
                <p>Aplicación de gestión de productos</p>
            </header>

            <PanelResumen productos={productos}
                          totalStockBajo={totalStockBajo}
                          actualizarMovimientos={actualizarMovimientos}
            />

            {/* Formularios */}
            <section> {/* section agrupa contenido relacionado */}

                <CrearProducto
                    obtenerProductos={obtenerProductos}
                    categorias={categorias}
                    marcas={marcas}
                />

                {/* Renderizado condicional y ventana modal para editar productos*/}
                {productoEditar && (
                    <div className="modal-overlay">

                        <div className="modal-content">
                            <EditarProducto key={productoEditar.id}
                                /* key permite que React identifique el formulario según el ID del producto.
                                Cuando selecciones otro producto, React desmontará el formulario anterior
                                y creará uno nuevo con los datos correspondientes.
                                */
                                productoEditar={productoEditar}
                                obtenerProductos={obtenerProductos}
                                setProductoEditar={setProductoEditar}
                                categorias={categorias}
                                marcas={marcas}
                            />
                        </div>
                    </div>
                )}

                {productoMovimiento && (
                    <RegistrarMovimiento
                        productoMovimiento={productoMovimiento}
                        setProductoMovimiento={setProductoMovimiento}
                        obtenerProductos={obtenerProductos}
                        setActualizarMovimientos={setActualizarMovimientos}
                    />
                )}

            </section>

            {/* Listado de productos */}
            <section className="products-section">

                <h2>Gestión de categorías y marcas</h2>

                {/*Crear categoría*/}
                <CrearCategoria actualizarCategorias={actualizarCategorias} categorias={categorias} />
                <CrearMarca actualizarMarcas={actualizarMarcas} marcas={marcas} />

                <h2>Listado de productos</h2>

                {totalStockBajo > 0 && (
                    <div className="aviso-general-stock">

                        <div className="aviso-stock-titulo">
                            <span className="aviso-stock-icono">!</span>
                            <strong>Atención: stock bajo</strong>
                            <span className="aviso-stock-cantidad">
                                {totalStockBajo} productos
                            </span>
                        </div>

                        <p>
                            Hay productos con pocas existencias.
                            Revisa sus cantidades para evitar quedarte sin unidades.
                        </p>

                    </div>
                )}

                {/*Buscador*/}
                <BuscadorProductos productos={productos} setProductosFiltrados={setProductosFiltrados} />

                <div className='table-container'>
                    <table className='products-table'>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Descripción</th>
                                <th>Categoría</th>
                                <th>Marca</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {productosMostrar.map(producto => (

                                // Generamos una fila por cada producto
                                <tr key={producto.id}>
                                    <td>{producto.id}</td>
                                    <td>{producto.nombre}</td>
                                    <td className='tamaño'>{producto.descripcion}</td>
                                    <td>{producto.categoria}</td>
                                    <td>{producto.marca}</td>
                                    <td className="precio-producto">
                                        {producto.precio} €
                                    </td>
                                    <td>
                                        <div className="stock-container">
                                            {producto.stock}

                                            {producto.stock_bajo === 1 && (
                                                <span className="aviso-stock-bajo">
                                                    Stock bajo
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td>
                                        <button className='btn-edit'
                                            onClick={() => setProductoEditar(producto)}>Editar
                                        </button>
                                        <button className='btn-delete'
                                            onClick={() => eliminarProducto(producto.id)}>Eliminar
                                        </button>
                                        <button className="btn-stock"
                                            onClick={() => setProductoMovimiento(producto)}>
                                            Stock
                                        </button>
                                    </td>
                                </tr>

                            ))}
                        </tbody>
                    </table>
                </div>

            </section>

        </div>
    )

}

export default App

