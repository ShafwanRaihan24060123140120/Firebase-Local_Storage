// src/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage'

const AUTH_KEY = 'auth'

export const saveAuth = async (user: any) => {
  const data = {
    uid: user.uid,
    email: user.email,
  }
  await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(data))
}

export const getAuth = async () => {
  const json = await AsyncStorage.getItem(AUTH_KEY)
  if (!json) return null
  try {
    return JSON.parse(json)
  } catch {
    return null
  }
}

export const clearAuth = async () => {
  await AsyncStorage.removeItem(AUTH_KEY)
}
