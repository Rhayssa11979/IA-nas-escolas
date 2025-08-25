// Quando o botão for clicado, mostra uma frase aleatória
document.getElementById("msgBtn").addEventListener("click", function() {
    const frases = [
        "A inteligência artificial não substitui professores, mas pode ser uma grande aliada.",
        "Refletir sobre a IA é refletir sobre o futuro da educação.",
        "A tecnologia só faz sentido quando ajuda a humanidade.",
        "IA na escola pode abrir portas para novos jeitos de aprender.",
        "Usar inteligência artificial com sabedoria é preparar o amanhã."
    ];

    // Sorteia uma frase
    const aleatoria = frases[Math.floor(Math.random() * frases.length)];

    // Mostra na tela
    document.getElementById("mensagem").textContent = aleatoria;
});