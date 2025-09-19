# Jogo de Damas Online

Este é um projeto de um jogo de damas online desenvolvido para a disciplina de Programação para Web (INE5646) da UFSC.

## 🎮 Funcionalidades
- Jogo de damas completo com regras básicas
- Movimentação de peças com validação
- Captura de peças adversárias
- Promoção de peças a dama
- Placar de peças capturadas
- Controles para reiniciar e iniciar novo jogo
- Interface responsiva para diferentes dispositivos

## 🛠️ Tecnologias Utilizadas
- **HTML5** - Estrutura da página e semântica
- **CSS3** - Estilização e layout responsivo
- **JavaScript** - Lógica do jogo e interatividade
- **Apache** - Servidor web para deploy
- **SSL/TLS** - Certificado autoassinado para HTTPS

## 🚀 Deploy no VPS UFSC

Este projeto está configurado para deploy no servidor VPS da UFSC. Os arquivos incluem:

### Arquivos de Deploy
- `deploy.sh` - Script automatizado para Linux/Mac
- `deploy.ps1` - Script automatizado para Windows PowerShell
- `check_deploy.sh` - Verificação pré-deploy
- `DEPLOY_GUIDE.md` - Guia completo de deploy
- `.htaccess` - Configurações do Apache

### Como fazer o Deploy

1. **Preparação:**
   ```bash
   # Verificar se tudo está pronto
   ./check_deploy.sh
   ```

2. **Deploy Automatizado:**
   ```bash
   # Linux/Mac
   ./deploy.sh
   
   # Windows PowerShell
   .\deploy.ps1
   ```

3. **Deploy Manual:**
   ```bash
   # Via SCP
   scp -4r * idUFSC@servidor.idUFSC.vms.ufsc.br:/var/www/html/
   ```

### Pré-requisitos para Deploy
- Conta no VPS da UFSC
- Conexão VPN da UFSC (se fora da rede institucional)
- Cliente SSH/SCP ou FileZilla

## 🎯 Como Jogar

### Localmente
1. Abra o arquivo `index.html` no seu navegador
2. Ou use um servidor local:
   ```bash
   python3 -m http.server 8080
   # Acesse: http://localhost:8080
   ```

### No Servidor VPS
1. Acesse: `https://seu_servidor.idUFSC.vms.ufsc.br`
2. Siga as instruções na tela para jogar

### Regras do Jogo
- Peças vermelhas começam
- Clique em uma peça para selecioná-la
- Clique em uma casa válida para mover
- Capture peças adversárias saltando sobre elas
- Chegue ao final do tabuleiro para promover a dama

## 📁 Estrutura do Projeto
```
├── index.html          # Página principal
├── CSS/
│   └── style.css      # Estilos do jogo
├── favicon.svg        # Ícone do site
├── readme.md          # Este arquivo
├── .htaccess          # Configurações Apache
├── DEPLOY_GUIDE.md    # Guia de deploy
├── deploy.sh          # Script deploy Linux
├── deploy.ps1         # Script deploy Windows
├── check_deploy.sh    # Verificação pré-deploy
└── DOM.html           # Árvore DOM (opcional)
```

## 👥 Equipe
- **Marcelo Dutra Mendonça** (17203357)
- **Jan Bortolanza** (20203632)

## 📚 Disciplina
**INE5646 - Programação para Web**  
Universidade Federal de Santa Catarina (UFSC)

## 🔗 Links
- [Repositório GitHub](https://github.com/MarkiCast/INE5646-Programacao-para-Web)
- [Moodle da Disciplina](https://presencial.moodle.ufsc.br/)
- [VPN UFSC](https://setic.ufsc.br/servicos/acesso-a-redeufsc/servico-de-vpn-virtual-private-network)

## 📄 Licença
Este projeto foi desenvolvido para fins educacionais como parte da disciplina INE5646 da UFSC.