
import { UserData } from '../types';

const STORAGE_KEY_USER = 'mcq_app_user_info';

export const saveUserInfo = (data: UserData): void => {
  localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(data));
};

export const getUserInfo = (): UserData | null => {
  const stored = localStorage.getItem(STORAGE_KEY_USER);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch (e) {
    return null;
  }
};
