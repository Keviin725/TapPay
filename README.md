# TapPay - Sistema de Gestão de Cartões de Consumo para Eventos

Sistema moderno para gerenciar cartões de crédito virtuais em eventos, permitindo transações em diferentes zonas com controle administrativo total.

## 🎯 Visão Geral

TapPay é uma plataforma web desenvolvida com **Vue 3** e **Firebase** que permite:

- **Gestão de Cartões**: Criar e gerenciar cartões virtuais (Ouro, Prata, Bronze) para eventos
- **Transações em Tempo Real**: Registrar débitos de cartões por zona do evento
- **Controle de Operadores**: Admin pode criar/gerenciar/desativar operadores
- **Dashboard Analítico**: Visualizar estatísticas e histórico de transações
- **Sistema de Eventos**: Criar eventos com múltiplas zonas de acesso
- **Logs de Sistema**: Rastreamento completo de ações administrativas

## 🚀 Stack Tecnológico

- **Frontend**: Vue 3 + Vue Router + Vite
- **UI**: Tailwind CSS + Heroicons
- **Backend**: Firebase (Auth, Firestore, Cloud Functions)
- **Build**: Node.js 22 + Yarn

## 📋 Pré-requisitos

- Node.js 22+
- Yarn 1.22+
- Conta Firebase com projeto ativo (`tappay-10a13`)
- Arquivo `scripts/serviceAccountKey.json` para admin

## 🔧 Instalação & Setup

### 1. Clonar e instalar dependências
```bash
cd TapPay
yarn install
```

### 2. Gerar dados de teste (reset de BD)
```bash
yarn setup:admin
```

Este script:
- Limpa completamente a base de dados
- Cria 1 admin + 2 operadores
- Gera 30 cartões (Ouro, Prata, Bronze) com saldos variados
- Cria ~100+ transações de teste
- Cria 1 evento ativo ("Festival de Verão 2026")

**Credenciais geradas:**
```
Admin: admin@tappay.com / Admin123!
Operador 1: joao@tappay.com / Operator123!
Operador 2: maria@tappay.com / Operator123!
```

### 3. Deploy das regras Firestore
```bash
firebase deploy --only firestore:rules
```

### 4. Iniciar desenvolvimento
```bash
yarn dev
```

Acesso: `http://localhost:5173`

### 5. Build para produção
```bash
yarn build
```

## 📁 Estrutura do Projeto

```
TapPay/
├── src/
│   ├── components/          # Componentes Vue reutilizáveis
│   │   ├── ui/             # Componentes base (Button, Input, etc)
│   │   ├── Access.vue      # Tela de acesso
│   │   ├── Hero.vue        # Hero section
│   │   └── ...
│   ├── composables/        # Lógica compartilhada
│   │   ├── useAuth.js      # Autenticação e gestão de operadores
│   │   ├── useCards.js     # Gestão de cartões e transações
│   │   ├── useEvents.js    # Gestão de eventos
│   │   └── useOffline.js   # Estado offline
│   ├── views/              # Páginas principais
│   │   ├── Login.vue       # Autenticação
│   │   ├── AdminDashboard.vue   # Dashboard admin
│   │   ├── OperatorDashboard.vue # Dashboard operador
│   │   ├── CardManagement.vue    # Gestão de cartões
│   │   └── ...
│   ├── firebase/
│   │   └── config.js       # Configuração Firebase
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── scripts/
│   ├── setupAdmin.js       # Script de setup inicial
│   └── serviceAccountKey.json # Credenciais de serviço (gitignored)
├── firestore.rules         # Regras de segurança Firestore
├── firebase.json           # Config Firebase
├── .firebaserc             # Projeto Firebase padrão
├── vite.config.js
├── package.json
└── index.html
```

## 🔐 Segurança - Firestore Rules

As regras em `firestore.rules` implementam:

### Operadores
- ✅ Admin lê todos os operadores
- ✅ Operador lê apenas seus dados
- ✅ Apenas admin cria operadores
- ✅ Apenas admin atualiza/deleta

### Cartões
- ✅ Todos autenticados leem cartões
- ✅ Apenas admin cria/deleta cartões
- ✅ Operadores ativos podem debitar cartões

### Transações
- ✅ Todos autenticados leem transações
- ✅ Operadores ativos criam transações (débito)
- ✅ Transações são imutáveis após criação

### Logs
- ✅ Admin e operadores leem logs
- ✅ Operadores ativos criam logs
- ✅ Logs imutáveis

### Eventos
- ✅ Todos autenticados leem eventos
- ✅ Apenas admin cria/atualiza/deleta eventos

## 🔄 Fluxo de Dados

### Login
```
User → Firebase Auth → getDoc(operators/) → Fetch role → Set user state
```

### Criar Operador (Admin)
```
Admin form → createUserWithEmailAndPassword() → Generate random password
→ setDoc(operators/) → Show password modal
```

### Transação
```
Operator selects card + amount + zone → createTransaction()
→ updateDoc(cards, balance-=amount) → Log transaction → Update stats
```

### Dashboard
```
getAllCards() → getAllTransactions() → Calculate stats → Chart + Table
```

## 📊 Estrutura Firestore

### Collections

**operators**
```javascript
{
  uid: string,
  name: string,
  email: string,
  role: 'admin' | 'operator',
  active: boolean,
  createdAt: timestamp
}
```

**cards**
```javascript
{
  code: string (PK),
  type: 'Ouro' | 'Prata' | 'Bronze',
  initialValue: number,
  balance: number,
  totalSpent: number,
  active: boolean,
  createdAt: timestamp,
  lastTransaction: timestamp
}
```

**transactions**
```javascript
{
  cardCode: string,
  amount: number,
  operator: string (email),
  zone: string,
  item: string,
  date: timestamp,
  createdAt: timestamp
}
```

**systemLogs**
```javascript
{
  text: string,
  timestamp: timestamp,
  action?: string,
  targetUid?: string,
  adminUid?: string
}
```

**events**
```javascript
{
  name: string,
  date: timestamp,
  zones: string[],
  active: boolean,
  createdAt: timestamp
}
```

## 🎯 Funcionalidades Principais

### Admin Dashboard
- 📊 Estatísticas (Total Arrecadado, Cartões Ativos, Gasto Médio)
- 👥 Gestão de Operadores (CRUD)
- 🎫 Gestão de Cartões
- 📋 Logs do Sistema
- 🎉 Gestão de Eventos
- 📥 Export de Relatórios

### Operator Dashboard
- 💳 Processar Transações
- 📊 Ver Cartões Disponíveis
- 👁️ Histórico Pessoal
- 🗺️ Zonas do Evento

## 🛠️ Comandos Disponíveis

```bash
# Desenvolvimento
yarn dev              # Iniciar dev server

# Build
yarn build            # Build produção
yarn preview          # Preview do build

# Setup
yarn setup:admin      # Reset BD + dados realistas

# Firebase
firebase deploy --only firestore:rules    # Deploy das regras
firebase functions:log                    # Ver logs das funções
```

## 📱 Responsive Design

- Desktop: Dashboard completo
- Tablet: Layouts adaptados
- Mobile: Versão reduzida (em desenvolvimento)

## ⚠️ Notas Importantes

1. **Senhas Temporárias**: Ao criar operador, uma senha aleatória é gerada e exibida em modal único
2. **Sem Reset de Senha**: Senhas não têm auto-reset - admin cria nova conta se necessário
3. **Transações Imutáveis**: Uma vez criada, transação não pode ser editada
4. **Dados de Teste**: `yarn setup:admin` apaga todos os dados - use apenas em dev!
5. **Índices Firestore**: Alguns queries podem sugerir criar índices automaticamente

## 🐛 Troubleshooting

**"Missing or insufficient permissions"**
- Verifique se as regras em `firestore.rules` foram deployadas
- Confirme que o usuário tem role correto em Firestore

**"User not authenticated"**
- Faça logout e login novamente
- Limpe localStorage (DevTools → Application → Clear Storage)

**Cartões não aparecem**
- Execute `yarn setup:admin` para criar dados de teste
- Verifique se o evento está ativado

## 📝 Logs e Debugging

- Console do navegador (F12) mostra erros de cliente
- Firebase Console mostra erros de servidor
- `systemLogs` collection rastreia ações administrativas

## 🔄 Roadmap

- [ ] Cloud Functions para operações críticas
- [ ] Autenticação 2FA para admin
- [ ] Suporte a múltiplos eventos simultâneos
- [ ] Relatórios em PDF
- [ ] App mobile nativa
- [ ] Integração com gateway de pagamento real

## 📧 Suporte

Para dúvidas ou issues, contate a equipe de desenvolvimento.

---

**Versão**: 1.0  
**Última atualização**: 5 de janeiro de 2026
