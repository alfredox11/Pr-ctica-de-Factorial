//seleccionamos los elementos del DOM que vamos a utilizar
const inputNumber = document.getElementById("numeroInput"); //  caja de texto para ingresar el número
const botonCalcular = document.getElementById("calcularBtn"); // botón para calcular el factorial
const divResultado = document.getElementById("resultado"); //donde se mostrará el resultado

/**
 * función para calcular el factorial de un número
 * @param {number} n - número del cual se quiere calcular el factorial
 * @returns {number} - resultado del factorial
 */

function factorial(n){
    //el factorial de 0 o 1 siempre es 1
    if (n === 0 || n === 1) {
        return 1;
    }
    // inicializamos el resultado en 1
    let resultado = 1;
    // multiplicamos todos los números desde 2 hasta n
    for (let i = 2; i <= n; i++) {
        resultado *= i; // resultado = resultado * i;
    }
    return resultado;
}

/**
 * funcion para validar si la entrada es un número entero positivo
 * @param {string} input - valor ingresado en la caja de texto
 * @returns {boolean} - true si es un número entero positivo, false en caso contrario
 */
function esNumeroEnteroPositivo(valor) {
    //convertimos el valor a un número entero
    const numero = Number(valor);

    //verificamos tres condiciones:
    //1. Que no sea NaN (Not a Number)
    //2. Que sea entero (sin decimales)
    //3. Que sea positivo (mayor o igual a 0)
    return !isNaN(numero) && Number.isInteger(numero) && numero >= 0;
}

//añadimos un "listener" al botón para que al hacer click se ejecute la función
botonCalcular.addEventListener("click", function() {
    //recuperamos el valor ingresado en la caja de texto
    const valorIngresado = inputNumber.value;

    //validamos la entrada
    if (!esNumeroEnteroPositivo(valorIngresado)) {
        //si el valor es inválido, mostramos un mensaje de error en el DOM y consola
        divResultado.textContent = "Por favor, ingresa un número entero positivo.";
        divResultado.classList.add("error"); //agregamos una clase para estilizar el mensaje de error
        console.error("Entrada inválida: debe ser un número entero positivo.");
        return; //salimos de la función para no continuar
    }
    //si el valor es valido, lo convertimos a número
    const numero = Number(valorIngresado);

    //calculamos el factorial usuando la función definida arriba
    const resultado = factorial(numero);

    //mostramos el resultado tanto en el DOM como en la consola
    divResultado.classList.remove("error"); //removemos la clase de error si estaba presente
    divResultado.textContent = `El factorial de ${numero} es ${resultado}.`;
    console.log(`El factorial de ${numero} es ${resultado}.`);
});