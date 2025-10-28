// Configuração do WebSocket e estado da aplicação
const websocketUrl = `wss://pw.jan.bortolanza.vms.ufsc.br:8082/`;
let websocket = null;
let debugMode = false;

// Estado da aplicação
let state = {
    serverOnline: false,           // Se o servidor está online
    messageCounts: {
        tcp: 0,                   // Contador de mensagens TCP
        udp: 0,                   // Contador de mensagens UDP
        total: 0                  // Contador total
    },
    currentFilter: 'all'          // Filtro atual (all, tcp, udp)
};

// Elementos da página
const elements = {
    statusDot: document.getElementById('statusDot'),
    statusText: document.getElementById('statusText'),
    startButton: document.getElementById('startButton'),
    stopButton: document.getElementById('stopButton'),
    clearButton: document.getElementById('clearMessages'),
    tcpCount: document.getElementById('tcpCount'),
    udpCount: document.getElementById('udpCount'),
    totalCount: document.getElementById('totalCount'),
    totalMessagesBig: document.getElementById('totalMessagesBig'),
    messageList: document.getElementById('messageList'),
    noMessages: document.getElementById('noMessages'),
    debugToggle: document.getElementById('debugToggle'),
    debugInfo: document.getElementById('debugInfo'),
    tabs: document.querySelectorAll('.tab')
};

// Inicia a aplicação quando a página carrega
function init() {
    setupEventListeners();    // Configura os botões
    updateUI();               // Atualiza a interface
}

// Configura os eventos dos botões
function setupEventListeners() {
    elements.startButton.addEventListener('click', startServer);
    elements.stopButton.addEventListener('click', stopServer);
    elements.clearButton.addEventListener('click', clearMessages);
    elements.debugToggle.addEventListener('click', toggleDebug);
    
    // Configura os botões de filtro (Todas, TCP, UDP)
    elements.tabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.filter));
    });
}

// Conecta ao servidor WebSocket
function connectWebSocket() {
    try {
        logDebug(`Conectando ao WebSocket: ${websocketUrl}`);
        
        // Cria a conexão WebSocket
        websocket = new WebSocket(websocketUrl);
        
        // Configura os eventos
        websocket.onopen = handleWebSocketOpen;
        websocket.onmessage = handleWebSocketMessage;
        websocket.onclose = handleWebSocketClose;
        websocket.onerror = handleWebSocketError;
        
    } catch (error) {
        logDebug(`Erro de conexão: ${error.message}`);
        updateServerStatus(false);
    }
}

// Evento: Conexão aberta com sucesso
function handleWebSocketOpen(event) {
    logDebug('Conexão WebSocket estabelecida');
    updateServerStatus(true);
}

// Evento: Mensagem recebida do servidor
function handleWebSocketMessage(event) {
    try {
        const message = JSON.parse(event.data);
        logDebug(`Mensagem recebida: ${JSON.stringify(message)}`);
        processMessage(message);  // Processa a mensagem
        
    } catch (error) {
        logDebug(`Erro ao ler mensagem: ${error.message}`);
    }
}

// Evento: Conexão fechada
function handleWebSocketClose(event) {
    logDebug(`Conexão WebSocket fechada: ${event.code} ${event.reason}`);
    updateServerStatus(false);
}

// Evento: Erro na conexão
function handleWebSocketError(error) {
    logDebug(`Erro WebSocket: ${error}`);
    updateServerStatus(false);
}

// Processa uma mensagem recebida
function processMessage(message) {
    // Atualiza os contadores
    if (message.protocol === 'tcp') {
        state.messageCounts.tcp++;
    } else if (message.protocol === 'udp') {
        state.messageCounts.udp++;
    }
    state.messageCounts.total++;
    
    // Adiciona a mensagem na lista
    addMessageToList(message);
    
    // Atualiza os números na tela
    updateCounters();
    
    // Esconde o texto "nenhuma mensagem"
    elements.noMessages.style.display = 'none';
}

// Adiciona uma mensagem na lista
function addMessageToList(message) {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${message.protocol}`;
    
    // Formata a data e hora
    const formattedTime = new Date(message.timestamp).toLocaleString();
    const source = message.source ? ` | ${message.source}` : '';
    
    // Cria o HTML da mensagem
    messageElement.innerHTML = `
        <div class="message-header">
            <span>${formattedTime}${source}</span>
            <span class="protocol-badge ${message.protocol}-badge">
                ${message.protocol.toUpperCase()}
            </span>
        </div>
        <div class="message-content">${escapeHtml(message.content)}</div>
    `;
    
    // Aplica o filtro atual (se estiver em TCP, esconde UDP e vice-versa)
    if (state.currentFilter !== 'all' && message.protocol !== state.currentFilter) {
        messageElement.style.display = 'none';
    }
    
    // Adiciona na lista
    elements.messageList.appendChild(messageElement);
    
    // Rola para a mensagem mais recente
    elements.messageList.scrollTop = elements.messageList.scrollHeight;
}

// Atualiza o status do servidor (online/offline)
function updateServerStatus(online) {
    state.serverOnline = online;
    
    if (online) {
        // Servidor online - luz verde
        elements.statusDot.classList.remove('status-offline');
        elements.statusDot.classList.add('status-online');
        elements.statusText.textContent = 'Conectado';
        elements.startButton.disabled = true;
        elements.stopButton.disabled = false;
    } else {
        // Servidor offline - luz vermelha
        elements.statusDot.classList.remove('status-online');
        elements.statusDot.classList.add('status-offline');
        elements.statusText.textContent = 'Desconectado';
        elements.startButton.disabled = false;
        elements.stopButton.disabled = true;
    }
}

// Atualiza os contadores na tela
function updateCounters() {
    elements.tcpCount.textContent = state.messageCounts.tcp;
    elements.udpCount.textContent = state.messageCounts.udp;
    elements.totalCount.textContent = state.messageCounts.total;
    elements.totalMessagesBig.textContent = state.messageCounts.total;
}

// Atualiza a interface
function updateUI() {
    updateCounters();
    updateServerStatus(false);
}

// Botão: Iniciar servidor
function startServer() {
    logDebug('Iniciando servidor...');
    connectWebSocket();
}

// Botão: Parar servidor
function stopServer() {
    logDebug('Parando servidor...');
    if (websocket) {
        websocket.close();
        websocket = null;
    }
    updateServerStatus(false);
}

// Botão: Limpar mensagens
function clearMessages() {
    logDebug('Limpando mensagens...');
    state.messageCounts = { tcp: 0, udp: 0, total: 0 };
    elements.messageList.innerHTML = '';
    elements.noMessages.style.display = 'block';
    updateCounters();
}

// Troca a aba (Todas, TCP, UDP)
function switchTab(filter) {
    state.currentFilter = filter;
    
    // Atualiza a aba ativa
    elements.tabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.filter === filter);
    });
    
    // Filtra as mensagens
    filterAllMessages();
}

// Filtra todas as mensagens conforme a aba selecionada
function filterAllMessages() {
    const messages = elements.messageList.querySelectorAll('.message');
    
    messages.forEach(message => {
        if (state.currentFilter === 'all') {
            message.style.display = 'block';          // Mostra todas
        } else if (message.classList.contains(state.currentFilter)) {
            message.style.display = 'block';          // Mostra só as do protocolo
        } else {
            message.style.display = 'none';           // Esconde as outras
        }
    });
}

// Liga/desliga o modo de depuração
function toggleDebug() {
    debugMode = !debugMode;
    elements.debugInfo.style.display = debugMode ? 'block' : 'none';
    elements.debugToggle.textContent = debugMode ? 
        'Ocultar Informações de Depuração' : 
        'Exibir Informações de Depuração';
}

// Escreve mensagens de depuração
function logDebug(message) {
    const now = new Date().toISOString();
    elements.debugInfo.innerHTML += `[${now}] ${message}\n`;
    elements.debugInfo.scrollTop = elements.debugInfo.scrollHeight;
    console.log(`[DEBUG] ${message}`);
}

// Protege contra código HTML malicioso
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Inicia a aplicação quando a página carregar
document.addEventListener('DOMContentLoaded', init);