import { ref, onMounted, onUnmounted } from "vue";

export function useOffline() {
  const isOnline = ref(navigator.onLine);
  const pendingSync = ref([]);

  const updateOnlineStatus = () => {
    isOnline.value = navigator.onLine;

    if (isOnline.value && pendingSync.value.length > 0) {
      syncPendingData();
    }
  };

  const addToSyncQueue = (data) => {
    const syncItem = {
      id: Date.now() + Math.random(),
      timestamp: new Date().toISOString(),
      data,
      synced: false,
    };

    pendingSync.value.push(syncItem);
    saveToLocalStorage();

    if (isOnline.value) {
      syncPendingData();
    }
  };

  const syncPendingData = async () => {
    if (!isOnline.value || pendingSync.value.length === 0) return;

    console.log("Syncing pending data...", pendingSync.value.length, "items");

    // TODO: Replace with actual API calls to Firebase
    for (const item of pendingSync.value) {
      if (!item.synced) {
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 500));

          // Mark as synced
          item.synced = true;
          console.log("Synced item:", item.id);
        } catch (error) {
          console.error("Failed to sync item:", item.id, error);
        }
      }
    }

    // Remove synced items
    pendingSync.value = pendingSync.value.filter((item) => !item.synced);
    saveToLocalStorage();
  };

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem(
        "tappay_pending_sync",
        JSON.stringify(pendingSync.value)
      );
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  };

  const loadFromLocalStorage = () => {
    try {
      const stored = localStorage.getItem("tappay_pending_sync");
      if (stored) {
        pendingSync.value = JSON.parse(stored);
      }
    } catch (error) {
      console.error("Failed to load from localStorage:", error);
    }
  };

  onMounted(() => {
    loadFromLocalStorage();
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);

    // Try to sync on mount if online
    if (isOnline.value) {
      syncPendingData();
    }
  });

  onUnmounted(() => {
    window.removeEventListener("online", updateOnlineStatus);
    window.removeEventListener("offline", updateOnlineStatus);
  });

  return {
    isOnline,
    pendingSync,
    addToSyncQueue,
    syncPendingData,
  };
}
