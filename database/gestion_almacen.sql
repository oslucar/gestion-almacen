-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 26-11-2026 a las 17:08:01
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `gestion_almacen`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id`, `nombre`) VALUES
(1, 'Ropa'),
(2, 'Periféricos'),
(3, 'Monitores'),
(4, 'Informática'),
(23, 'Creative'),
(25, 'Altavoces'),
(27, 'Mochilas'),
(29, 'Hogar');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `marcas`
--

CREATE TABLE `marcas` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `marcas`
--

INSERT INTO `marcas` (`id`, `nombre`) VALUES
(1, 'Nike'),
(2, 'Levi\'s'),
(3, 'Logitech'),
(4, 'Asus'),
(5, 'Samsung'),
(6, 'Adidas'),
(7, 'Bose'),
(10, 'Samsonite');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `movimientos_stock`
--

CREATE TABLE `movimientos_stock` (
  `id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `tipo` enum('entrada','salida') NOT NULL,
  `cantidad` int(11) NOT NULL,
  `fecha` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `movimientos_stock`
--

INSERT INTO `movimientos_stock` (`id`, `producto_id`, `tipo`, `cantidad`, `fecha`) VALUES
(4, 19, 'entrada', 10, '2026-11-21 10:39:09'),
(14, 20, 'entrada', 3, '2026-11-22 11:23:04'),
(15, 30, 'entrada', 2, '2026-11-22 11:23:12'),
(16, 37, 'entrada', 4, '2026-11-22 11:23:23'),
(17, 37, 'salida', 2, '2026-11-22 11:23:41'),
(18, 30, 'salida', 2, '2026-11-22 11:23:51'),
(19, 20, 'salida', 3, '2026-11-22 11:23:59'),
(20, 20, 'entrada', 5, '2026-11-22 12:34:14'),
(21, 30, 'entrada', 2, '2026-11-22 12:34:38'),
(22, 37, 'entrada', 2, '2026-11-22 12:34:47'),
(23, 37, 'salida', 3, '2026-11-22 12:34:57'),
(24, 30, 'salida', 2, '2026-11-22 12:35:06'),
(25, 20, 'salida', 5, '2026-11-22 12:35:18'),
(26, 20, 'entrada', 4, '2026-11-22 12:35:29'),
(27, 20, 'salida', 4, '2026-11-22 12:35:42'),
(28, 18, 'salida', 6, '2026-11-23 12:03:15'),
(29, 18, 'entrada', 6, '2026-11-23 12:04:43');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `fecha_creacion` datetime NOT NULL DEFAULT current_timestamp(),
  `categoria_id` int(11) DEFAULT NULL,
  `marca_id` int(11) DEFAULT NULL,
  `stock_minimo` int(11) NOT NULL DEFAULT 5
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `stock`, `fecha_creacion`, `categoria_id`, `marca_id`, `stock_minimo`) VALUES
(17, 'Camiseta básica blanca', 'Camiseta de algodón de manga corta', 19.34, 22, '2026-11-05 12:16:23', 1, 2, 5),
(18, 'Pantalón vaquero azul', 'Pantalón vaquero clásico', 39.99, 10, '2026-11-05 12:16:23', 1, 2, 5),
(19, 'Teclado mecánico K120', 'Teclado mecánico con conexión USB', 49.99, 16, '2026-11-05 12:16:23', 2, 3, 5),
(20, 'Monitor IPS Gaming', 'Monitor gaming de 27\"', 225.45, 5, '2026-11-05 12:16:23', 3, 4, 5),
(30, 'Camisa', 'Camisa de manga larga varios colores', 20.00, 4, '2026-11-11 12:12:48', 1, 1, 5),
(33, 'Monitor Samsung 24 pulgadas', 'Monitor LED Full HD de 24 pulgadas', 129.99, 15, '2026-11-16 12:40:27', 3, 5, 5),
(35, 'PC Gaming Ryzen 5', 'Ordenador de sobremesa con procesador AMD Ryzen 5, 16 GB RAM y SSD de 1 TB', 899.99, 10, '2026-11-17 10:43:23', 4, 4, 5),
(36, 'Ratón MX Master 35', 'Ratón inalambrico ergonómico', 89.99, 15, '2026-11-18 09:07:04', 2, 3, 5),
(37, 'Mochila Explorer 30L', 'Mochila de viaje de 30 litros con varios compartimentos y material resistente al agua.', 49.95, 3, '2026-11-20 12:10:24', 27, 10, 5),
(39, 'Auriculares inlámbricos', 'Auriculares Bluetooth con micrófono y estuche de carga', 39.95, 12, '2026-11-23 11:59:43', 2, 3, 5);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `marcas`
--
ALTER TABLE `marcas`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `movimientos_stock`
--
ALTER TABLE `movimientos_stock`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_movimientos_productos` (`producto_id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_productos_categorias` (`categoria_id`),
  ADD KEY `fk_productos_marcas` (`marca_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT de la tabla `marcas`
--
ALTER TABLE `marcas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `movimientos_stock`
--
ALTER TABLE `movimientos_stock`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `movimientos_stock`
--
ALTER TABLE `movimientos_stock`
  ADD CONSTRAINT `fk_movimientos_productos` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `fk_productos_categorias` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_productos_marcas` FOREIGN KEY (`marca_id`) REFERENCES `marcas` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
