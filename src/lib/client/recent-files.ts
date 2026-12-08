const DB_NAME = "ferramentas-recent";
const STORE = "files";
const DB_VERSION = 1;
const LIMIT = 12;

export type RecentFile = {
  id: string;
  name: string;
  mime: string;
  size: number;
  thumbnail?: string;
  href: string;
  addedAt: number;
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
  });
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function listRecentFiles(): Promise<RecentFile[]> {
  if (typeof indexedDB === "undefined") return [];
  const db = await openDb();
  const tx = db.transaction(STORE, "readonly");
  const rows = await requestToPromise(tx.objectStore(STORE).getAll());
  db.close();
  return (rows as RecentFile[]).sort((a, b) => b.addedAt - a.addedAt).slice(0, LIMIT);
}

export async function recordRecentFile(entry: Omit<RecentFile, "id" | "addedAt"> & { id?: string }): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  const record: RecentFile = {
    id: entry.id ?? `${entry.name}:${entry.size}:${entry.mime}`,
    name: entry.name,
    mime: entry.mime,
    size: entry.size,
    thumbnail: entry.thumbnail,
    href: entry.href,
    addedAt: Date.now(),
  };
  const db = await openDb();
  const tx = db.transaction(STORE, "readwrite");
  const store = tx.objectStore(STORE);
  await requestToPromise(store.put(record));
  const all = (await requestToPromise(store.getAll())) as RecentFile[];
  const extras = all.sort((a, b) => b.addedAt - a.addedAt).slice(LIMIT);
  await Promise.all(extras.map((item) => requestToPromise(store.delete(item.id))));
  db.close();
}

export async function clearRecentFiles(): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  const db = await openDb();
  const tx = db.transaction(STORE, "readwrite");
  await requestToPromise(tx.objectStore(STORE).clear());
  db.close();
}

export async function thumbnailFromImage(file: File): Promise<string | undefined> {
  if (!file.type.startsWith("image/")) return undefined;
  try {
    const bitmap = await createImageBitmap(file);
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    ctx.drawImage(bitmap, 0, 0, size, size);
    bitmap.close();
    return canvas.toDataURL("image/jpeg", 0.7);
  } catch {
    return undefined;
  }
}
