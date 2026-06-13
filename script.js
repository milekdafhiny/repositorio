// Aguarda todo o HTML ser carregado antes de rodar o script
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ANIMAÇÃO DE ENTRADA (Efeito Suave)
    const todosCartoes = document.querySelectorAll('.cartao');
    
    todosCartoes.forEach((cartao, indice) => {
        // Define um pequeno atraso para cada cartão aparecer um depois do outro
        setTimeout(() => {
            cartao.style.opacity = "1";
            cartao.style.transform = "translateY(0)";
        }, indice * 150); // 150 milissegundos de intervalo
    });

    // 2. SISTEMA DE FILTRO INTERATIVO
    const botoesFiltro = document.querySelectorAll('.botao-filtro');

    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', () => {
            // Remove a classe 'ativo' do botão anterior e coloca no clicado
            document.querySelector('.botao-filtro.ativo').classList.remove('ativo');
            botao.classList.add('ativo');

            // Pega a categoria do botão (ex: 'sucessao', 'produtividade', etc)
            const categoriaAlvo = botao.getAttribute('data-alvo');

            todosCartoes.forEach(cartao => {
                // Se for 'todos' ou o cartão tiver a classe da categoria, ele aparece
                if (categoriaAlvo === 'todos' || cartao.classList.contains(categoriaAlvo)) {
                    cartao.style.display = "flex";
                    // Pequeno timer para a animação de fade-in funcionar ao reaparecer
                    setTimeout(() => {
                        cartao.style.opacity = "1";
                        cartao.style.transform = "translateY(0)";
                    }, 50);
                } else {
                    // Esconde os cartões que não pertencem à categoria clicada
                    cartao.style.opacity = "0";
                    cartao.style.transform = "translateY(20px)";
                    cartao.style.display = "none";
                }
            });
        });
    });
});