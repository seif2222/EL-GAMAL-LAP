export interface KeyPair {
  p: string; // BigInt as string for serialization
  g: string;
  x: string; // Private
  y: string; // Public
  bitLength: number;
}

export interface EncryptedMessage {
  c1: string;
  c2: string;
  originalK: string;
}

export interface DecryptionResult {
  s: string;
  s_inv: string;
  m: string;
  text?: string;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  type: 'info' | 'success' | 'error' | 'warning';
  message: string;
  details?: string;
}

export interface BenchmarkResult {
  iteration: number;
  keyGenTime: number;
  encryptTime: number;
  decryptTime: number;
}

export enum AppView {
  OVERVIEW = 'OVERVIEW',
  TUTORIAL = 'TUTORIAL',
  KEYGEN = 'KEYGEN',
  ENCRYPT_DECRYPT = 'ENCRYPT_DECRYPT',
  VISUALIZATION = 'VISUALIZATION',
  BATCH_TEST = 'BATCH_TEST',
  COMPARISON = 'COMPARISON',
  REPORT = 'REPORT',
}
