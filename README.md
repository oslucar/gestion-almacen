# Gestión de almacén

Aplicación web para gestionar los productos de una pequeña tienda. Permite administrar el catálogo, controlar las existencias y registrar los movimientos de stock.

## Tecnologías utilizadas

- **Frontend:** React y JavaScript.
- **Backend:** PHP.
- **Base de datos:** MySQL.
- **Entorno de desarrollo:** Vite y XAMPP.
- **Comunicación:** API mediante peticiones HTTP.

## Funcionalidades

- Crear, consultar, editar y eliminar productos.
- Gestionar categorías y marcas.
- Buscar y filtrar productos por nombre, marca y categoría.
- Registrar entradas y salidas de mercancía.
- Consultar el historial de movimientos de stock.
- Mostrar avisos cuando las existencias de un producto son inferiores a 5 unidades.
- Consultar un panel resumen con información del almacén.

## Requisitos

Para ejecutar el proyecto necesitas:

- [Node.js](https://nodejs.org/)
- [XAMPP](https://www.apachefriends.org/)
- Un navegador web.

## Instalación y configuración

### 1. Descargar el proyecto

Descarga el repositorio y descomprime la carpeta en el directorio `htdocs` de XAMPP.

### 2. Configurar la base de datos

1. Inicia Apache y MySQL desde XAMPP.
2. Accede a `http://localhost/phpmyadmin`.
3. Crea una base de datos llamada `gestion_almacen`.
4. Selecciona la base de datos e importa el archivo `database/gestion_almacen.sql`.

### 3. Configurar la conexión PHP

Dentro de `backend/config/`, encontrarás el archivo `conexion.example.php`.

Haz una copia, renómbrala como `conexion.php` y configura los datos de conexión de tu MySQL:

- Host
- Nombre de la base de datos
- Usuario
- Contraseña

### 4. Instalar las dependencias de React

Abre una terminal en la carpeta principal del proyecto y ejecuta:

npm install

### 5. Iniciar la aplicación

Desde esa misma carpeta ejecuta:

npm run dev

Vite mostrará la dirección local para acceder a la aplicación, normalmente:

`http://localhost:5173`

Asegúrate de mantener Apache y MySQL activos mientras utilizas la aplicación.

## Autor

Proyecto personal desarrollado como parte del aprendizaje de Desarrollo de Aplicaciones Web (DAW).