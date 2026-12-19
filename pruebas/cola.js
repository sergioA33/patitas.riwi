const Cola = require("../src/Cola");

const cola = new Cola();

cola.encolar({
    mascota: "Lola",
    tutor: "Carlos",
    horaLlegada: "8:00",
    motivo: "Vacunacion"
});

cola.encolar({
    mascota: "Toby",
    tutor: "Andres",
    horaLlegada: "8:10",
    motivo: "Control"
});

cola.encolar({
    mascota: "Mia",
    tutor: "Laura",
    horaLlegada: "8:20",
    motivo: "Revision"
});

cola.encolar({
    mascota: "Max",
    tutor: "Pedro",
    horaLlegada: "8:30",
    motivo: "Consulta"
});

cola.encolar({
    mascota: "Luna",
    tutor: "Ana",
    horaLlegada: "8:40",
    motivo: "Vacunacion"
});

console.log("turnos en espera:", cola.tamanio());

while (!cola.estaVacia()) {
    console.log("atendiendo:", cola.desencolar());
}

console.log("cola vacia:", cola.estaVacia());
console.log("desencolar vacia:", cola.desencolar());