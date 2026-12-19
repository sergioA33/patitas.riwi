mini reto 1----------

se creo la clase nodo con los datos de cada atencion y el enlace al siguiente nodo. se conectaron manualmente las tres atenciones de lola y se recorrieron usando while. el total de las atenciones fue de $275.000. al romper el enlace del primer nodo, el recorrido se detuvo porque ya no podia llegar a los siguientes nodos.

---------mini reto 2--------------

se creo la clase lista enlazada con cabeza, cola y tamanio. se agregaron metodos para insertar al inicio y al final, recorrer los datos, convertir la lista en arreglo y consultar su tamaño. se hicieron pruebas con listas vacias, de un nodo y de varios nodos. agregar al inicio y al final tiene complejidad O(1).

---------mini reto 3-----------

se agregaron los metodos para buscar, insertar despues de un dato y eliminar elementos. se probaron casos como eliminar la cabeza, la cola, el unico nodo y buscar datos que no existen. tambien se corrigieron los enlaces para mantener la lista funcionando correctamente.

----------mini reto 4------------

se creo la clase registro clinico para guardar las atenciones de cada mascota usando listas enlazadas. se registraron los datos de lola, toby y mia, y se genero un reporte con la cantidad de atenciones, el costo total y la ultima vacunacion. se comparo el uso de listas enlazadas y arreglos, teniendo en cuenta sus ventajas y complejidades.


---------- mini reto 5 ----------

se creo la clase cola usando nodos y las referencias frente y final. se agregaron los metodos para encolar, desencolar, ver el primer turno, revisar si esta vacia y consultar su tamaño.

se probaron cinco turnos y salieron en el mismo orden en que llegaron. tambien se comprobo que desencolar una cola vacia devuelve null.

se comparo la cola con nodos y un arreglo usando 100.000 turnos. la cola con nodos fue mas rapida porque no necesita mover los elementos al desencolar.

---------- mini reto 6 ----------

se creo la clase recepcion con dos colas, una para urgencias y otra para consultas generales. las urgencias tienen prioridad, pero dentro de cada cola se respeta el orden de llegada.

se hizo una simulacion con siete mascotas y una atencion de 20 minutos por cada una. el orden obtenido fue toby, luna, kira, rocky, max, simon y nala.

el promedio de espera de urgencias fue de 8.33 minutos y el de consultas generales fue de 58.75 minutos. tambien se comprobo que ninguna mascota es atendida antes de llegar.

---------- mini reto 7 ----------

se creo la clase pila usando nodos. se agregaron los metodos para apilar, desapilar, ver el tope, revisar si esta vacia y consultar su tamaño.

tambien se creo el editor con dos pilas: una para deshacer y otra para rehacer. se probaron acciones de agregar, eliminar, deshacer y rehacer.

cuando se realiza una accion nueva despues de deshacer, se limpia la pila de rehacer para evitar recuperar cambios que ya no corresponden.

---------- mini reto 8 ----------

se integraron las colas, las pilas, las listas enlazadas, la recepcion y el editor en una sola simulacion.

se registraron las atenciones en los historiales de las mascotas. tambien se simulo un error al guardar una atencion en el historial de toby, se deshizo esa accion y se guardo correctamente en el historial de rocky.

se agrego una validacion para evitar errores cuando la sala esta vacia y se actualizo el readme con las nuevas funcionalidades y los comandos para ejecutar el proyecto.
