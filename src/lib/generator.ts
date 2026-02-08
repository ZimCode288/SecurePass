export interface GeneratorOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export const generatePassword = (options: GeneratorOptions): string => {
  const charset = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
  };

  let chars = '';
  if (options.uppercase) chars += charset.uppercase;
  if (options.lowercase) chars += charset.lowercase;
  if (options.numbers) chars += charset.numbers;
  if (options.symbols) chars += charset.symbols;

  if (chars === '') return '';

  let password = '';
  const array = new Uint32Array(options.length);
  window.crypto.getRandomValues(array);

  for (let i = 0; i < options.length; i++) {
    password += chars.charAt(array[i] % chars.length);
  }

  return password;
};

export const calculateStrength = (password: string): number => {
  let score = 0;
  if (!password) return 0;

  // Length
  if (password.length > 8) score += 1;
  if (password.length > 12) score += 1;
  
  // Variety
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  // Max score is 6, normalize to 1-4
  if (score <= 2) return 1; // Weak
  if (score <= 4) return 2; // Fair
  if (score <= 5) return 3; // Good
  return 4; // Strong
};
