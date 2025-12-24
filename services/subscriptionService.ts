
const STORAGE_KEY_USAGE = 'mcq_app_usage';
const STORAGE_KEY_PREMIUM = 'mcq_app_premium';
export const FREE_LIMIT = 25;
const SALT = "DR_DAOOD_MCQS_SECURE_SALT_786";

export const getUsage = (): number => {
  const stored = localStorage.getItem(STORAGE_KEY_USAGE);
  return stored ? parseInt(stored, 10) : 0;
};

export const incrementUsage = (count: number) => {
  const current = getUsage();
  localStorage.setItem(STORAGE_KEY_USAGE, (current + count).toString());
};

export const isPremium = (): boolean => {
  const data = localStorage.getItem(STORAGE_KEY_PREMIUM);
  if (!data) return false;
  try {
    const { expiry } = JSON.parse(data);
    return new Date().getTime() < expiry;
  } catch (e) {
    return false;
  }
};

export const activatePremium = (code: string): boolean => {
  if (validateCode(code)) {
    const sixMonths = 180 * 24 * 60 * 60 * 1000; // 6 months in milliseconds
    const expiry = new Date().getTime() + sixMonths;
    localStorage.setItem(STORAGE_KEY_PREMIUM, JSON.stringify({ active: true, expiry }));
    return true;
  }
  return false;
};

// Algorithm to validate codes client-side
// Format: MED-[RANDOM_HEX]-[CHECKSUM]
export const validateCode = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    const parts = cleanCode.split('-');
    if (parts.length !== 3) return false;
    if (parts[0] !== 'MED') return false;

    const payload = parts[1];
    const signature = parts[2];

    const computedSignature = simpleHash(payload + SALT);
    return computedSignature === signature;
}

const simpleHash = (str: string): string => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    // Convert to hex and take first 4 chars
    return Math.abs(hash).toString(16).substring(0, 4).toUpperCase().padStart(4, '0');
}

// Expose generator to window for the admin/author to use in console
// Usage: Open console, type generateSubscriberCode()
if (typeof window !== 'undefined') {
    // @ts-ignore
    window.generateSubscriberCode = () => {
        const payload = Math.random().toString(36).substring(2, 6).toUpperCase();
        const signature = simpleHash(payload + SALT);
        const code = `MED-${payload}-${signature}`;
        console.log(`%c Generated Subscriber Code: ${code}`, 'color: #059669; font-size: 16px; font-weight: bold; background: #ecfdf5; padding: 10px; border-radius: 5px;');
        return code;
    }
}
