/**
 * Setup script: Reset database + Create realistic test data
 * Run: node scripts/setupAdmin.js
 */

import admin from 'firebase-admin';
import { readFileSync } from 'fs';

const serviceAccount = JSON.parse(
  readFileSync('./scripts/serviceAccountKey.json', 'utf8')
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const auth = admin.auth();
const db = admin.firestore();

// Helper: Generate random date within last N days
const randomDate = (daysAgo) => {
  const now = new Date();
  const past = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  const random = new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()));
  return admin.firestore.Timestamp.fromDate(random);
};

// Helper: Delete collection
async function deleteCollection(collectionPath, batchSize = 100) {
  const collectionRef = db.collection(collectionPath);
  const query = collectionRef.limit(batchSize);

  return new Promise((resolve, reject) => {
    deleteQueryBatch(query, resolve).catch(reject);
  });
}

async function deleteQueryBatch(query, resolve) {
  const snapshot = await query.get();

  if (snapshot.size === 0) {
    resolve();
    return;
  }

  const batch = db.batch();
  snapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
  });
  await batch.commit();

  process.nextTick(() => {
    deleteQueryBatch(query, resolve);
  });
}

async function setupFirestore() {
  console.log('🔧 Configurando Firestore...\n');

  try {
    // 1. Reset: Limpar coleções existentes
    console.log('🗑️  Limpando base de dados...');
    const collections = ['cards', 'transactions', 'systemLogs', 'events', 'operators'];
    for (const collection of collections) {
      await deleteCollection(collection);
      console.log(`✅ Coleção ${collection} limpa`);
    }

    // 2. Limpar usuários do Authentication
    console.log('\n🗑️  Limpando usuários...');
    const listUsersResult = await auth.listUsers();
    for (const user of listUsersResult.users) {
      await auth.deleteUser(user.uid);
      console.log(`✅ Usuário deletado: ${user.email}`);
    }

    // 3. Criar admin user
    console.log('\n👤 Criando usuário admin...');
    const adminUser = await auth.createUser({
      email: 'admin@tappay.com',
      password: 'Admin123!',
      displayName: 'Admin Principal'
    });
    console.log('✅ Usuário admin criado:', adminUser.uid);

    await db.collection('operators').doc(adminUser.uid).set({
      name: 'Admin Principal',
      email: 'admin@tappay.com',
      role: 'admin',
      active: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    // 4. Criar 2 operadores
    console.log('\n👥 Criando operadores...');
    const operators = [
      { name: 'João Silva', email: 'joao@tappay.com', password: 'Operator123!' },
      { name: 'Maria Santos', email: 'maria@tappay.com', password: 'Operator123!' }
    ];

    for (const op of operators) {
      const opUser = await auth.createUser({
        email: op.email,
        password: op.password,
        displayName: op.name
      });

      await db.collection('operators').doc(opUser.uid).set({
        name: op.name,
        email: op.email,
        role: 'operator',
        active: true,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log(`✅ Operador criado: ${op.name} (${op.email})`);
    }

    // 5. Criar evento realista
    console.log('\n🎉 Criando evento...');
    const eventDoc = await db.collection('events').add({
      name: 'Festival de Verão 2026',
      date: admin.firestore.Timestamp.fromDate(new Date('2026-01-15')),
      zones: ['VIP', 'Pista', 'Camarote', 'Bar Principal', 'Bar VIP', 'Entrada'],
      active: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log('✅ Evento criado: Festival de Verão 2026');

    // 6. Criar cartões realistas
    console.log('\n🎫 Criando cartões...');
    const cardTypes = [
      { type: 'Ouro', count: 5, initialValue: 5000 },
      { type: 'Prata', count: 10, initialValue: 3000 },
      { type: 'Bronze', count: 15, initialValue: 1500 }
    ];

    const cards = [];
    let cardNumber = 1;

    for (const cardType of cardTypes) {
      for (let i = 0; i < cardType.count; i++) {
        const code = `CARD${String(cardNumber).padStart(3, '0')}`;
        const spentPercentage = 0.2 + Math.random() * 0.6; // 20% a 80% gasto
        const totalSpent = Math.floor(cardType.initialValue * spentPercentage);
        const balance = cardType.initialValue - totalSpent;
        const isActive = Math.random() > 0.1; // 90% ativos

        await db.collection('cards').doc(code).set({
          code,
          type: cardType.type,
          initialValue: cardType.initialValue,
          balance,
          totalSpent,
          active: isActive,
          createdAt: randomDate(7),
          lastTransaction: totalSpent > 0 ? randomDate(2) : null
        });

        cards.push({ code, type: cardType.type, totalSpent });
        cardNumber++;
      }
    }
    console.log(`✅ ${cards.length} cartões criados`);

    // 7. Criar transações realistas
    console.log('\n💳 Criando transações...');
    const zones = ['VIP', 'Pista', 'Camarote', 'Bar Principal', 'Bar VIP', 'Entrada'];
    const operatorEmails = ['joao@tappay.com', 'maria@tappay.com'];
    const items = ['Cerveja', 'Vodka', 'Whisky', 'Refrigerante', 'Água', 'Combo Drinks', 'Petiscos', 'Entrada VIP'];
    
    let totalTransactions = 0;
    for (const card of cards) {
      if (card.totalSpent === 0) continue;

      const numTransactions = Math.floor(Math.random() * 8) + 2; // 2 a 10 transações
      let remainingSpent = card.totalSpent;

      for (let i = 0; i < numTransactions && remainingSpent > 0; i++) {
        const isLast = i === numTransactions - 1;
        const amount = isLast ? remainingSpent : Math.floor(Math.random() * (remainingSpent / 2)) + 50;
        
        await db.collection('transactions').add({
          cardCode: card.code,
          amount,
          operator: operatorEmails[Math.floor(Math.random() * operatorEmails.length)],
          zone: zones[Math.floor(Math.random() * zones.length)],
          item: items[Math.floor(Math.random() * items.length)],
          date: randomDate(5),
          createdAt: admin.firestore.FieldValue.serverTimestamp()
        });

        remainingSpent -= amount;
        totalTransactions++;
      }
    }
    console.log(`✅ ${totalTransactions} transações criadas`);

    // 8. Criar logs do sistema
    console.log('\n📋 Criando logs do sistema...');
    const logMessages = [
      'Sistema inicializado',
      'Evento "Festival de Verão 2026" criado',
      'Lote de cartões gerado',
      'Operador João Silva ativado',
      'Operador Maria Santos ativado',
      'Backup automático realizado',
      'Relatório diário gerado',
      'Sincronização com servidor concluída'
    ];

    for (const msg of logMessages) {
      await db.collection('systemLogs').add({
        text: msg,
        timestamp: randomDate(5)
      });
    }
    console.log(`✅ ${logMessages.length} logs criados`);

    console.log('\n✨ Setup concluído com sucesso!\n');
    console.log('📋 Credenciais:');
    console.log('   👤 Admin: admin@tappay.com / Admin123!');
    console.log('   👤 Operador 1: joao@tappay.com / Operator123!');
    console.log('   👤 Operador 2: maria@tappay.com / Operator123!\n');
    console.log('📊 Dados criados:');
    console.log(`   🎫 ${cards.length} cartões (5 Ouro, 10 Prata, 15 Bronze)`);
    console.log(`   💳 ${totalTransactions} transações`);
    console.log(`   🎉 1 evento ativo (Festival de Verão 2026)`);
    console.log(`   📋 ${logMessages.length} logs do sistema\n`);
    console.log('⚠️  IMPORTANTE: Deploy das regras Firestore:');
    console.log('   firebase deploy --only firestore:rules\n');

  } catch (error) {
    console.error('❌ Erro durante o setup:', error);
    process.exit(1);
  }

  process.exit(0);
}

setupFirestore();
