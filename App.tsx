import React, { useEffect, useState } from 'react'
import { View, ActivityIndicator } from 'react-native'
import LoginScreen from './src/LoginScreen'
import MahasiswaScreen from './src/MahasiswaScreen'
import { getAuth } from './src/storage'

export default function App() {
  const [initializing, setInitializing] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const loadAuth = async () => {
      const stored = await getAuth()
      if (stored) {
        setUser(stored)
      }
      setInitializing(false)
    }

    loadAuth()
  }, [])

  if (initializing) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (!user) {
    return <LoginScreen onLoggedIn={setUser} />
  }

  return <MahasiswaScreen onLogout={() => setUser(null)} />
}
