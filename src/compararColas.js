const Cola = require("./Cola");

const cantidad = 100000;

const cola = new Cola();

console.time("cola con nodos");

for (let i = 0; i < cantidad; i++) {
    cola.encolar(i);
}

while (!cola.estaVacia()) {
    cola.desencolar();
}

console.timeEnd("cola con nodos");

const arreglo = [];

console.time("cola con arreglo");

for (let i = 0; i < cantidad; i++) {
    arreglo.push(i);
}

while (arreglo.length > 0) {
    arreglo.shift();
}

console.timeEnd("cola con arreglo");