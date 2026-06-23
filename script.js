function ordena_por_columna(columna) {

    //1. Recogemos el elemento padre (tabla) donde quitaremos y pondremos los hijos (filas)
    let tabla = document.querySelector("table");

    //2. Recogemos los elementos hijo (filas) y los almacenamos en un array.
    let filas = Array.from(document.getElementsByClassName("row"));
    
    //3. BUBBLESORT: Algoritmo de ordenación burbuja (Esto se aprende de memoria):
    // Recorrer e intercambias solo adyacentes. De este modo en cada iteración te aseguras
    // que el último elemento siempre estará ordenado. Por ello le restas (-i)
    for (let i = 0; i < filas.length - 1; i++) {
        for (let j = 0; j < filas.length - 1 - i; j++) {

            //3.1. Comparamos los elementos que ocupan la columna dada
            //en la posición actual (j) y su adyacente (j+1)
            let valor1 = filas[j].children[columna].textContent;
            let valor2 = filas[j + 1].children[columna].textContent;

            //3.2. Típico intercambio de variables con variable auxiliar.
            // Observa que solo intercambias fila (mantiene la correlación entre columnas)
            if (valor1.localeCompare(valor2) > 0) {
                let aux = filas[j];
                filas[j] = filas[j + 1];
                filas[j + 1] = aux;
            }
        }
    }

    //4. Simplemente colocamos los elementos de nuevo en el elemento padre (table)
    for (let fila of filas) {
        tabla.appendChild(fila);
    }
}