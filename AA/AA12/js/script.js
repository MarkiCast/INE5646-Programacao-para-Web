// Função para mostrar/ocultar dropdown
function mostrarMenu(id) {
    document.getElementById(id).classList.toggle("show");
}

// Fechar dropdown se clicar fora
window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

// Ocultando e mostrando area de login e criar conta
function mostrarApenasLogin() {
    document.getElementById("login-body").style.display = "block";
    document.getElementById("nova-conta").style.display = "none";
    document.getElementById("divHome").style.display = "none";

    document.getElementById("loginForm").reset();
    document.getElementById('botaoLogin').disabled = true;
}

function mostrarApenasConta() {
    document.getElementById("login-body").style.display = "none";
    document.getElementById("nova-conta").style.display = "block";
    document.getElementById("divHome").style.display = "none";

    document.getElementById("createAccount").reset();
    document.getElementById('botaoCriarConta').disabled = true;
    
    // Reset all status messages
    const statusElements = document.querySelectorAll('#nova-conta p[id^="status"]');
    statusElements.forEach(element => {
        element.innerText = '';
        element.style.color = '';
    });
}

function mostrarApenasHome() {
    document.getElementById("login-body").style.display = "none";
    document.getElementById("nova-conta").style.display = "none";
    document.getElementById("divHome").style.display = "block";
}

// Initialize page - hide forms on load
document.addEventListener('DOMContentLoaded', function() {
    mostrarApenasHome();
    inicializarEventListeners();
});

// Campo de login
function inicializarLogin() {
    const loginForm = document.getElementById('loginForm');
    const field1 = document.getElementById('loginField');
    const field2 = document.getElementById('login-password');

    loginForm.addEventListener('input', function() {
        // Verifica se existe somente um @ e bloqueia a entrada de mais
        if ((field1.value.match(/@/g) || []).length > 1) {
            field1.value = field1.value.slice(0, -1);
        }

        // Verifica se estão vazios e tem pelo menos um @
        const hasAtSymbol = (field1.value.match(/@/g) || []).length === 1;
        if (field1.value !== '' && field2.value !== '' && hasAtSymbol) {
            document.getElementById('botaoLogin').disabled = false;
        } else {
            document.getElementById('botaoLogin').disabled = true;
        }
    });
}

// Muda comportamento da visibilidade da senha
function inicializarSenhaLogin() {
    const olho = document.getElementById('olho');
    const senhaInput = document.getElementById('login-password');
    let senhaVisivel = false;

    olho.addEventListener('mousedown', function() {
        senhaVisivel = true;
        senhaInput.type = 'text';
        olho.src = 'https://cdn0.iconfinder.com/data/icons/ui-icons-pack/100/ui-icon-pack-14-512.png';
    });

    olho.addEventListener('mouseup', function() {
        senhaVisivel = false;
        senhaInput.type = 'password';
        olho.src = 'https://cdn0.iconfinder.com/data/icons/ui-icons-pack/100/ui-icon-pack-15-512.png';
    });

    olho.addEventListener('mouseleave', function() {
        if (senhaVisivel) {
            senhaVisivel = false;
            senhaInput.type = 'password';
            olho.src = 'https://cdn0.iconfinder.com/data/icons/ui-icons-pack/100/ui-icon-pack-15-512.png';
        }
    });

    // Remove a visibilidade da senha quando o campo perde o foco
    senhaInput.addEventListener('blur', function() {
        senhaInput.type = 'password';
        olho.src = 'https://cdn0.iconfinder.com/data/icons/ui-icons-pack/100/ui-icon-pack-15-512.png';
        senhaVisivel = false;
    });
}

// CAMPO DE CRIAR CONTA
function validaTextoEmBranco(campo, statusId, nomeCampo) {
    const statusElement = document.getElementById(statusId);
    
    if (campo.value.trim() === '') {
        statusElement.innerText = nomeCampo + ' não pode ficar em branco.';
        statusElement.style.color = 'red';
        return false;
    } 
    
    if(nomeCampo === 'E-mail') {
        const atCount = (campo.value.match(/@/g) || []).length;
        if (atCount !== 1) {
            statusElement.innerText = nomeCampo + ' deve conter um e apenas um @.';
            statusElement.style.color = 'red';
            return false;
        }
    }
    
    statusElement.innerText = '✓';
    statusElement.style.color = 'green';
    return true;
}

// Validação de CPF
class CPF {
    constructor(valor) {
        this.valor = valor.replace(/[^\d]+/g, '');

        if (this.valor.length !== 11) {
            throw new Error('CPF deve conter 11 dígitos.');
        }
        if (/^(\d)\1{10}$/.test(this.valor)) {
            throw new Error('CPF não pode conter todos os dígitos iguais.');
        }
        if (!this.validaCPF()) {
            throw new Error('CPF inválido.');
        }
    }

    validaCPF() {
        let soma = 0;
        let resto;

        // Valida primeiro dígito
        for (let i = 1; i <= 9; i++) {
            soma += parseInt(this.valor.substring(i - 1, i)) * (11 - i);
        }
        resto = (soma * 10) % 11;
        if ((resto === 10) || (resto === 11)) resto = 0;
        if (resto !== parseInt(this.valor.substring(9, 10))) return false;

        // Valida segundo dígito
        soma = 0;
        for (let i = 1; i <= 10; i++) {
            soma += parseInt(this.valor.substring(i - 1, i)) * (12 - i);
        }
        resto = (soma * 10) % 11;
        if ((resto === 10) || (resto === 11)) resto = 0;
        if (resto !== parseInt(this.valor.substring(10, 11))) return false;

        return true;
    }
}

// Função para validar o campo CPF e mostrar status
function validarCPF(campo, statusId) {
    const statusElement = document.getElementById(statusId);
    
    if (campo.value.trim() === '') {
        statusElement.innerText = 'CPF não pode ficar em branco.';
        statusElement.style.color = 'red';
        return false;
    }
    
    try {
        new CPF(campo.value);
        statusElement.innerText = '✓';
        statusElement.style.color = 'green';
        return true;
    } catch (e) {
        statusElement.innerText = e.message;
        statusElement.style.color = 'red';
        return false;
    }
}

// Validação de senha
function validarSenha(campo, statusId, isConfirmation = false) {
    const statusElement = document.getElementById(statusId);
    const senha = campo.value;
    const senhaOriginal = document.getElementById('senha').value;
    const senhaConfirmacao = document.getElementById('repitaSenha').value;
    
    let mensagem = '';
    let isValid = true;

    if (senha.trim() === '') {
        mensagem = 'Senha não pode ficar em branco.';
        isValid = false;
    } else if (senha.length < 6) {
        mensagem = 'Senha deve ter pelo menos 6 caracteres.';
        isValid = false;
    } else if (isConfirmation && senha !== senhaOriginal) {
        mensagem = 'Senhas não coincidem.';
        isValid = false;
    } else if (!isConfirmation && senhaConfirmacao !== '' && senha !== senhaConfirmacao) {
        mensagem = 'Senhas não coincidem.';
        isValid = false;
    }

    if (!isValid) {
        statusElement.innerText = mensagem;
        statusElement.style.color = 'red';
        return false;
    } else {
        statusElement.innerText = '✓';
        statusElement.style.color = 'green';
        return true;
    }
}

// Verificar se todos os campos estão válidos para habilitar o botão
function verificarCamposConta() {
    const nome = document.getElementById('nome');
    const sobrenome = document.getElementById('sobrenome');
    const email = document.getElementById('email');
    const cpf = document.getElementById('cpf');
    const senha = document.getElementById('senha');
    const repitaSenha = document.getElementById('repitaSenha');

    const nomeValido = validaTextoEmBranco(nome, 'statusNome', 'Nome');
    const sobrenomeValido = validaTextoEmBranco(sobrenome, 'statusSobrenome', 'Sobrenome');
    const emailValido = validaTextoEmBranco(email, 'statusEmail', 'E-mail');
    const cpfValido = validarCPF(cpf, 'statusCPF');
    const senhaValida = validarSenha(senha, 'statusSenha');
    const repitaSenhaValida = validarSenha(repitaSenha, 'statusRepitaSenha', true);

    const todosValidos = nomeValido && sobrenomeValido && emailValido && cpfValido && senhaValida && repitaSenhaValida;
    
    document.getElementById('botaoCriarConta').disabled = !todosValidos;
    return todosValidos;
}

// Classe para representar a conta do usuário
class ContaUsuario {
    constructor(nome, sobrenome, cpf, email, senha) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.cpf = cpf;
        this.email = email;
        this.senha = senha;
        this.dataCriacao = new Date();
    }
}

// Event listener para criar conta
document.getElementById('botaoCriarConta').addEventListener('click', function() {
    if (verificarCamposConta()) {
        const nome = document.getElementById('nome').value;
        const sobrenome = document.getElementById('sobrenome').value;
        const cpf = new CPF(document.getElementById('cpf').value);
        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        const novaConta = new ContaUsuario(nome, sobrenome, cpf, email, senha);
        console.log('Nova conta criada:', novaConta);

        // Armazena simples perfil para simular cadastro (AA8 referenciado)
        try { localStorage.setItem('usuarioAA12', JSON.stringify({nome, sobrenome, email})); } catch(e) {}

        alert('Conta criada com sucesso! Você será redirecionado para o login.');

        // Preenche login automaticamente e habilita
        document.getElementById('loginField').value = email;
        document.getElementById('login-password').value = senha;
        document.getElementById('botaoLogin').disabled = false;
        mostrarApenasLogin();
    }
});

// ====== IBGE Localidades ======
async function carregarUFs() {
    const ufSelect = document.getElementById('ufSelect');
    const municipioSelect = document.getElementById('municipioSelect');
    if (!ufSelect || !municipioSelect) return;

    ufSelect.innerHTML = '<option value="">Escolha uma UF</option>';
    municipioSelect.innerHTML = '<option>Escolha uma UF primeiro</option>';
    municipioSelect.disabled = true;

    try {
        const resp = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados');
        if (!resp.ok) throw new Error('Falha ao carregar UFs');
        let estados = await resp.json();
        estados.sort((a,b) => a.sigla.localeCompare(b.sigla));

        estados.forEach(uf => {
            const opt = document.createElement('option');
            opt.value = uf.id; // usar id para buscar municípios
            opt.textContent = uf.sigla; // exibir sigla
            ufSelect.appendChild(opt);
        });
    } catch (e) {
        console.error('Erro ao carregar UFs:', e);
        ufSelect.innerHTML = '<option value="">Erro ao carregar UFs</option>';
    }

    ufSelect.addEventListener('change', async (e) => {
        const ufId = e.target.value;
        if (!ufId) {
            municipioSelect.innerHTML = '<option>Escolha uma UF primeiro</option>';
            municipioSelect.disabled = true;
            return;
        }
        await carregarMunicipios(ufId);
    });
}

async function carregarMunicipios(ufId) {
    const municipioSelect = document.getElementById('municipioSelect');
    if (!municipioSelect) return;

    municipioSelect.innerHTML = '<option>Carregando municípios...</option>';
    municipioSelect.disabled = true;

    try {
        const resp = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${ufId}/municipios`);
        if (!resp.ok) throw new Error('Falha ao carregar municípios');
        let municipios = await resp.json();
        municipios.sort((a,b) => a.nome.localeCompare(b.nome));

        municipioSelect.innerHTML = '<option value="">Escolha uma cidade</option>';
        municipios.forEach(m => {
            const opt = document.createElement('option');
            opt.value = m.id;
            opt.textContent = m.nome;
            municipioSelect.appendChild(opt);
        });
        municipioSelect.disabled = false;
    } catch (e) {
        console.error('Erro ao carregar municípios:', e);
        municipioSelect.innerHTML = '<option>Erro ao carregar municípios</option>';
        municipioSelect.disabled = true;
    }
}

// Exibir IBGE após login e iniciar dropdowns
document.addEventListener('DOMContentLoaded', () => {
    const btnLogin = document.getElementById('botaoLogin');
    const ibgeSec = document.getElementById('ibge-localidades');
    if (btnLogin && ibgeSec) {
        btnLogin.addEventListener('click', () => {
            // Usuário autenticado (simulação conforme AA8)
            mostrarApenasHome();
            ibgeSec.style.display = 'block';
            carregarUFs();
        });
    }
});
// Inicializar todos os event listeners
function inicializarEventListeners() {
    // Login
    inicializarLogin();
    inicializarSenhaLogin();

    // Campos da conta
    const camposConta = ['nome', 'sobrenome', 'email', 'cpf', 'senha', 'repitaSenha'];
    
    camposConta.forEach(campoId => {
        const campo = document.getElementById(campoId);
        if (campo) {
            campo.addEventListener('input', function() {
                // Chama as validações específicas
                if (campoId === 'nome') validaTextoEmBranco(this, 'statusNome', 'Nome');
                else if (campoId === 'sobrenome') validaTextoEmBranco(this, 'statusSobrenome', 'Sobrenome');
                else if (campoId === 'email') validaTextoEmBranco(this, 'statusEmail', 'E-mail');
                else if (campoId === 'cpf') validarCPF(this, 'statusCPF');
                else if (campoId === 'senha') validarSenha(this, 'statusSenha');
                else if (campoId === 'repitaSenha') validarSenha(this, 'statusRepitaSenha', true);
                
                verificarCamposConta();
            });
            
            campo.addEventListener('blur', function() {
                // Chama as validações específicas
                if (campoId === 'nome') validaTextoEmBranco(this, 'statusNome', 'Nome');
                else if (campoId === 'sobrenome') validaTextoEmBranco(this, 'statusSobrenome', 'Sobrenome');
                else if (campoId === 'email') validaTextoEmBranco(this, 'statusEmail', 'E-mail');
                else if (campoId === 'cpf') validarCPF(this, 'statusCPF');
                else if (campoId === 'senha') validarSenha(this, 'statusSenha');
                else if (campoId === 'repitaSenha') validarSenha(this, 'statusRepitaSenha', true);
                
                verificarCamposConta();
            });
        }
    });
}

// ====== VIA CEP ======
function normalizarCEP(valor) {
    return (valor || '').replace(/\D/g, '');
}

async function consultarCEP(cepValor) {
    const cep = normalizarCEP(cepValor);
    const status = document.getElementById('statusCEP');
    const logradouro = document.getElementById('logradouro');
    const bairro = document.getElementById('bairro');
    const cidade = document.getElementById('cidade');
    const estado = document.getElementById('estado');

    // Limpa campos antes
    [logradouro, bairro, cidade, estado].forEach(el => el && (el.value = ''));
    status && (status.innerText = '');

    if (cep.length !== 8) {
        if (status) { status.innerText = 'Informe um CEP com 8 dígitos.'; status.style.color = 'red'; }
        return;
    }

    try {
        const url = `https://viacep.com.br/ws/${cep}/json/`;
        const resp = await fetch(url);
        if (!resp.ok) throw new Error('Falha ao consultar CEP');
        const data = await resp.json();

        if (data.erro) {
            if (status) { status.innerText = 'CEP não encontrado.'; status.style.color = 'red'; }
            return;
        }

        if (logradouro) logradouro.value = data.logradouro || '';
        if (bairro) bairro.value = data.bairro || '';
        if (cidade) cidade.value = data.localidade || '';
        if (estado) estado.value = data.uf || '';

        if (status) { status.innerText = '✓'; status.style.color = 'green'; }
    } catch (e) {
        if (status) { status.innerText = 'Erro ao consultar CEP.'; status.style.color = 'red'; }
        console.error('Erro ViaCEP:', e);
    }
}

// Inicializa listeners do CEP
document.addEventListener('DOMContentLoaded', () => {
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('blur', () => consultarCEP(cepInput.value));
        cepInput.addEventListener('input', () => {
            const digits = normalizarCEP(cepInput.value);
            // Formata como 00000-000
            if (digits.length <= 8) {
                const fmt = digits.replace(/(\d{5})(\d{0,3})/, (m, p1, p2) => p2 ? `${p1}-${p2}` : p1);
                cepInput.value = fmt;
            }
            if (digits.length === 8) consultarCEP(digits);
        });
    }
});

// (Removido stub redundante do listener de criar conta)