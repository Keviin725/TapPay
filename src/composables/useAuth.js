import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import {
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  getAuth,
} from "firebase/auth";
import { doc, getDoc, collection, getDocs, setDoc, updateDoc, serverTimestamp, query, where } from "firebase/firestore";
import { auth, db } from "../firebase/config";

const user = ref(null);
const userRole = ref(null);
const loading = ref(false);
const authReady = ref(false);

const OPERATORS_COLLECTION = "operators";

const toDate = (value) => {
  if (!value) return null;
  if (value.toDate) return value.toDate();
  return value instanceof Date ? value : new Date(value);
};

const generateRandomPassword = () => {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*';
  const allChars = uppercase + lowercase + numbers + symbols;
  
  let password = '';
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  
  for (let i = password.length; i < 12; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  return password.split('').sort(() => Math.random() - 0.5).join('');
};

export function useAuth() {
  const router = useRouter();

  const isAuthenticated = computed(() => !!user.value);
  const isOperator = computed(() => userRole.value === "operator");
  const isAdmin = computed(() => userRole.value === "admin");

  // Initialize auth state and persistence
  const initAuth = async () => {
    await setPersistence(auth, browserLocalPersistence);

    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          // Fetch operator document to get role
          const operatorDoc = await getDoc(doc(db, OPERATORS_COLLECTION, firebaseUser.uid));
          if (operatorDoc.exists()) {
            const data = operatorDoc.data();
            user.value = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: data.name || firebaseUser.displayName,
            };
            userRole.value = data.role || "operator";
          } else {
            user.value = null;
            userRole.value = null;
          }
        } else {
          user.value = null;
          userRole.value = null;
        }
        
        authReady.value = true;
        resolve();
      });
    });
  };

  const login = async (email, password) => {
    loading.value = true;
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      const operatorDoc = await getDoc(doc(db, OPERATORS_COLLECTION, firebaseUser.uid));
      if (!operatorDoc.exists()) {
        throw new Error("Operador não encontrado no sistema");
      }

      const data = operatorDoc.data();
      if (!data.active) {
        throw new Error("Operador inativo");
      }

      user.value = {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: data.name || firebaseUser.displayName,
      };
      userRole.value = data.role || "operator";

      return { success: true, role: userRole.value };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    loading.value = true;
    try {
      await signOut(auth);
      user.value = null;
      userRole.value = null;
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      loading.value = false;
    }
  };

  const getAllOperators = async () => {
    try {
      const snaps = await getDocs(collection(db, OPERATORS_COLLECTION));
      return snaps.docs.map((d) => ({
        id: d.id,
        ...d.data(),
        createdAt: toDate(d.data().createdAt),
      }));
    } catch (error) {
      console.error("Error fetching operators:", error);
      return [];
    }
  };

  const createOperator = async (operatorData) => {
    try {
      const q = query(collection(db, OPERATORS_COLLECTION), where("email", "==", operatorData.email));
      const existing = await getDocs(q);
      if (!existing.empty) {
        throw new Error("Email já cadastrado");
      }

      const tempPassword = generateRandomPassword();

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        operatorData.email,
        tempPassword
      );

      const firebaseUser = userCredential.user;

      const operatorPayload = {
        ...operatorData,
        uid: firebaseUser.uid,
        email: operatorData.email,
        active: true,
        createdAt: serverTimestamp(),
      };

      await setDoc(doc(db, OPERATORS_COLLECTION, firebaseUser.uid), operatorPayload);

      return {
        id: firebaseUser.uid,
        ...operatorPayload,
        createdAt: new Date(),
        tempPassword: tempPassword,
      };
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const deactivateOperator = async (operatorId) => {
    try {
      await updateDoc(doc(db, OPERATORS_COLLECTION, operatorId), { active: false });
      const snap = await getDoc(doc(db, OPERATORS_COLLECTION, operatorId));
      return {
        id: snap.id,
        ...snap.data(),
        createdAt: toDate(snap.data().createdAt),
      };
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const updateOperator = async (operatorId, updates) => {
    try {
      await updateDoc(doc(db, OPERATORS_COLLECTION, operatorId), {
        ...updates,
        updatedAt: serverTimestamp(),
      });
      const snap = await getDoc(doc(db, OPERATORS_COLLECTION, operatorId));
      return {
        id: snap.id,
        ...snap.data(),
        createdAt: toDate(snap.data().createdAt),
      };
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const deleteOperator = async (operatorId) => {
    try {
      await updateDoc(doc(db, OPERATORS_COLLECTION, operatorId), {
        active: false,
        deletedAt: serverTimestamp(),
      });
    } catch (error) {
      throw new Error(error.message);
    }
  };

  return {
    user,
    userRole,
    loading,
    authReady,
    isAuthenticated,
    isOperator,
    isAdmin,
    initAuth,
    login,
    logout,
    getAllOperators,
    createOperator,
    deactivateOperator,
    updateOperator,
    deleteOperator,
  };
}
