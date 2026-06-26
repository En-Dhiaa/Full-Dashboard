/* IndexedDB Offline Storage Manager (offline-db.js) */

const DB_NAME = 'AgriVetERP_OfflineDB';
const DB_VERSION = 2;
const STORES = ['stores', 'suppliers', 'customers', 'products', 'inventory', 'users', 'auditLogs', 'userSessions', 'settings'];

export function initOfflineDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      console.warn('This browser does not support IndexedDB offline caching.');
      resolve(null);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
      console.error('IndexedDB open error:', event.target.error);
      reject(event.target.error);
    };

    request.onsuccess = (event) => {
      const db = event.target.result;
      console.log('IndexedDB offline-first database initialized successfully');
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      STORES.forEach(storeName => {
        if (!db.objectStoreNames.contains(storeName)) {
          // Determine the primary key name
          let keyPath = 'id';
          if (storeName === 'stores') keyPath = 'StoreId';
          else if (storeName === 'suppliers') keyPath = 'SupplierId';
          else if (storeName === 'customers') keyPath = 'CustomerId';
          else if (storeName === 'products') keyPath = 'ProductId';
          else if (storeName === 'inventory') keyPath = 'InventoryId';
          else if (storeName === 'users') keyPath = 'UserId';
          else if (storeName === 'auditLogs') keyPath = 'AuditId';
          else if (storeName === 'userSessions') keyPath = 'SessionId';
          else if (storeName === 'settings') keyPath = 'SettingsId';

          db.createObjectStore(storeName, { keyPath: keyPath });
          console.log(`Created IndexedDB object store: ${storeName} with keyPath: ${keyPath}`);
        }
      });
    };
  });
}

// Save or overwrite a record locally
export async function saveRecord(storeName, record) {
  const db = await initOfflineDB();
  if (!db) return null;

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([storeName], 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.put(record);

    request.onsuccess = () => resolve(true);
    request.onerror = (e) => reject(e.target.error);
  });
}

// Retrieve all records of a specific store
export async function getAllRecords(storeName) {
  const db = await initOfflineDB();
  if (!db) return [];

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([storeName], 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result || []);
    request.onerror = (e) => reject(e.target.error);
  });
}

// Delete a record locally
export async function deleteRecord(storeName, key) {
  const db = await initOfflineDB();
  if (!db) return false;

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([storeName], 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.delete(key);

    request.onsuccess = () => resolve(true);
    request.onerror = (e) => reject(e.target.error);
  });
}
