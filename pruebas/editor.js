const RegistroClinico = require("../src/RegistroClinico");
const Editor = require("../src/Editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { motivo: "Consulta A" };
const B = { motivo: "Consulta B" };
const C = { motivo: "Consulta C" };

function mostrar() {
    const historial = registro.obtenerHistorial("Lola");

    console.log(
        "historial:",
        historial ? historial.aArreglo() : []
    );

    console.log("deshacer:", editor.deshacerPila.tamanio());
    console.log("rehacer:", editor.rehacerPila.tamanio());
}

editor.agregar("Lola", A);
mostrar();

editor.agregar("Lola", B);
mostrar();

editor.eliminar("Lola", dato => dato === A);
mostrar();

editor.deshacer();
mostrar();

editor.deshacer();
mostrar();

editor.rehacer();
mostrar();

editor.agregar("Lola", C);
mostrar();

editor.rehacer();
mostrar();