// 1. Crear un programa que calcule el Índice de Masa Corporal (IMC) de una
// persona y determine su categoría según la OMS.

function calcularIMC(peso, altura) {
    const imc = peso / (altura * altura);
    let categoria;

    if (imc < 18.5) {
        categoria = "Bajo peso";
    } else if (imc < 24.9) {
        categoria = "Peso normal";
    } else if (imc < 29.9) {
        categoria = "Sobrepeso";
    } else {
        categoria = "Obesidad";
    }

    return { imc, categoria };
}

// 2. Crear un programa que convierta temperaturas entre Celsius, Fahrenheit y
// Kelvin.

function convertirTemperatura(valor, unidadOrigen, unidadDestino) {
    let resultado;

    if (unidadOrigen === "Celsius") {
        if (unidadDestino === "Fahrenheit") {
            resultado = (valor * 9/5) + 32;
        } else if (unidadDestino === "Kelvin") {
            resultado = valor + 273.15;
        }
    } else if (unidadOrigen === "Fahrenheit") {
        if (unidadDestino === "Celsius") {
            resultado = (valor - 32) * 5/9;
        } else if (unidadDestino === "Kelvin") {
            resultado = (valor - 32) * 5/9 + 273.15;
        }
    } else if (unidadOrigen === "Kelvin") {
        if (unidadDestino === "Celsius") {
            resultado = valor - 273.15;
        } else if (unidadDestino === "Fahrenheit") {
            resultado = (valor - 273.15) * 9/5 + 32;
        }
    }

    return resultado;
}

// 3. (Opcional) Crear un programa que genere contraseñas seguras con diferentes
// niveles de complejidad.
