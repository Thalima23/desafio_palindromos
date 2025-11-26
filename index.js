class PalindromoChecker {

    verificarPalindromo(texto) {
        // Normaliza o texto (opcional, mas ajuda)
        texto = texto.toLowerCase();

        for (let i = 0; i < texto.length / 2; i++) {
            if (texto[i] !== texto[texto.length - 1 - i]) {  
                return false;
            }
        }
        return true;
    }
}

const checker = new PalindromoChecker();

// Testes 
console.log("level: " + checker.verificarPalindromo("level"));
console.log("banana: " + checker.verificarPalindromo("banana"));
console.log("reviver: " + checker.verificarPalindromo("reviver"));
console.log("python: " + checker.verificarPalindromo("python"));
console.log("arara: " + checker.verificarPalindromo("arara"));
console.log("carro: " + checker.verificarPalindromo("carro"));
