import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Button,
} from 'react-native'
import { db, auth } from './firebaseConfig'
import { collection, getDocs } from 'firebase/firestore'
import { clearAuth, getAuth } from './storage'
import { signOut } from 'firebase/auth'

export default function MahasiswaScreen({ onLogout }) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const loadUser = async () => {
      const u = await getAuth()
      setUser(u)
    }
    loadUser()
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const snap = await getDocs(collection(db, 'mahasiswa'))
        const list = []
        snap.forEach(doc => {
          const d = doc.data()
          list.push({
            id: doc.id,
            nama: d.nama,
            nim: d.nim,
            prodi: d.prodi,
            angkatan: d.angkatan,
            email: d.email,
          })
        })
        setData(list)
      } catch (e) {
        console.log('ERR FETCH:', e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleLogout = async () => {
    try { await signOut(auth) } catch (e) {}
    await clearAuth()
    onLogout()
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Data Mahasiswa</Text>
      <Text style={{ marginBottom: 16 }}>
        Login sebagai: {user?.email}
      </Text>

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.nama}</Text>
            <Text>NIM: {item.nim}</Text>
            <Text>Prodi: {item.prodi}</Text>
            <Text>Angkatan: {item.angkatan}</Text>
            <Text>Email: {item.email}</Text>
          </View>
        )}
      />

      <Button title="Logout" onPress={handleLogout} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 12,
  },
  nama: { fontSize: 18, fontWeight: 'bold' }
})
