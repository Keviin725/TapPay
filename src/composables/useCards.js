import { collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, runTransaction, query, where, orderBy, limit, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

const CARDS_COLLECTION = "cards";
const TRANSACTIONS_COLLECTION = "transactions";
const LOGS_COLLECTION = "systemLogs";

const toDate = (value) => {
  if (!value) return null;
  if (value.toDate) return value.toDate();
  return value instanceof Date ? value : new Date(value);
};

const mapCardDoc = (snap) => {
  const data = snap.data();
  return {
    id: snap.id,
    ...data,
    createdAt: toDate(data.createdAt),
    lastTransaction: data.lastTransaction
      ? { ...data.lastTransaction, date: toDate(data.lastTransaction.date) }
      : null,
  };
};

export function useCards() {
  const getCard = async (cardCode) => {
    const code = cardCode.toUpperCase();
    const ref = doc(db, CARDS_COLLECTION, code);
    const snap = await getDoc(ref);
    return snap.exists() ? mapCardDoc(snap) : null;
  };

  const getAllCards = async () => {
    const snaps = await getDocs(collection(db, CARDS_COLLECTION));
    return snaps.docs.map(mapCardDoc);
  };

  const createCard = async (cardData) => {
    const code = cardData.code.toUpperCase();
    const ref = doc(db, CARDS_COLLECTION, code);
    const payload = {
      ...cardData,
      code,
      balance: cardData.initialValue,
      totalSpent: 0,
      active: true,
      createdAt: serverTimestamp(),
      lastTransaction: null,
    };
    await setDoc(ref, payload);
    const snap = await getDoc(ref);
    return mapCardDoc(snap);
  };

  const updateCardBalance = async (cardCode, amount, operator, zone) => {
    const code = cardCode.toUpperCase();
    const cardRef = doc(db, CARDS_COLLECTION, code);
    let updatedCard = null;

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(cardRef);
      if (!snap.exists()) throw new Error("Cartão não encontrado");

      const card = snap.data();
      if (card.active === false) throw new Error("Cartão inativo");
      if ((card.balance || 0) < amount) throw new Error("Saldo insuficiente");

      const newBalance = Math.max((card.balance || 0) - amount, 0);
      const newTotalSpent = (card.totalSpent || 0) + amount;
      const lastTransaction = {
        amount,
        date: serverTimestamp(),
        operator,
        zone,
        type: "debit",
      };

      tx.update(cardRef, {
        balance: newBalance,
        totalSpent: newTotalSpent,
        lastTransaction,
        active: newBalance > 0 ? card.active !== false : false,
      });

      const txRef = doc(collection(db, TRANSACTIONS_COLLECTION));
      tx.set(txRef, {
        cardCode: code,
        ...lastTransaction,
      });

      updatedCard = {
        id: snap.id,
        ...card,
        balance: newBalance,
        totalSpent: newTotalSpent,
        lastTransaction: { ...lastTransaction, date: new Date() },
        active: newBalance > 0 ? card.active !== false : false,
      };
    });

    return updatedCard;
  };

  const getCardsByType = async (type) => {
    const q = query(collection(db, CARDS_COLLECTION), where("type", "==", type));
    const snaps = await getDocs(q);
    return snaps.docs.map(mapCardDoc);
  };

  const getCardsByBalanceRange = async (minPercentage, maxPercentage) => {
    const cards = await getAllCards();
    return cards.filter((card) => {
      const percentage = (card.balance / card.initialValue) * 100;
      return percentage >= minPercentage && percentage <= maxPercentage;
    });
  };

  const deactivateCard = async (cardCode) => {
    const code = cardCode.toUpperCase();
    const ref = doc(db, CARDS_COLLECTION, code);
    await updateDoc(ref, { active: false });
    const snap = await getDoc(ref);
    return mapCardDoc(snap);
  };

  const getCardTransactions = async (cardCode) => {
    const code = cardCode.toUpperCase();
    const q = query(
      collection(db, TRANSACTIONS_COLLECTION),
      where("cardCode", "==", code),
      orderBy("date", "desc"),
      limit(200)
    );
    const snaps = await getDocs(q);
    return snaps.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ...data,
        date: toDate(data.date),
      };
    });
  };

  const getSystemLogs = async () => {
    const q = query(
      collection(db, LOGS_COLLECTION),
      orderBy("timestamp", "desc"),
      limit(200)
    );
    const snaps = await getDocs(q);
    return snaps.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ...data,
        timestamp: toDate(data.timestamp),
      };
    });
  };

  const addSystemLog = async (text) => {
    const payload = {
      text,
      timestamp: serverTimestamp(),
    };
    const ref = await addDoc(collection(db, LOGS_COLLECTION), payload);
    const snap = await getDoc(ref);
    const data = snap.data();
    return {
      id: ref.id,
      ...data,
      timestamp: toDate(data.timestamp),
    };
  };

  return {
    getCard,
    getAllCards,
    createCard,
    updateCardBalance,
    getCardsByType,
    getCardsByBalanceRange,
    deactivateCard,
    getCardTransactions,
    getSystemLogs,
    addSystemLog,
  };
}
