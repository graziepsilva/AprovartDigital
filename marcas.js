// ==========================================
// marcas.js - FUNÇÕES EXCLUSIVAS DA ABA MARCAS
// ==========================================

// ====== 1. AUTOPREENCHIMENTO DE DADOS DA MARCA ======
const associadoSelect = document.getElementById('associadoSelect');
const pixMarca = document.getElementById('pixMarca');
const categoriaMarca = document.getElementById('categoriaMarca');
const qrCodeLabel = document.getElementById('qrCodeLabel');
const qrCodeSuccess = document.getElementById('qrCodeSuccess');

if (associadoSelect) {
    associadoSelect.addEventListener('change', function() {
        const selectedOption = this.options[this.selectedIndex];
        
        if(selectedOption.value !== "") {
            pixMarca.value = selectedOption.getAttribute('data-pix');
            categoriaMarca.value = selectedOption.getAttribute('data-cat');
            
            // Simula o carregamento automático do QR Code do Associado
            qrCodeLabel.style.display = 'none';
            qrCodeSuccess.style.display = 'block';
        } else {
            pixMarca.value = "";
            categoriaMarca.value = "Artesanato"; 
            
            // Volta o botão manual de QR code se limpar o associado
            qrCodeLabel.style.display = 'inline-flex';
            qrCodeSuccess.style.display = 'none';
        }
    });
}

// ====== 2. CONTROLE DOS MODAIS ======
const modalNovaMarca = document.getElementById('modalNovaMarca');
const modalVisaoMarca = document.getElementById('modalVisaoMarca');
const openModalNovaMarcaBtn = document.getElementById('openModalNovaMarcaBtn');
const closeNovaMarcaBtn = document.getElementById('closeNovaMarcaBtn');
const cancelNovaMarcaBtn = document.getElementById('cancelNovaMarcaBtn');
const closeVisaoMarcaBtn = document.getElementById('closeVisaoMarcaBtn');
const botoesVerMarca = document.querySelectorAll('.btn-view-marca');

// Modal Nova Marca
if (openModalNovaMarcaBtn) {
    openModalNovaMarcaBtn.addEventListener('click', () => modalNovaMarca.classList.add('active'));
}

const fecharModalNovaMarca = () => {
    modalNovaMarca.classList.remove('active');
    document.getElementById('cadastroMarcaForm').reset();
    
    // Reseta visual do QR Code
    if (qrCodeLabel && qrCodeSuccess) {
        qrCodeLabel.style.display = 'inline-flex';
        qrCodeSuccess.style.display = 'none';
    }
};

if (closeNovaMarcaBtn) closeNovaMarcaBtn.addEventListener('click', fecharModalNovaMarca);
if (cancelNovaMarcaBtn) cancelNovaMarcaBtn.addEventListener('click', fecharModalNovaMarca);

if (modalNovaMarca) {
    modalNovaMarca.addEventListener('click', (e) => {
        if (e.target === modalNovaMarca) fecharModalNovaMarca();
    });
}

if (document.getElementById('cadastroMarcaForm')) {
    document.getElementById('cadastroMarcaForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('✅ Marca salva com sucesso!');
        fecharModalNovaMarca();
    });
}

// Modal Visão da Marca
botoesVerMarca.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const tr = e.target.closest('tr');
        const nomeMarca = tr.querySelector('td strong').innerText.trim();
        document.getElementById('viewMarcaNome').innerHTML = `<i class="fa-solid fa-store"></i> ${nomeMarca}`;
        modalVisaoMarca.classList.add('active');
    });
});

if (closeVisaoMarcaBtn) {
    closeVisaoMarcaBtn.addEventListener('click', () => modalVisaoMarca.classList.remove('active'));
}

if (modalVisaoMarca) {
    modalVisaoMarca.addEventListener('click', (e) => {
        if (e.target === modalVisaoMarca) modalVisaoMarca.classList.remove('active');
    });
}

// ====== 3. BUSCA NA TABELA ======
const searchMarcaInput = document.getElementById('searchMarcaInput');
const marcasTableRows = document.querySelectorAll('#marcasTableBody tr');

if (searchMarcaInput) {
    searchMarcaInput.addEventListener('input', () => {
        const searchTerm = searchMarcaInput.value.toLowerCase();

        marcasTableRows.forEach(row => {
            const marcaCell = row.cells[0].textContent.toLowerCase();
            const associadoCell = row.cells[2].textContent.toLowerCase();
            
            if (marcaCell.includes(searchTerm) || associadoCell.includes(searchTerm)) {
                row.style.display = ""; 
            } else {
                row.style.display = "none"; 
            }
        });
    });
}

// ====== 4. BOTÕES DE EXCLUIR E EDITAR ======
const botoesExcluir = document.querySelectorAll('.action-btn.delete');
const botoesEditar = document.querySelectorAll('.action-btn.edit');

botoesExcluir.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if(confirm('Tem certeza que deseja excluir esta marca?')) {
            const linhaTabela = e.target.closest('tr');
            linhaTabela.remove();
        }
    });
});

botoesEditar.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Aba de edição em desenvolvimento. Em breve você poderá alterar os dados aqui!');
    });
});