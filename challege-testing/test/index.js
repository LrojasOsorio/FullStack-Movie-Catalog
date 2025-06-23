

class CarritoCompra {
    constructor() {
        this.carrito = [];
    }

    agregarProducto(producto, precio) {
        this.carrito.push({ producto, precio });
    }

    calcularTotal() {
        const total = this.carrito.reduce((sum, item) => sum + item.precio, 0);
        return total;
    }

    aplicarDescuento(porcentaje) {
        const total = this.calcularTotal();
        const totalConDescuento = total - (total * porcentaje / 100);
        return totalConDescuento;
    }
}


const miCarrito = new CarritoCompra();


miCarrito.agregarProducto("Leche", 4000);
miCarrito.agregarProducto("Huevos", 3500);
miCarrito.agregarProducto("Pan", 2000);


console.log("Total sin descuento: $" + miCarrito.calcularTotal());


console.log("Total con 10% de descuento: $" + miCarrito.aplicarDescuento(10));

module.exports = CarritoCompra