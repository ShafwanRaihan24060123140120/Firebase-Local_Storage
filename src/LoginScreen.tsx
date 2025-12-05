import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from 'react-native'
import { auth } from './firebaseConfig'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth'
import { saveAuth } from './storage'

interface Props {
  onLoggedIn: (user: any) => void
}

export default function LoginScreen({ onLoggedIn }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan password wajib diisi')
      return
    }

    setLoading(true)
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await saveAuth(cred.user)
      onLoggedIn(cred.user)
    } catch (err: any) {
      console.log(err)
      Alert.alert('Registrasi gagal', err.message ?? 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan password wajib diisi')
      return
    }

    setLoading(true)
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password)
      await saveAuth(cred.user)
      onLoggedIn(cred.user)
    } catch (err: any) {
      console.log(err)
      Alert.alert('Login gagal', err.message ?? 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Mahasiswa</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button
        title={loading ? 'Loading...' : 'Login'}
        onPress={handleLogin}
      />

      <View style={{ height: 12 }} />

      <Button
        title={loading ? 'Loading...' : 'Register'}
        onPress={handleRegister}
        color="gray"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 16, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
})
