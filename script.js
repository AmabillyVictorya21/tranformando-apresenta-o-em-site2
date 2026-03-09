// Seleciona o botão e o corpo da página
const botao = document.getElementById('botaoInterativo');

// Adiciona um evento de clique
botao.addEventListener('click', function() {
    // 1. Muda a cor de fundo do site aleatoriamente
    const cores = ['#84a083', '#546632', '#567758', '#61775b'];
    const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
    
    document.body.style.backgroundColor = corAleatoria;

    // 2. Mostra uma mensagem de alerta
    alert("Parabéns! Você ativou o efeito especial do trabalho! 🚀");
    
    // 3. Muda o texto do botão
    botao.innerText = "Inicie!";
});

// Comentário: Esse código "escuta" quando o usuário clica no botão 
// e executa as funções de mudar cor e exibir o alerta.
