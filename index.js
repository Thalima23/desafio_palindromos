class PalindromoChecker {

    verificarPalindromo(texto) {
        // Converte para string
        texto = String(texto);

        // Remove espaços e deixa tudo minúsculo
        texto = texto
            .toLowerCase()
            .replace(/\s+/g, ""); // remove todos os espaços

        // Se estiver vazio após limpar, é considerado palíndromo
        if (texto.length === 0) {
            return true;
        }

        // Verifica caracteres espelhados
        for (let i = 0; i < texto.length / 2; i++) {
            if (texto[i] !== texto[texto.length - 1 - i]) {
                return false;
            }
        }

        return true;
    }
}

const checker = new PalindromoChecker();

// ------------------------------
// TESTES – versão final
// ------------------------------

console.log("\n----- STRINGS COMUNS -----");
console.log("ana:", checker.verificarPalindromo("ana"));
console.log("radar:", checker.verificarPalindromo("radar"));
console.log("casa:", checker.verificarPalindromo("casa"));

console.log("\n----- NÚMEROS -----");
console.log("121:", checker.verificarPalindromo(121));
console.log("12321:", checker.verificarPalindromo(12321));
console.log("1234:", checker.verificarPalindromo(1234));

console.log("\n----- CASOS EXTREMOS -----");
console.log("string vazia:", checker.verificarPalindromo(""));
console.log("um caractere:", checker.verificarPalindromo("a"));
console.log("Maiúsculas/minúsculas ('Ovo'):", checker.verificarPalindromo("Ovo"));
console.log("Frase com espaços ('A sacada da casa'):", checker.verificarPalindromo("A sacada da casa"));
console.log("Frase com espaços ('Socorram-me subi no onibus em marrocos'):", checker.verificarPalindromo("Socorram-me subi no onibus em marrocos"));
console.log("Com números e letras ('123abccba321'):", checker.verificarPalindromo("123abccba321"));

console.log("\n----- FIM DOS TESTES -----\n");
