import { KeyPair, EncryptedMessage, DecryptionResult } from '../types';

// Helper to handle BigInt JSON serialization
export const bigIntToHex = (n: bigint): string => n.toString(16);
export const hexToBigInt = (h: string): bigint => BigInt(`0x${h}`);

// Convert text to BigInt (ASCII/UTF-8 bytes logic)
export const textToBigInt = (text: string): bigint => {
  let result = 0n;
  for (let i = 0; i < text.length; i++) {
    result = (result << 8n) + BigInt(text.charCodeAt(i));
  }
  return result;
};

// Convert BigInt back to text
export const bigIntToText = (n: bigint): string => {
  let result = '';
  while (n > 0n) {
    result = String.fromCharCode(Number(n & 0xffn)) + result;
    n = n >> 8n;
  }
  return result;
};

// Modular Exponentiation: (base^exp) % mod
export const modPow = (base: bigint, exp: bigint, mod: bigint): bigint => {
  let result = 1n;
  base = base % mod;
  while (exp > 0n) {
    if (exp % 2n === 1n) result = (result * base) % mod;
    exp = exp / 2n;
    base = (base * base) % mod;
  }
  return result;
};

// Modular Inverse using Extended Euclidean Algorithm
export const modInverse = (a: bigint, m: bigint): bigint => {
  let m0 = m;
  let y = 0n;
  let x = 1n;

  if (m === 1n) return 0n;

  while (a > 1n) {
    let q = a / m;
    let t = m;
    m = a % m;
    a = t;
    t = y;
    y = x - q * y;
    x = t;
  }

  if (x < 0n) x += m0;
  return x;
};

// Simple pseudo-random BigInt generator for demo (Not cryptographically secure for production)
const randomBigInt = (min: bigint, max: bigint): bigint => {
  const range = max - min;
  // This is a simplified random generation for the React demo.
  // In a real app, use crypto.getRandomValues and buffer conversion
  const rand = BigInt(Math.floor(Math.random() * Number(range))); 
  return min + rand;
};

// Check primality (Simplified Miller-Rabin or trial division for demo small numbers)
const isPrime = (n: bigint): boolean => {
  if (n <= 1n) return false;
  if (n <= 3n) return true;
  if (n % 2n === 0n || n % 3n === 0n) return false;
  let i = 5n;
  while (i * i <= n) {
    if (n % i === 0n || n % (i + 2n) === 0n) return false;
    i += 6n;
  }
  return true;
};

export const generateKeys = async (bitLength: number = 16): Promise<KeyPair> => {
  // Simulating work for larger bits
  return new Promise((resolve) => {
    setTimeout(() => {
      let p: bigint, g: bigint, x: bigint, y: bigint;

      // For demo purposes, we use hardcoded safe primes for small bits to ensure stability
      if (bitLength <= 16) {
        p = 65003n; // ~16 bit prime
        g = 2n;
      } else if (bitLength <= 64) {
        p = 162259276829213363391578010288127n; // A safe prime
        g = 5n;
      } else if (bitLength <= 256) {
         // Placeholder 256-bit safe prime from RFC 5114 group or similar (truncated for demo)
         // In a real app, we'd use a known group or BigInt crypto lib to generate
         p = BigInt("0x87A8E61DB4B6663CFFBBD19C651959998EFEEA2402804051EDABC5De6F4B82D7"); 
         g = 2n;
      } else {
        // Fallback for demo
        p = 65003n;
        g = 2n;
      }
      
      // X must be 1 < x < p-1
      x = randomBigInt(2n, p - 2n);
      
      // Y = g^x mod p
      y = modPow(g, x, p);

      resolve({
        p: p.toString(),
        g: g.toString(),
        x: x.toString(),
        y: y.toString(),
        bitLength
      });
    }, 500); // Artificial delay for UX
  });
};

export const encryptMessage = (m: string, keys: KeyPair, k_val?: string): EncryptedMessage => {
  const p = BigInt(keys.p);
  const g = BigInt(keys.g);
  const y = BigInt(keys.y);
  
  // Map message to BigInt
  let mInt: bigint;
  if (/^\d+$/.test(m)) {
    // If input is purely digits, treat as integer
    mInt = BigInt(m);
  } else {
    // Treat as text string
    mInt = textToBigInt(m);
  }

  // Check size constraints
  if (mInt >= p) {
    // For this lab, we just throw, but in production we'd chunk.
    throw new Error(`Message value (${mInt}) is too large for current Prime modulus P (${p}). Use a larger key size or shorter message.`);
  }

  // Choose random k where 1 < k < p-1
  let k = k_val ? BigInt(k_val) : randomBigInt(2n, p - 2n);

  // C1 = g^k mod p
  const c1 = modPow(g, k, p);

  // s = y^k mod p
  const s = modPow(y, k, p);

  // C2 = m * s mod p
  const c2 = (mInt * s) % p;

  return {
    c1: c1.toString(),
    c2: c2.toString(),
    originalK: k.toString()
  };
};

export const decryptMessage = (enc: EncryptedMessage, keys: KeyPair): DecryptionResult => {
  const p = BigInt(keys.p);
  const x = BigInt(keys.x);
  const c1 = BigInt(enc.c1);
  const c2 = BigInt(enc.c2);

  // s = c1^x mod p
  const s = modPow(c1, x, p);

  // s_inv = s^(-1) mod p
  const s_inv = modInverse(s, p);

  // m = c2 * s_inv mod p
  const m = (c2 * s_inv) % p;
  
  // Try to convert to text
  let recoveredText = m.toString();
  try {
     const txt = bigIntToText(m);
     // If it looks like readable text (simple heuristic), return it
     if (txt.length > 0) {
         recoveredText = txt;
     }
  } catch(e) {}

  return {
    s: s.toString(),
    s_inv: s_inv.toString(),
    m: m.toString(),
    text: recoveredText
  };
};
