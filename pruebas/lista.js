const assert = require("assert");
const ListaEnlazada = require("../src/ListaEnlazada");

const lista = new ListaEnlazada();

assert.strictEqual(lista.estaVacia(), true);
assert.strictEqual(lista.obtenerTamanio(), 0);

lista.agregarAlFinal("Lola");
assert.strictEqual(lista.cabeza.dato, "Lola");
assert.strictEqual(lista.cola.dato, "Lola");
assert.strictEqual(lista.obtenerTamanio(), 1);

lista.agregarAlInicio("Toby");
assert.deepStrictEqual(lista.aArreglo(), ["Toby", "Lola"]);

lista.agregarAlFinal("Mia");
assert.deepStrictEqual(lista.aArreglo(), ["Toby", "Lola", "Mia"]);

assert.strictEqual(lista.buscar(dato => dato === "Lola"), "Lola");

lista.insertarDespuesDe(
    dato => dato === "Lola",
    "Max"
);

assert.deepStrictEqual(
    lista.aArreglo(), ["Toby", "Lola", "Max", "Mia"]
);

lista.insertarDespuesDe(
    dato => dato === "Mia",
    "Nina"
);

assert.strictEqual(lista.cola.dato, "Nina");

const vacia = new ListaEnlazada();
assert.strictEqual(vacia.eliminar(dato => dato === "Lola"), null);

const unica = new ListaEnlazada();
unica.agregarAlFinal("Lola");
assert.strictEqual(unica.eliminar(dato => dato === "Lola"), "Lola");
assert.strictEqual(unica.cabeza, null);
assert.strictEqual(unica.cola, null);

assert.strictEqual(lista.eliminar(dato => dato === "Toby"), "Toby");
assert.strictEqual(lista.cabeza.dato, "Lola");

assert.strictEqual(lista.eliminar(dato => dato === "Nina"), "Nina");
assert.strictEqual(lista.cola.dato, "Mia");
assert.strictEqual(lista.cola.siguiente, null);

assert.strictEqual(lista.eliminar(dato => dato === "Carlos"), null);

assert.strictEqual(lista.obtenerTamanio(), 3);
assert.deepStrictEqual(lista.aArreglo(), ["Lola", "Max", "Mia"]);

console.log("todas las pruebas fueron correctas");