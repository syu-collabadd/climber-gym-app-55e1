import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, storage } from './storage'

interface AuthContextType {
  user: User | null
  signIn: (name: string, email: string, role: 'climber' | 'owner') => void
  signOut: () => void
  updateProfile: (updates: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const currentUser = storage.getCurrentUser()
    setUser(currentUser)
  }, [])

  const signIn = (name: string, email: string, role: 'climber' | 'owner') => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role,
      createdAt: new Date().toISOString(),
    }
    storage.setCurrentUser(newUser)
    storage.addUser(newUser)
    setUser(newUser)
  }

  const signOut = () => {
    storage.setCurrentUser(null)
    setUser(null)
  }

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return
    const updatedUser = { ...user, ...updates }
    storage.setCurrentUser(updatedUser)
    storage.updateUser(user.id, updates)
    setUser(updatedUser)
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
