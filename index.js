class PalindromoChecker {

    verificarPalindromo(texto) {
        // Tentativa inicial de verificar se é palíndromo
        for (let i = 0; i <= texto.length; i++) {
            if (texto[i] !== texto[texto.length - i]) {  
                return false;
            }
        }
        return true;
    }
}

const checker = new PalindromoChecker();

// Testes 
console.log("level" + checker.verificarPalindromo("level"));
console.log("banana" + checker.verificarPalindromo("banana"));
console.log("reviver" + checker.verificarPalindromo("reviver"));
console.log("python" + checker.verificarPalindromo("python"));
console.log("arara" + checker.verificarPalindromo("arara"));
console.log("carro" + checker.verificarPalindromo("carro"));
