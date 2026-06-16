// ==========================================
// produtos.js - CONTROLE DA ABA DE PRODUTOS
// ==========================================

// ====== CONTROLE DOS MODAIS ======
const modalNovoProduto = document.getElementById('modalNovoProduto');
const modalVisaoProduto = document.getElementById('modalVisaoProduto');

const openModalNovoProdutoBtn = document.getElementById('openModalNovoProdutoBtn');
const closeNovoProdutoBtn = document.getElementById('closeNovoProdutoBtn');
const cancelNovoProdutoBtn = document.getElementById('cancelNovoProdutoBtn');

const closeVisaoProdutoBtn = document.getElementById('closeVisaoProdutoBtn');
const botoesVerProduto = document.querySelectorAll('.btn-view-produto');

// Abrir e Fechar Modal de Novo Produto
if (openModalNovoProdutoBtn) {
    openModalNovoProdutoBtn.addEventListener('click', () => modalNovoProduto.classList.add('active'));
}

const fecharModalNovoProduto = () => {
    modalNovoProduto.classList.remove('active');
    document.getElementById('cadastroProdutoForm').reset();
};

if (closeNovoProdutoBtn) closeNovoProdutoBtn.addEventListener('click', fecharModalNovoProduto);
if (cancelNovoProdutoBtn) cancelNovoProdutoBtn.addEventListener('click', fecharModalNovoProduto);

if (modalNovoProduto) {
    modalNovoProduto.addEventListener('click', (e) => {
        if (e.target === modalNovoProduto) fecharModalNovoProduto();
    });
}

// Envio do formulário de Novo Produto
if (document.getElementById('cadastroProdutoForm')) {
    document.getElementById('cadastroProdutoForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('✅ Produto salvo! O QR Code de venda rápida foi gerado e vinculado à marca.');
        fecharModalNovoProduto();
    });
}

// Abrir Modal de Visão Geral do Produto
botoesVerProduto.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Pega o nome do produto clicado para colocar no título do modal
        const tr = e.target.closest('tr');
        const nomeProduto = tr.querySelector('.prod-cell strong').innerText.trim();
        
        document.getElementById('viewProdutoNome').innerHTML = `<i class="fa-solid fa-box"></i> ${nomeProduto}`;
        modalVisaoProduto.classList.add('active');
    });
});

if (closeVisaoProdutoBtn) {
    closeVisaoProdutoBtn.addEventListener('click', () => modalVisaoProduto.classList.remove('active'));
}

if (modalVisaoProduto) {
    modalVisaoProduto.addEventListener('click', (e) => {
        if (e.target === modalVisaoProduto) modalVisaoProduto.classList.remove('active');
    });
}

// ====== BUSCA NA TABELA ======
const searchProdutoInput = document.getElementById('searchProdutoInput');
const produtosTableRows = document.querySelectorAll('#produtosTableBody tr');

if (searchProdutoInput) {
    searchProdutoInput.addEventListener('input', () => {
        const searchTerm = searchProdutoInput.value.toLowerCase();

        produtosTableRows.forEach(row => {
            const produtoCell = row.cells[0].textContent.toLowerCase();
            const marcaCell = row.cells[1].textContent.toLowerCase();
            
            if (produtoCell.includes(searchTerm) || marcaCell.includes(searchTerm)) {
                row.style.display = ""; 
            } else {
                row.style.display = "none"; 
            }
        });
    });
}

// ====== BOTÕES DE EXCLUIR E EDITAR ======
const botoesExcluirProd = document.querySelectorAll('.action-btn.delete');
const botoesEditarProd = document.querySelectorAll('.action-btn.edit');

botoesExcluirProd.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if(confirm('Tem certeza que deseja excluir este produto do catálogo?')) {
            const linhaTabela = e.target.closest('tr');
            linhaTabela.remove();
        }
    });
});

botoesEditarProd.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Aba de edição em desenvolvimento. Em breve você poderá alterar os dados do produto!');
    });
});