
CREATE DATABASE IF NOT EXISTS plaza_calzado
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE plaza_calzado;

CREATE TABLE Categoria (
    idCategoria INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre      VARCHAR(100) NOT NULL,
    PRIMARY KEY (idCategoria),
    CONSTRAINT uq_categoria_nombre UNIQUE (nombre)
) ENGINE=InnoDB;

CREATE TABLE Marca (
    idMarca INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre  VARCHAR(100) NOT NULL,
    PRIMARY KEY (idMarca),
    CONSTRAINT uq_marca_nombre UNIQUE (nombre)
) ENGINE=InnoDB;

CREATE TABLE Talla (
    idTalla       INT UNSIGNED NOT NULL AUTO_INCREMENT,
    numerodetalla INT NOT NULL,
    PRIMARY KEY (idTalla),
    CONSTRAINT uq_talla_numero UNIQUE (numerodetalla)
) ENGINE=InnoDB;


CREATE TABLE Usuario (
    idUsuario  INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre     VARCHAR(100) NOT NULL,
    apellido   VARCHAR(100) NOT NULL,
    email      VARCHAR(254) NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    PRIMARY KEY (idUsuario),
    CONSTRAINT uq_usuario_email UNIQUE (email)
) ENGINE=InnoDB;


CREATE TABLE Producto (
    idProducto  INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre      VARCHAR(100) NOT NULL,
    descripcion TEXT NOT NULL,
    precio      DECIMAL(10,2) NOT NULL,
    estado      ENUM('publicado', 'retirado') NOT NULL,
    idCategoria INT UNSIGNED NOT NULL,
    idMarca     INT UNSIGNED NOT NULL,
    PRIMARY KEY (idProducto),
    CONSTRAINT chk_producto_precio CHECK (precio > 0),
    CONSTRAINT uq_producto_nombre_marca UNIQUE (nombre, idMarca),
    CONSTRAINT fk_producto_categoria
        FOREIGN KEY (idCategoria) REFERENCES Categoria (idCategoria)
        ON DELETE RESTRICT,
    CONSTRAINT fk_producto_marca
        FOREIGN KEY (idMarca) REFERENCES Marca (idMarca)
        ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE Imagen (
    idImagen   INT UNSIGNED NOT NULL AUTO_INCREMENT,
    urlImagen  VARCHAR(2048) NOT NULL,
    idProducto INT UNSIGNED NOT NULL,
    PRIMARY KEY (idImagen),
    CONSTRAINT fk_imagen_producto
        FOREIGN KEY (idProducto) REFERENCES Producto (idProducto)
        ON DELETE CASCADE
) ENGINE=InnoDB;


CREATE TABLE ProductoTalla (
    idProducto INT UNSIGNED NOT NULL,
    idTalla    INT UNSIGNED NOT NULL,
    stock      INT UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (idProducto, idTalla),
    CONSTRAINT fk_productotalla_producto
        FOREIGN KEY (idProducto) REFERENCES Producto (idProducto)
        ON DELETE CASCADE,
    CONSTRAINT fk_productotalla_talla
        FOREIGN KEY (idTalla) REFERENCES Talla (idTalla)
        ON DELETE RESTRICT
) ENGINE=InnoDB;

ALTER TABLE Usuario
ADD COLUMN rol ENUM('administrador', 'cliente') NOT NULL;

INSERT INTO Categoria (nombre) VALUES
('Tenis'),
('Sandalias'),
('Tacones'),
('Botas');


INSERT INTO Marca (nombre) VALUES
('Nike'),
('Adidas'),
('Puma'),
('Converse');

INSERT INTO Talla (numerodetalla) VALUES
(32),
(33),
(34),
(35),
(36),
(37),
(38),
(39),
(40);

