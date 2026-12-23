export type MomentAsset = {
  id: string;
  checkpoint_id: string;
  session_id: string;
  status: "PROPOSED";
  prompt: string;
  preset: string;
  media_type: string;
  image_base64: string;
  created_at: string;
};

const DB_NAME = "exo-knight-moments";
const STORE = "assets";

function openGallery(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id" });
        store.createIndex("checkpoint_id", "checkpoint_id");
        store.createIndex("created_at", "created_at");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveMomentAsset(asset: MomentAsset): Promise<void> {
  const db = await openGallery();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(asset);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error("Gallery transaction aborted"));
  });
  db.close();
}

export async function listMomentAssets(): Promise<MomentAsset[]> {
  const db = await openGallery();
  const assets = await new Promise<MomentAsset[]>((resolve, reject) => {
    const req = db.transaction(STORE, "readonly").objectStore(STORE).index("created_at").getAll();
    req.onsuccess = () => resolve((req.result as MomentAsset[]).sort((a, b) => b.created_at.localeCompare(a.created_at)));
    req.onerror = () => reject(req.error);
  });
  db.close();
  return assets;
}
