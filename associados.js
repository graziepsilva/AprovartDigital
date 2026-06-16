// ====== CONTROLE DA JANELA MODAL ======
const modalOverlay = document.getElementById('modalOverlay');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelBtn = document.getElementById('cancelBtn');
const cadastroForm = document.getElementById('cadastroForm');

const closeModal = () => {
    modalOverlay.classList.remove('active');
    cadastroForm.reset();
    document.getElementById('qrCodeFileName').textContent = ''; // Limpa o nome do arquivo
};

openModalBtn.addEventListener('click', () => modalOverlay.classList.add('active'));
closeModalBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

cadastroForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✅ Associado salvo com sucesso! (Esta é uma simulação visual)');
    closeModal();
});


// ====== LÓGICA DE FALTAS INTELIGENTE ======
const faltasInput = document.getElementById('faltas');
const statusSelect = document.getElementById('status');

faltasInput.addEventListener('input', (e) => {
    const faltas = parseInt(e.target.value) || 0;
    
    if (faltas === 3) {
        alert('⚠️ ATENÇÃO: O associado atingiu 3 faltas consecutivas. Uma notificação formal deve ser enviada e o status será alterado para "Inativo".');
        statusSelect.value = 'Inativo';
    } else if (faltas > 3) {
        alert('❌ ALERTA: Limite de faltas excedido após notificação formal. Status alterado para "Desligado".');
        statusSelect.value = 'Desligado';
    } else {
        statusSelect.value = 'Ativo';
    }
});


// ====== UPLOAD DO QR CODE PIX ======
const qrCodeUpload = document.getElementById('qrCodeUpload');
const qrCodeFileName = document.getElementById('qrCodeFileName');

qrCodeUpload.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        // Mostra o nome da imagem selecionada abaixo do botão
        qrCodeFileName.textContent = 'Arquivo anexado: ' + e.target.files[0].name;
    }
});


// ====== BUSCA NA TABELA EM TEMPO REAL ======
const searchInput = document.getElementById('searchInput');
const tableRows = document.querySelectorAll('#associadosTableBody tr');

searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();

    tableRows.forEach(row => {
        const nomeCelulda = row.cells[0].textContent.toLowerCase();
        const marcaCelulda = row.cells[1].textContent.toLowerCase();
        
        if (nomeCelulda.includes(searchTerm) || marcaCelulda.includes(searchTerm)) {
            row.style.display = ""; 
        } else {
            row.style.display = "none"; 
        }
    });
});


// ====== SIMULAÇÃO DOS BOTÕES DE AÇÃO NA TABELA ======
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Encontra a linha (tr) mais próxima do botão clicado e pega o nome da primeira coluna
        const tr = e.target.closest('tr');
        const nomeAssociado = tr.querySelector('td').innerText.trim();
        
        if (btn.classList.contains('view')) {
            alert('👀 Visualizando o perfil completo de: ' + nomeAssociado);
        }
        
        if (btn.classList.contains('edit')) {
            alert('✏️ Abrindo edição para: ' + nomeAssociado);
        }
        
        if (btn.classList.contains('delete')) {
            const confirmacao = confirm('⚠️ Tem certeza que deseja excluir o cadastro de ' + nomeAssociado + '?');
            if (confirmacao) {
                tr.remove(); // Remove a linha da tabela se confirmar
            }
        }
    });
});

// ====== 3. BOTÕES DE AÇÃO DAS TABELAS (Editar/Excluir) ======
const botoesExcluir = document.querySelectorAll('.action-btn.delete');
const botoesEditar = document.querySelectorAll('.action-btn.edit');

botoesExcluir.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if(confirm('Tem certeza que deseja excluir este registro?')) {
            const linhaTabela = e.target.closest('tr');
            linhaTabela.remove(); // Apaga a linha da tabela visualmente
        }
    });
});

botoesEditar.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Aba de edição em desenvolvimento. Em breve você poderá alterar os dados aqui!');
    });
});