export default class Producto {
  constructor(datos = {}) {
    this.nombre = typeof datos.nombre === "string" ? datos.nombre.trim() : "";
    this.descripcion =
      typeof datos.descripcion === "string" ? datos.descripcion.trim() : "";
    this.precio = Number(datos.precio);
    this.estado = datos.estado === "retirado" ? "retirado" : "publicado";
    this.idCategoria = Number(datos.idCategoria);
    this.idMarca = Number(datos.idMarca);
    this.imagenes = Array.isArray(datos.imagenes)
      ? datos.imagenes
          .map((url) => (typeof url === "string" ? url.trim() : ""))
          .filter(Boolean)
      : [];
    this.tallas = Array.isArray(datos.tallas)
      ? datos.tallas.map(({ idTalla, stock }) => ({
          idTalla: Number(idTalla),
          stock: Number(stock),
        }))
      : [];
  }

  tieneCamposObligatorios() {
    return Boolean(this.nombre && this.descripcion && this.idCategoria && this.idMarca);
  }

  tienePrecioValido() {
    return this.precio > 0;
  }

  tieneStocksValidos() {
    return (
      this.tallas.length > 0 &&
      this.tallas.every(
        ({ idTalla, stock }) =>
          Number.isInteger(idTalla) &&
          Number.isInteger(stock) &&
          stock >= 0,
      )
    );
  }

  tieneAlMenosUnaTallaConStock() {
    return this.tallas.some(({ stock }) => stock > 0);
  }

  tieneImagenesValidas() {
    return this.imagenes.length > 0;
  }

  tieneTallasRepetidas() {
    const ids = this.tallas.map(({ idTalla }) => idTalla);
    return new Set(ids).size !== ids.length;
  }

  aDatosRepository() {
    return {
      nombre: this.nombre,
      descripcion: this.descripcion,
      precio: this.precio,
      estado: this.estado,
      idCategoria: this.idCategoria,
      idMarca: this.idMarca,
      imagenes: this.imagenes,
      tallas: this.tallas,
    };
  }
}
