const carritoCompra = require("./index")

describe('CarritoCompra', () => {
    let carrito; 

    beforeEach(() => {
        carrito = new carritoCompra(); 



    }); 

    test("Debe calcular el total correctamente sin descuento", () => {
        carrito.agregarProducto("Leche", 4000); 
        carrito.agregarProducto("Huevos", 3500); 
        carrito.agregarProducto("Pan", 2000); 
        expect(carrito.calcularTotal()).toBe(9500);
    });

    test("Debe apliar correctamente el descuento del 10", () => {
         carrito.agregarProducto("Leche", 4000); 
        carrito.agregarProducto("Huevos", 3500); 
        carrito.agregarProducto("Pan", 2000); 
        expect(carrito.aplicarDescuento(10)).toBe(8550); 
    })

    test("Debe dar 0 si el carrito esta vacio", () => {
        expect(carrito.calcularTotal()).toBe(0);
        expect(carrito.aplicarDescuento(10)).toBe(0); 
    })
})