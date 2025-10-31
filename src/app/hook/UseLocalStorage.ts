export enum StorageKey {
  USER_TOKEN = "USER_TOKEN",
  USER_INFOR = "USER_INFOR",
}

export default function UseLocalStorage(): [
  (key: StorageKey) => string | null,
  (key: StorageKey, value: string) => void
] {
  const get = (key: StorageKey): string | null => {
    return localStorage.getItem(key);
  };
  const save = (key: StorageKey, value: string): void => {
    localStorage.setItem(key, value);
  };

  return [get, save];
}
