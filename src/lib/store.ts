import { encrypt, decrypt, hashKey } from './crypto';

export interface VaultEntry {
  id: string;
  title: string;
  username: string;
  password: string;
  website: string;
  notes: string;
  updatedAt: number;
}

const MASTER_KEY_HASH = 'sp_master_hash';
const VAULT_DATA = 'sp_vault_data';

export const setupMasterPassword = (password: string) => {
  const hash = hashKey(password);
  localStorage.setItem(MASTER_KEY_HASH, hash);
};

export const verifyMasterPassword = (password: string): boolean => {
  const storedHash = localStorage.getItem(MASTER_KEY_HASH);
  if (!storedHash) return false;
  return hashKey(password) === storedHash;
};

export const isVaultSetup = (): boolean => {
  return !!localStorage.getItem(MASTER_KEY_HASH);
};

export const getVaultEntries = (masterPassword: string): VaultEntry[] => {
  const encryptedData = localStorage.getItem(VAULT_DATA);
  if (!encryptedData) return [];

  const decrypted = decrypt(encryptedData, masterPassword);
  if (!decrypted) return [];

  try {
    return JSON.parse(decrypted);
  } catch {
    return [];
  }
};

export const saveVaultEntries = (entries: VaultEntry[], masterPassword: string) => {
  const json = JSON.stringify(entries);
  const encrypted = encrypt(json, masterPassword);
  localStorage.setItem(VAULT_DATA, encrypted);
};
