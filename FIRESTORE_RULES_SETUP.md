# 🔐 Firestore Security Rules - Setup

## Como Atualizar as Regras de Segurança

### Opção 1: Usar Firebase CLI (Recomendado)

1. **Instalar Firebase CLI (se não tiver)**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Login no Firebase**:
   ```bash
   firebase login
   ```

3. **Atualizar as regras**:
   ```bash
   firebase deploy --only firestore:rules
   ```

### Opção 2: Console Firebase (Manual)

1. Ir para [Firebase Console](https://console.firebase.google.com)
2. Selecionar o projeto `tappay-10a13`
3. Ir para **Firestore Database** → **Rules**
4. Copiar o conteúdo do arquivo `firestore.rules`
5. Colar no editor do console
6. Clicar em **Publish**

---

## 📋 O que as Regras Fazem

### **OPERATORS**
- ✅ Admin: ler todos, criar, atualizar, deletar
- ✅ Operador: ler apenas a si mesmo
- ✅ Autenticação obrigatória

### **CARDS**
- ✅ Todos autenticados: ler
- ✅ Admin: criar, atualizar, deletar
- ✅ Operador: atualizar saldo (apenas débito/deactivate)

### **TRANSACTIONS**
- ✅ Todos autenticados: ler
- ✅ Operador: criar (débito)
- ✅ Imutáveis após criação

### **SYSTEMLOGS**
- ✅ Operador/Admin: ler
- ✅ Operador/Admin: criar logs
- ✅ Imutáveis após criação

### **EVENTS**
- ✅ Todos autenticados: ler
- ✅ Admin: criar, atualizar, deletar

---

## ⚠️ Importante

Depois de atualizar as regras, teste se tudo está funcionando:

1. Fazer login como operador
2. Verificar se consegue ler cartões
3. Verificar se consegue criar transação
4. Fazer login como admin
5. Verificar se consegue criar evento

---

## 🔗 Referência

- [Firebase Security Rules Docs](https://firebase.google.com/docs/rules/basics)
- [Firestore Rules Guide](https://firebase.google.com/docs/firestore/security/get-started)
