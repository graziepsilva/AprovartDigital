// ==========================================
// main.js - CÉREBRO GLOBAL DO SISTEMA
// Este arquivo controla o Calendário e as Notificações em todas as abas
// ==========================================

// ====== 1. CALENDÁRIO POR EXTENSO ======
const datePickerBtn = document.getElementById('datePickerBtn');
const hiddenDateInput = document.getElementById('hiddenDateInput');
const dateDisplay = document.getElementById('dateDisplay');

function formatarDataPorExtenso(data) {
    const opcoes = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Intl.DateTimeFormat('pt-BR', opcoes).format(data);
}

if (hiddenDateInput && dateDisplay) {
    // Puxa a data de hoje automaticamente
    const hoje = new Date();
    hiddenDateInput.value = hoje.toISOString().split('T')[0];
    dateDisplay.textContent = formatarDataPorExtenso(hoje);

    // Força o calendário nativo a abrir ao clicar na área da data
    datePickerBtn.addEventListener('click', () => {
        if (typeof hiddenDateInput.showPicker === 'function') {
            hiddenDateInput.showPicker();
        } else {
            hiddenDateInput.focus();
        }
    });

    // Atualiza o texto quando o usuário escolhe uma nova data
    hiddenDateInput.addEventListener('change', (e) => {
        const dataEscolhida = new Date(e.target.value + 'T12:00:00');
        dateDisplay.textContent = formatarDataPorExtenso(dataEscolhida);
    });
}

// ====== 2. SININHO DE NOTIFICAÇÕES ======
const bellIcon = document.getElementById('bellIcon');
const notifDropdown = document.getElementById('notifDropdown');
const notifBadge = document.getElementById('notifBadge');
const btnClearNotifs = document.getElementById('clearNotifs');
const notifItems = document.querySelectorAll('.close-notif');

if (bellIcon && notifDropdown) {
    // Abrir/Fechar dropdown clicando no sino
    bellIcon.addEventListener('click', (e) => {
        if(e.target.closest('.fa-bell') || e.target.id === 'notifBadge' || e.target === bellIcon) {
            notifDropdown.classList.toggle('active');
        }
    });

    // Fechar menu se clicar fora dele
    document.addEventListener('click', (e) => {
        if (!bellIcon.contains(e.target)) {
            notifDropdown.classList.remove('active');
        }
    });

    // Função para atualizar a bolinha vermelha (badge)
    function atualizarBadge() {
        const totalNotifs = document.querySelectorAll('.notif-item').length;
        if (totalNotifs > 0) {
            notifBadge.textContent = totalNotifs;
            notifBadge.style.display = 'flex';
        } else {
            notifBadge.style.display = 'none';
            document.getElementById('notifList').innerHTML = '<p style="padding: 20px; text-align: center; color: #999; font-size: 0.85rem;">Nenhuma notificação nova.</p>';
        }
    }

    // Excluir notificação individual
    notifItems.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const item = e.target.closest('.notif-item');
            item.remove();
            atualizarBadge();
        });
    });

    // Excluir todas as notificações de uma vez
    if (btnClearNotifs) {
        btnClearNotifs.addEventListener('click', () => {
            document.getElementById('notifList').innerHTML = '';
            atualizarBadge();
        });
    }
}