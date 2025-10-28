import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  USERS: 'USERS',
  SESSION: 'SESSION',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED',
};

export async function saveJSON(key: string, value: any) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function getJSON(key: string, fallback: any = null) {
  const v = await AsyncStorage.getItem(key);
  if (!v) return fallback;
  try {
    return JSON.parse(v);
  } catch (e) {
    return fallback;
  }
}
