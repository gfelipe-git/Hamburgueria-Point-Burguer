
let botaoCardapio = document.querySelector('#btn-cardapio');
let botaoDelivery = document.querySelector('#btn-delivery');
let botaoConheca = document.querySelector('#btn-conheca');

botaoCardapio.addEventListener('click', () => {
    window.location.href = 'cardapio.html';
});

botaoDelivery.addEventListener('click', () => {
    window.location.href = 'delivery.html';
});

let logomarcaPointBurguer = document.querySelector('.logomarca-pointburguer');

logomarcaPointBurguer.addEventListener('click', () => {
    window.location.href = 'index.html';
});

if (botaoConheca) {
    botaoConheca.addEventListener('click', () => {
        window.location.href = 'cardapio.html';
    });
}

let botaoAdicionar = document.querySelectorAll('.btn-adicionar');

botaoAdicionar.forEach(botao => {
    botao.addEventListener('click', () => {
        let nomeProduto = botao.dataset.produto;

        let produtoExistente = pedido.find(produto => produto.nome === nomeProduto);

        if (produtoExistente) {
            produtoExistente.quantidade++;
        }
        else {
            pedido.push({
                nome: nomeProduto,
                quantidade: 1
            });
        }
        atualizarCarrinho();
        mostrarNotificacao(nomeProduto);
        console.log(pedido);
    });
})


let pedido = [];

let listaPedido = document.querySelector('#lista-pedido');
let botaoAbrirCarrinho = document.querySelector('#btn-abrir-carrinho');
let botaoFecharCarrinho = document.querySelector('#btn-fechar-carrinho');
let fundoCarrinho = document.querySelector('#fundo-carrinho');

botaoAbrirCarrinho.addEventListener('click', () => {
    fundoCarrinho.classList.add('aberto');
});

botaoFecharCarrinho.addEventListener('click', () => {
    fundoCarrinho.classList.remove('aberto');
});

fundoCarrinho.addEventListener('click', (event) => {
    if (event.target === fundoCarrinho) {
        fundoCarrinho.classList.remove('aberto');
    }
});

function atualizarCarrinho() {
    let totalItens = pedido.reduce((total, produto) => {
        return total + produto.quantidade;
    }, 0);

    botaoAbrirCarrinho.textContent = `Meu Pedido (${totalItens})`;
    listaPedido.innerHTML = '';

    if (pedido.length === 0) {
        listaPedido.innerHTML = '<p>Nenhum produto adicionado.</p>';
    }

    pedido.forEach((produto, indice) => {
        listaPedido.innerHTML += `
            <div class="item-pedido">
                <p>${produto.nome} - Quantidade: ${produto.quantidade}</p>
                <button class="btn-remover" data-indice="${indice}">Remover</button>
            </div>
        `;
    });

    let botoesRemover = document.querySelectorAll('.btn-remover');

    botoesRemover.forEach(botao => {
        botao.addEventListener('click', () => {
            let indice = Number(botao.dataset.indice);

            pedido[indice].quantidade--;

            if (pedido[indice].quantidade === 0) {
                pedido.splice(indice, 1);
            }

            atualizarCarrinho();
        });
    });
}

let botaoFinalizarPedido = document.querySelector('#btn-finalizar-pedido');
let campoObservacoes = document.querySelector('#observacoes');

botaoFinalizarPedido.addEventListener('click', () => {
    if (pedido.length === 0) {
        window.alert('Adicione pelo menos um produto ao pedido!');
        return;
    }

    let mensagem = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';

    pedido.forEach(produto => {
        mensagem += `${produto.quantidade}x ${produto.nome}\n`
    });

    mensagem += '\nObersevacões: ' + campoObservacoes.value;

    let linkWhatsapp = `https://wa.me/5531973131043?text=${encodeURIComponent(mensagem)}`;

    window.open(linkWhatsapp, '_blank');

    pedido = [];
    campoObservacoes.value = '';
    atualizarCarrinho();
});

let botaoLimparPedido = document.querySelector('#btn-limpar-pedido');

botaoLimparPedido.addEventListener('click', () => {
    if (pedido.length === 0) {
        window.alert('Seu pedido está vazio!');
        return;
    }

    let confirmacao = window.confirm('Tem certeza que deseja apagar seu pedido?');

    if (confirmacao) {
        pedido = [];
        campoObservacoes.value = '';
        atualizarCarrinho();
    }
});

let notificacao = document.querySelector('#notificacao');
let mensagemNotificacao = document.querySelector('#mensagem-notificacao');

function mostrarNotificacao(nomeProduto) {
    mensagemNotificacao.textContent = `${nomeProduto} foi adicionado ao seu pedido.`;

    notificacao.classList.add('ativa');

    setTimeout(() => {
        notificacao.classList.remove('ativa');
    }, 3000);
}
