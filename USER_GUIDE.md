# 📖 User Guide - TapPay

Guia prático para usar o sistema TapPay de pagamentos em eventos.

## 🎯 Tipos de Usuário

### 👨‍💼 Administrador
Controla todo o sistema: operadores, cartões, eventos, relatórios.

### 👤 Operador
Processa transações dos clientes nos cartões durante o evento.

---

## 🔑 Acesso ao Sistema

### Login
1. Acesse `http://localhost:5173` (ou domínio em produção)
2. Insira seu **email** e **senha**
3. Clique em **"Entrar"**

### Primeiros Acessos

**Credenciais Padrão** (após `yarn setup:admin`):
- Admin: `admin@tappay.com` / `Admin123!`
- Operador 1: `joao@tappay.com` / `Operator123!`
- Operador 2: `maria@tappay.com` / `Operator123!`

> ⚠️ **Importante**: Altere as senhas padrão assim que possível!

---

## 👨‍💼 Guia do Administrador

### Dashboard Inicial
Ao fazer login, você verá o **Admin Dashboard** com:
- 📊 **Estatísticas**: Total arrecadado, cartões ativos, gasto médio
- 📋 **Atividade Recente**: Logs das últimas ações
- 🎯 **Menu Principal**: Acesso a todas as funcionalidades

### 1️⃣ Gestão de Operadores

#### Criar Novo Operador
1. Clique em **"Operadores"** (ícone 👥)
2. Clique em **"Adicionar Novo Operador"**
3. Preencha:
   - **Nome**: Ex. "João Silva"
   - **Email**: Ex. "joao@empresa.com"
   - **Função**: Escolha "Operador" ou "Administrador"
4. Clique **"Adicionar Operador"**
5. Uma **modal com a senha temporária** aparecerá
6. **Copie a senha** e compartilhe com segurança

#### Editar Operador
1. Encontre o operador na lista
2. Clique em **"Editar"**
3. Altere nome ou função
4. Clique **"Guardar"**

#### Ativar/Desativar Operador
1. Encontre o operador na lista
2. Clique em **"Ativar"** ou **"Desativar"** (botão vermelho/verde)
3. Operadores inativos **não podem processar transações**

#### Deletar Operador
1. Encontre o operador na lista
2. Clique em **"Deletar"**
3. ⚠️ Esta ação é **irreversível**

### 2️⃣ Gestão de Cartões

#### Visualizar Cartões
1. Clique em **"Cartões"** (ícone 💳)
2. Veja lista de todos os cartões com:
   - Código do cartão
   - Tipo (Ouro, Prata, Bronze)
   - Saldo atual
   - Total gasto
   - Status (Ativo/Inativo)

#### Filtros
- **Por Tipo**: Clique no tipo para filtrar
- **Por Status**: Veja apenas cartões ativos ou inativos
- **Busca**: Digite o código para encontrar cartão específico

#### Ativar/Desativar Cartão
1. Encontre o cartão na lista
2. Clique no botão de status
3. Cartões inativos não podem ser usados em transações

#### Ver Histórico do Cartão
1. Encontre o cartão
2. Clique em **"Ver Histórico"**
3. Veja todas as transações desse cartão:
   - Data e hora
   - Valor debitado
   - Operador que processou
   - Zona onde foi gasto

### 3️⃣ Gestão de Eventos

#### Criar Novo Evento
1. Clique em **"Eventos"** (ícone 🎉)
2. Clique em **"Criar Novo Evento"**
3. Preencha:
   - **Nome**: Ex. "Festival de Verão 2026"
   - **Data**: Selecione a data do evento
   - **Zonas**: Digite as zonas separadas por vírgula
     - Exemplo: `VIP, Pista, Bar, Camarote`
4. Clique **"Criar Evento"**

#### Ativar Evento
1. Veja a lista de eventos
2. Se um evento está inativo (cinzento), clique **"Ativar"**
3. ⚠️ **Importante**: Apenas UM evento pode estar ativo por vez
4. Operadores só podem processar transações do evento ativo

#### Zonas do Evento
Zonas são áreas do evento onde transações ocorrem:
- `VIP`: Área VIP
- `Pista`: Pista de dança
- `Bar`: Balcão de bebidas
- `Camarote`: Área de camarote
- etc.

### 4️⃣ Visualizar Estatísticas

O dashboard mostra em tempo real:
- **Total Arrecadado**: Soma de todos os débitos
- **Cartões Ativos**: Quantos cartões têm saldo > 0
- **Gasto Médio/Cartão**: Valor médio gasto por cartão

### 5️⃣ Logs do Sistema

#### Acessar Logs
1. Clique em **"Relatórios"** (ícone 📋)
2. Veja todos os logs com:
   - Ação realizada
   - Data/hora
   - Usuário responsável

#### Tipos de Logs
- Operador criado/deletado
- Cartão ativado/desativado
- Evento criado/ativado
- Senha redefinida
- etc.

### 6️⃣ Exportar Relatório

1. Vá para **"Cartões"**
2. Clique em **"Exportar Relatório"**
3. Um arquivo **CSV** é baixado com:
   - Código do cartão
   - Tipo
   - Saldo
   - Total gasto

---

## 👤 Guia do Operador

### Dashboard Operador
Ao fazer login, você verá o **Operator Dashboard** com:
- 💳 **Cartões Disponíveis**: Lista de cartões ativos para o evento
- 📊 **Suas Transações**: Histórico de transações que você processou
- 🗺️ **Zonas Ativas**: Zonas onde você pode processar

### 1️⃣ Processar Transação

#### Passo a Passo
1. **Selecione o Cartão**
   - Clique no cartão do cliente
   - Veja: Código, Tipo, Saldo
   - ⚠️ Se saldo < valor da transação, cartão será recusado

2. **Insira o Valor**
   - Digite o valor do consumo
   - Ex: 150 MT para uma cerveja

3. **Escolha a Zona**
   - Onde a transação está acontecendo
   - Ex: "Bar", "Pista", "VIP"

4. **Describe o Consumo** (opcional)
   - O que foi consumido
   - Ex: "2x Cerveja", "1x Whisky"

5. **Clique "Confirmar"**
   - A transação é processada
   - Veja mensagem de sucesso
   - Saldo do cartão é atualizado imediatamente

### 2️⃣ Visualizar Saldo

- **Em tempo real**: Cada cartão mostra saldo atualizado
- **Cartões bloqueados**: Se saldo = 0, cartão não pode ser usado
- **Alertas**: Sistema avisa se saldo está baixo

### 3️⃣ Seu Histórico

#### Ver Suas Transações
1. Clique em **"Meu Histórico"**
2. Veja:
   - Cartões que você debitou
   - Valores processados
   - Data/hora exata
   - Zona onde processou
   - O que foi consumido

#### Filtrar
- Por data
- Por zona
- Por valor

### 4️⃣ Trocar Senha

> ⚠️ **Nota**: Atualmente, operadores não podem trocar senha diretamente.
> Solicite ao administrador para criar uma nova conta se necessário.

---

## ⚠️ Boas Práticas

### Para Administradores
- ✅ **Backup**: Faça backup regularmente dos dados em Firestore
- ✅ **Senhas**: Compartilhe senhas temporárias de forma segura (WhatsApp/email)
- ✅ **Eventos**: Ative apenas o evento em uso para evitar confusões
- ✅ **Operadores**: Desative operadores que saíram
- ⛔ **Nunca**: Compartilhe dados de login via chat aberto

### Para Operadores
- ✅ **Confirme**: Sempre confirme o cartão correto antes de débito
- ✅ **Zona**: Escolha a zona correta da transação
- ✅ **Descrição**: Adicione descrição do consumo para auditoria
- ✅ **Reporte**: Comunique problemas imediatamente
- ⛔ **Nunca**: Processe transação em cartão errado (é irreversível)

---

## 🆘 Problemas Comuns

### "Não consigo fazer login"
- ✅ Verifique se email e senha estão corretos
- ✅ Verifique se Caps Lock está desativado
- ✅ Faça logout (se tiver acesso) e tente novamente
- ✅ Limpe cookies: DevTools → Application → Clear Storage

### "Cartão recusado"
- ❌ Saldo insuficiente (comum)
- ❌ Cartão está inativo (admin desativou)
- ❌ Evento não está ativo
- ✅ Contacte admin para verificar

### "Não vejo evento ativo"
- ✅ Nenhum evento foi ativado
- ✅ Pedir ao admin para criar e ativar evento
- ✅ Confirmar que você tem permissão de acesso

### "Transação desapareceu"
- ✅ Transações aparecem em "Meu Histórico" após 30 segundos
- ✅ Se não aparecer, recarregue página
- ✅ Contacte admin para verificar logs

### "Não consigo criar operador"
- ❌ Você não é admin
- ❌ Email já existe no sistema
- ✅ Contacte admin ou use email diferente

---

## 💡 Dicas & Truques

### Dashboard
- 📱 Use modo tela cheia (F11) para melhor visualização
- 🔄 Página atualiza dados automaticamente
- 📊 Gráficos são interativos (clique para filtrar)

### Transações
- ⚡ Processe em lote: selecione múltiplos cartões seguidos
- 💾 Descrições são salvas para auditoria
- 📊 Veja relatórios detalhados por zona

### Backup
- 📥 Exporte relatórios em CSV regularmente
- ☁️ Dados são sincronizados com Firebase automaticamente
- 🔐 Backups automáticos a cada 24h

---

## 📞 Suporte

**Dúvidas ou problemas?**
- 📧 Email: suporte@tappay.com
- 💬 WhatsApp: +258 82 XXX XXXX
- 🔧 Technical: tech-support@tappay.com

---

**Versão**: 1.0  
**Última atualização**: 5 de janeiro de 2026  
**Desenvolvido com ❤️ por TapPay Team**
