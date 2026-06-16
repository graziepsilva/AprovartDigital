// ==========================================
// vendas.js - FRENTE DE CAIXA REPARADA
// ==========================================

let carrinho = []; 

// ====== 1. VITRINE, BUSCA E FILTROS ======
const searchInput = document.getElementById('pdvSearchInput');
const vitrineItems = document.querySelectorAll('.pdv-item');
const catPills = document.querySelectorAll('.cat-pill');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const termo = e.target.value.toLowerCase();
        vitrineItems.forEach(item => {
            const nome = item.getAttribute('data-nome').toLowerCase();
            const marca = item.getAttribute('data-marca').toLowerCase();
            if (nome.includes(termo) || marca.includes(termo)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

catPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
        catPills.forEach(p => p.classList.remove('active'));
        e.target.classList.add('active');
        const categoriaEscolhida = e.target.getAttribute('data-cat');
        
        vitrineItems.forEach(item => {
            const catItem = item.getAttribute('data-cat');
            if (categoriaEscolhida === 'Todos' || catItem === categoriaEscolhida) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});


// ====== 2. CONTROLE TOTAL DO CARRINHO ======
window.adicionarAoCarrinho = function(idProduto, nome, marca, preco, lotePadrao, titular) {
    const itemExistente = carrinho.find(item => item.id === idProduto);
    if (itemExistente) {
        itemExistente.qtd += 1; 
    } else {
        carrinho.push({
            id: idProduto,
            nome: nome,
            marca: marca,
            preco: preco,
            qtd: 1, 
            lote: lotePadrao,
            titular: titular
        });
    }
    atualizarCarrinhoVisual();
}

window.alterarQtd = function(idProduto, valor) {
    const item = carrinho.find(item => item.id === idProduto);
    if (item) {
        item.qtd += valor;
        if (item.qtd <= 0) {
            removerDoCarrinho(idProduto);
        } else {
            atualizarCarrinhoVisual();
        }
    }
}

window.removerDoCarrinho = function(idProduto) {
    carrinho = carrinho.filter(item => item.id !== idProduto);
    atualizarCarrinhoVisual();
}

window.limparCarrinho = function() {
    carrinho = [];
    atualizarCarrinhoVisual();
}

// Vincula o botão Esvaziar do cabeçalho
document.getElementById('btnEsvaziar').addEventListener('click', limparCarrinho);

function atualizarCarrinhoVisual() {
    const cartList = document.getElementById('cartActualList');
    const emptyMsg = document.getElementById('emptyCartMsg');
    const cartTotalValue = document.getElementById('cartTotalValue');
    const btnCheckout = document.getElementById('btnFinalizarVenda');

    // Se estiver vazio, zera tudo sem quebrar a estrutura
    if (carrinho.length === 0) {
        cartList.innerHTML = '';
        emptyMsg.style.display = 'block';
        cartTotalValue.textContent = 'R$ 0,00';
        btnCheckout.disabled = true;
        return;
    }

    // Se houver itens, oculta a mensagem de vazio e monta a lista
    emptyMsg.style.display = 'none';
    cartList.innerHTML = ''; 

    const marcasAgrupadas = {};
    let valorTotalGeral = 0;

    carrinho.forEach(item => {
        if (!marcasAgrupadas[item.marca]) {
            marcasAgrupadas[item.marca] = { itens: [], subtotal: 0, titular: item.titular };
        }
        marcasAgrupadas[item.marca].itens.push(item);
        
        const valorTotalItem = item.preco * item.qtd;
        marcasAgrupadas[item.marca].subtotal += valorTotalItem;
        valorTotalGeral += valorTotalItem;
    });

    for (const [nomeMarca, dadosMarca] of Object.entries(marcasAgrupadas)) {
        
        const brandGroup = document.createElement('div');
        brandGroup.className = 'cart-brand-group';

        const brandHeader = document.createElement('div');
        brandHeader.className = 'cart-brand-header';
        brandHeader.innerHTML = `
            <strong><i class="fa-solid fa-store"></i> ${nomeMarca}</strong>
            <span>R$ ${dadosMarca.subtotal.toFixed(2).replace('.', ',')}</span>
        `;
        brandGroup.appendChild(brandHeader);

        dadosMarca.itens.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            
            itemDiv.innerHTML = `
                <div class="cart-item-details">
                    <strong>${item.nome}</strong>
                    <select title="Alterar Validade/Lote" class="cart-lote-select">
                        <option>${item.lote}</option>
                        <option>Lote B (Manual)</option>
                    </select>
                </div>
                
                <div class="qtd-controls">
                    <button onclick="alterarQtd(${item.id}, -1)">-</button>
                    <span>${item.qtd}</span>
                    <button onclick="alterarQtd(${item.id}, 1)">+</button>
                </div>

                <div class="cart-item-price-act">
                    <span>R$ ${(item.preco * item.qtd).toFixed(2).replace('.', ',')}</span>
                    <button onclick="removerDoCarrinho(${item.id})" title="Remover"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
            brandGroup.appendChild(itemDiv);
        });

        const paymentActions = document.createElement('div');
        paymentActions.className = 'brand-payment-actions';
        paymentActions.innerHTML = `
            <button class="btn-pagamento pix" onclick="abrirModalPix('${nomeMarca}', '${dadosMarca.titular}', ${dadosMarca.subtotal})">
                <i class="fa-brands fa-pix"></i> Pix
            </button>
            <button class="btn-pagamento money" onclick="pagarEmDinheiro('${nomeMarca}', ${dadosMarca.subtotal})">
                <i class="fa-solid fa-money-bill"></i> Dinheiro
            </button>
        `;
        brandGroup.appendChild(paymentActions);

        cartList.appendChild(brandGroup);
    }

    // Garante a atualização em tempo real do total geral lá embaixo!
    cartTotalValue.textContent = `R$ ${valorTotalGeral.toFixed(2).replace('.', ',')}`;
    btnCheckout.disabled = false;
}

// ====== 3. MODAL PIX E GERADOR DE COMPROVANTES ======
const modalPixVenda = document.getElementById('modalPixVenda');
const closePixModal = document.getElementById('closePixModal');
const btnConfirmarPix = document.getElementById('btnConfirmarPix');
const pixAreaQR = document.getElementById('pixAreaQR');
const pixAreaSucesso = document.getElementById('pixAreaSucesso');
const btnWhatsApp = document.getElementById('btnWhatsApp');

let marcaAtualPix = '';
let valorAtualPix = 0;

window.abrirModalPix = function(marca, titular, valor) {
    marcaAtualPix = marca;
    valorAtualPix = valor;
    
    document.getElementById('pixMarcaNome').textContent = marca;
    document.getElementById('pixTitularNome').textContent = 'Titular: ' + titular;
    document.getElementById('pixValorPagar').textContent = `R$ ${valor.toFixed(2).replace('.', ',')}`;
    
    pixAreaQR.style.display = 'block';
    pixAreaSucesso.style.display = 'none';
    
    modalPixVenda.classList.add('active');
}

if (closePixModal) closePixModal.addEventListener('click', () => modalPixVenda.classList.remove('active'));

btnConfirmarPix.addEventListener('click', () => {
    pixAreaQR.style.display = 'none';
    pixAreaSucesso.style.display = 'flex';
});

btnWhatsApp.addEventListener('click', () => {
    const valorFormatado = valorAtualPix.toFixed(2).replace('.', ',');
    const textoMensagem = `Olá, ${marcaAtualPix}! 🌟\n\nTemos uma ótima notícia! Acabamos de realizar uma venda dos seus produtos aqui no balcão da Aprovart.\n\n💰 *Valor:* R$ ${valorFormatado}\n💳 *Pagamento:* Pix Direto (O valor já deve constar na sua conta!)\n\nContinue com o excelente trabalho! Qualquer dúvida, estamos à disposição. 🍯🥬🍷`;
    
    const urlWhatsapp = `https://wa.me/?text=${encodeURIComponent(textoMensagem)}`;
    window.open(urlWhatsapp, '_blank');
    
    modalPixVenda.classList.remove('active');
});

window.pagarEmDinheiro = function(marca, valor) {
    const valorFormatado = valor.toFixed(2).replace('.', ',');
    alert(`💵 Pagamento em Dinheiro Registrado!\n\nO valor de R$ ${valorFormatado} da marca ${marca} foi guardado no caixa físico. O sistema anotou um 'repasse pendente' para a associação realizar posteriormente.`);
}

// Finalizar Venda Total limpa o valor e o carrinho com segurança agora
document.getElementById('btnFinalizarVenda').addEventListener('click', () => {
    alert('🎉 Venda concluída com sucesso! O estoque dos lotes foi atualizado e a comissão da Aprovart registrada.');
    limparCarrinho();
});