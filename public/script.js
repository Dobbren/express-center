// Global State Management
let currentLanguage = 'pt';
let activeTimers = [];

// Localization Dictionary
const translations = {
    pt: {
        "lbl-portal-badge": "Portal Fiscal",
        "txt-congrats-badge": "Reembolso Identificado",
        "txt-hero-title": "Parabéns! O seu reembolso de imposto está pronto.",
        "txt-hero-subtitle": "O sistema integrado de fiscalização e o Express processaram a sua declaração. O seu saldo fiscal está pendente para liberação imediata.",
        "txt-card-status": "Aguardando Liberação",
        "lbl-beneficiary": "Beneficiário",
        "lbl-tax-year": "Ano Fiscal",
        "lbl-refund-amount": "Valor Calculado",
        "txt-btn-start": "Liberar Reembolso",
        "txt-float-1": "Multicaixa Conectado",
        "txt-float-2": "Segurança Garantida",
        "txt-loading-title": "A processar transação...",
        "txt-step-1": "Aprovando sua taxa de imposto...",
        "txt-step-2": "Verificando com a entidade competente...",
        "txt-error-title": "Transação Retida",
        "txt-error-desc": "Por favor, efetue a operação novamente. O seu valor foi temporariamente retido pelo Express, mas será devolvido em breve à sua conta de origem.",
        "txt-error-solution": "Caso queira acelerar o processo, poderá fazê-lo pagando uma taxa de <strong>4.500 Kwanzas</strong> para entrar em contacto directo com um agente do Express. Visto que os agentes encontram-se no estrangeiro e atendem apenas empresas, esta taxa é necessária para habilitar o canal de atendimento direto.",
        "txt-btn-retry": "Tentar Novamente",
        "txt-btn-accelerate": "Acelerar Processo (4.500 Kz)",
        "txt-payment-title": "Canal Exclusivo Express",
        "lbl-fee": "Taxa de Aceleração",
        "lbl-payment-method": "IBAN para Transferência (Multicaixa):",
        "btn-copy-iban": "Copiar",
        "txt-payment-instruction": "Efetue a transferência ou pagamento de serviços no valor acima e insira os dados abaixo para desbloquear o seu chat direto com o agente estrangeiro do Express.",
        "lbl-payer-name": "Nome do Ordenante / Telemóvel associado",
        "lbl-proof-file": "Comprovativo de Transferência",
        "txt-file-upload": "Clique para anexar o comprovativo",
        "txt-btn-submit-pay": "Confirmar e Abrir Chat",
        "txt-success-title": "Comprovativo Enviado!",
        "txt-success-desc": "O seu comprovativo está a ser validado pelo sistema. A sua sessão de chat com o agente estrangeiro do Express iniciará em instantes.",
        "txt-agent-name": "Agente Express (Internacional)",
        "txt-agent-status": "A ligar...",
        "txt-footer-text": "&copy; 2026 Ministério das Finanças / Multicaixa Express. Todos os direitos reservados."
    },
    en: {
        "lbl-portal-badge": "Tax Portal",
        "txt-congrats-badge": "Refund Identified",
        "txt-hero-title": "Congratulations! Your tax refund is ready.",
        "txt-hero-subtitle": "The integrated fiscal inspection system and Express have processed your statement. Your tax balance is pending immediate clearance.",
        "txt-card-status": "Awaiting Clearance",
        "lbl-beneficiary": "Beneficiary",
        "lbl-tax-year": "Tax Year",
        "lbl-refund-amount": "Calculated Amount",
        "txt-btn-start": "Release Refund",
        "txt-float-1": "Multicaixa Connected",
        "txt-float-2": "Guaranteed Security",
        "txt-loading-title": "Processing transaction...",
        "txt-step-1": "Approving your tax rate...",
        "txt-step-2": "Verifying with the competent entity...",
        "txt-error-title": "Transaction Withheld",
        "txt-error-desc": "Please perform the operation again. Your funds have been temporarily withheld by Express, but will be returned shortly to your original account.",
        "txt-error-solution": "If you wish to speed up the process, you may do so by paying a fee of <strong>4,500 Kwanzas</strong> to contact an Express agent directly. Since the agents are located abroad and only serve companies, this fee is required to enable the direct support channel.",
        "txt-btn-retry": "Try Again",
        "txt-btn-accelerate": "Speed Up Process (4,500 Kz)",
        "txt-payment-title": "Exclusive Express Channel",
        "lbl-fee": "Acceleration Fee",
        "lbl-payment-method": "IBAN for Transfer (Multicaixa):",
        "btn-copy-iban": "Copy",
        "txt-payment-instruction": "Make the transfer or service payment in the amount above and enter the details below to unlock your direct chat with the foreign Express agent.",
        "lbl-payer-name": "Payer's Name / Associated Mobile Number",
        "lbl-proof-file": "Proof of Transfer",
        "txt-file-upload": "Click to attach proof document",
        "txt-btn-submit-pay": "Confirm and Open Chat",
        "txt-success-title": "Proof Submitted!",
        "txt-success-desc": "Your proof of payment is being validated by the system. Your chat session with the foreign Express agent will start shortly.",
        "txt-agent-name": "Express Agent (International)",
        "txt-agent-status": "Connecting...",
        "txt-footer-text": "&copy; 2026 Ministry of Finance / Multicaixa Express. All rights reserved."
    }
};

// Set Active Language
function setLanguage(lang) {
    if (lang !== 'pt' && lang !== 'en') return;
    currentLanguage = lang;

    // Update buttons UI
    document.getElementById('btn-pt').classList.toggle('active', lang === 'pt');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');

    // Translate page content
    const dictionary = translations[lang];
    for (const key in dictionary) {
        const element = document.getElementById(key);
        if (element) {
            // Check if element has HTML elements inside (like strong tags)
            if (key === 'txt-error-solution') {
                element.innerHTML = dictionary[key];
            } else if (key === 'txt-footer-text') {
                element.innerHTML = dictionary[key];
            } else {
                element.textContent = dictionary[key];
            }
        }
    }

    // Dynamic placeholders update
    const payerNameInput = document.getElementById('payer-name');
    if (payerNameInput) {
        payerNameInput.placeholder = lang === 'pt' ? 'Ex: João Silva ou 9XXXXXXXX' : 'e.g. John Smith or 9XXXXXXXX';
    }
    
    // Update file upload dropzone text if no file is selected yet
    const fileInput = document.getElementById('proof-file');
    if (fileInput && !fileInput.files.length) {
        document.getElementById('txt-file-upload').textContent = dictionary['txt-file-upload'];
    }
}

// Clear all active simulation timers
function clearAllTimers() {
    activeTimers.forEach(timer => clearTimeout(timer));
    activeTimers = [];
}

// Reset UI state for the modal
function resetModalStates() {
    document.getElementById('modal-loading-state').style.display = 'none';
    document.getElementById('modal-error-state').style.display = 'none';
    document.getElementById('modal-payment-state').style.display = 'none';
    document.getElementById('modal-success-state').style.display = 'none';
    document.getElementById('modal-close').style.display = 'none';

    // Reset steps UI
    document.getElementById('step-1').classList.add('active');
    document.getElementById('step-2').classList.remove('active');
    
    // Reset payment form
    document.getElementById('payment-form').reset();
    const dropzone = document.querySelector('.file-dropzone');
    if (dropzone) {
        dropzone.classList.remove('has-file');
    }
    document.getElementById('txt-file-upload').textContent = translations[currentLanguage]['txt-file-upload'];
}

// Start Simulated Process
function startLoadingProcess() {
    clearAllTimers();
    resetModalStates();

    // Show modal and activate loading view
    const modal = document.getElementById('process-modal');
    modal.classList.add('active');
    document.getElementById('modal-loading-state').style.display = 'flex';

    // Transition to step 2 after 2.5 seconds
    const timer1 = setTimeout(() => {
        document.getElementById('step-1').classList.remove('active');
        document.getElementById('step-2').classList.add('active');
    }, 2500);
    activeTimers.push(timer1);

    // Transition to error screen after 5 seconds
    const timer2 = setTimeout(() => {
        document.getElementById('modal-loading-state').style.display = 'none';
        document.getElementById('modal-error-state').style.display = 'flex';
        document.getElementById('modal-close').style.display = 'flex'; // Allow closing on error
    }, 5000);
    activeTimers.push(timer2);
}

// Close Modal Overlay
function closeModal() {
    clearAllTimers();
    const modal = document.getElementById('process-modal');
    modal.classList.remove('active');
}

// Show Payment (Acceleration) State
function showPaymentState() {
    clearAllTimers();
    document.getElementById('modal-error-state').style.display = 'none';
    document.getElementById('modal-payment-state').style.display = 'flex';
}

// Copy IBAN to Clipboard
function copyIban() {
    const ibanText = document.getElementById('iban-code').innerText;
    
    navigator.clipboard.writeText(ibanText).then(() => {
        const copyBtn = document.getElementById('btn-copy-iban');
        const originalText = copyBtn.textContent;
        
        copyBtn.textContent = currentLanguage === 'pt' ? 'Copiado!' : 'Copied!';
        copyBtn.style.background = '#34D399'; // Green success background
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = ''; // Revert to stylesheet default
        }, 2000);
    }).catch(err => {
        console.error('Could not copy IBAN: ', err);
    });
}

// File Attachment handling
function handleFileChange(event) {
    const fileInput = event.target;
    const dropzone = document.querySelector('.file-dropzone');
    const uploadLabel = document.getElementById('txt-file-upload');

    if (fileInput.files && fileInput.files[0]) {
        const filename = fileInput.files[0].name;
        dropzone.classList.add('has-file');
        uploadLabel.textContent = filename + ` (${(fileInput.files[0].size/1024).toFixed(1)} KB)`;
    } else {
        dropzone.classList.remove('has-file');
        uploadLabel.textContent = translations[currentLanguage]['txt-file-upload'];
    }
}

// Submit simulated proof of payment
function handlePaymentSubmit(event) {
    event.preventDefault();
    
    // Hide payment screen, show success state
    document.getElementById('modal-payment-state').style.display = 'none';
    document.getElementById('modal-success-state').style.display = 'flex';
    document.getElementById('modal-close').style.display = 'none'; // Hide close button during chat connecting

    const agentStatus = document.getElementById('txt-agent-status');

    // Simulate Agent Typing & Connection Flow
    const chatTimer1 = setTimeout(() => {
        agentStatus.textContent = currentLanguage === 'pt' ? 'Conectado. Agente a escrever...' : 'Connected. Agent typing...';
    }, 3000);
    activeTimers.push(chatTimer1);

    const chatTimer2 = setTimeout(() => {
        // Change UI state to final chat welcome
        const successBox = document.querySelector('.agent-connecting-box');
        const loader = document.querySelector('.chat-loader');
        
        // Remove typing indicator loader
        if (loader) loader.style.display = 'none';
        
        // Append agent greeting bubble
        const chatContainer = document.getElementById('modal-success-state');
        const chatBubble = document.createElement('div');
        chatBubble.className = 'chat-bubble animate-slide-up';
        chatBubble.style.marginTop = '1.5rem';
        chatBubble.style.padding = '1.25rem';
        chatBubble.style.borderRadius = '12px';
        chatBubble.style.background = 'rgba(243, 146, 0, 0.05)';
        chatBubble.style.border = '1px solid rgba(243, 146, 0, 0.2)';
        chatBubble.style.textAlign = 'left';
        chatBubble.style.fontSize = '0.9rem';
        
        if (currentLanguage === 'pt') {
            agentStatus.textContent = 'Canal Aberto';
            chatBubble.innerHTML = `<strong>Agente Express:</strong> Olá! Recebemos o seu comprovativo e os dados do ordenante. A sua taxa de retenção foi cancelada com sucesso. O valor de <strong>143.400,00 Kz</strong> está a ser processado e deverá estar disponível na sua conta Multicaixa Express dentro de 15 minutos. Obrigado pela cooperação.`;
        } else {
            agentStatus.textContent = 'Channel Active';
            chatBubble.innerHTML = `<strong>Express Agent:</strong> Hello! We have received your proof of payment and payer details. Your retention fee has been successfully cancelled. The amount of <strong>143,400.00 Kz</strong> is being processed and should be available in your Multicaixa Express account within 15 minutes. Thank you for your cooperation.`;
        }
        
        chatContainer.appendChild(chatBubble);
        
        // Re-enable close button now that the chat is initialized and completed
        document.getElementById('modal-close').style.display = 'flex';
    }, 6000);
    activeTimers.push(chatTimer2);
}

// Redirection functions requested by user
function redirectToRetry() {
    window.location.href = 'https://www.mentora.ao/produto/65f90b62-58d3-41c2-b8e3-3584b00e4653';
}

function redirectToAccelerate() {
    window.location.href = 'https://www.mentora.ao/produto/65f90b62-58d3-41c2-b8e3-3584b00e4653';
}

// Initialize default language on page load
window.addEventListener('DOMContentLoaded', () => {
    setLanguage('pt');
});
