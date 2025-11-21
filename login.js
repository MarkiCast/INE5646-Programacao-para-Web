// login.js - Versão Produção

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', handleLogin);
});

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loginBtn = document.getElementById('loginBtn');
    const btnText = loginBtn.querySelector('.btn-text');
    const spinner = loginBtn.querySelector('.spinner-border');
    
    clearAlerts();
    
    if (!validateForm(email, password)) {
        return;
    }
    
    setLoadingState(loginBtn, btnText, spinner, true);
    
    try {
        const response = await makeLoginRequest(email, password);
        
        if (response.ok) {
            await handleSuccessResponse(response);
        } else {
            await handleErrorResponse(response);
        }
        
    } catch (error) {
        console.error('Erro:', error);
        showAlert('Erro de conexão. Tente novamente.', 'danger');
    } finally {
        setLoadingState(loginBtn, btnText, spinner, false);
    }
}

function validateForm(email, password) {
    if (!email || !password) {
        showAlert('Por favor, preencha todos os campos.', 'danger');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Por favor, insira um email válido.', 'danger');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

async function makeLoginRequest(email, password) {
    const response = await fetch('/api/login', {  // URL relativa - mesmo domínio
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            password: password
        }),
        credentials: 'include'  // Cookies funcionarão
    });
    
    return response;
}

async function handleSuccessResponse(response) {
    const data = await response.json();
    
    showAlert('Login realizado com sucesso! Redirecionando...', 'success');
    
    // Salvar dados do usuário se necessário
    if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    setTimeout(() => {
        window.location.href = '/dashboard.html';
    }, 2000);
}

async function handleErrorResponse(response) {
    try {
        const data = await response.json();
        const errorMessage = data.message || 'Erro ao fazer login. Verifique suas credenciais.';
        showAlert(errorMessage, 'danger');
    } catch (error) {
        showAlert('Erro ao processar resposta do servidor.', 'danger');
    }
}

function setLoadingState(loginBtn, btnText, spinner, isLoading) {
    if (isLoading) {
        btnText.textContent = 'Entrando...';
        spinner.classList.remove('d-none');
        loginBtn.disabled = true;
    } else {
        btnText.textContent = 'Entrar';
        spinner.classList.add('d-none');
        loginBtn.disabled = false;
    }
}

function showAlert(message, type) {
    const alertContainer = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    alertContainer.appendChild(alert);
}

function clearAlerts() {
    const alertContainer = document.getElementById('alertContainer');
    alertContainer.innerHTML = '';
}