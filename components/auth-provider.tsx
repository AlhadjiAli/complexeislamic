"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  role: "admin" | "parent" | "student" | "teacher"
  level?: string
  avatar?: string
  phone?: string
  address?: string
  enrollmentDate?: string
  parentName?: string
  studentClass?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<boolean>
  isLoading: boolean
  error: string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users database
const mockUsers: Record<string, User & { password: string }> = {
  "admin@school.cm": {
    id: "1",
    name: "Dr. Ahmed Al-Mansouri",
    email: "admin@school.cm",
    password: "admin123",
    role: "admin",
    phone: "+237 123 456 789",
    address: "Kousseri, Cameroun",
  },
  "parent@school.cm": {
    id: "2",
    name: "Mme Fatima Bint Omar",
    email: "parent@school.cm",
    password: "parent123",
    role: "parent",
    phone: "+237 987 654 321",
    address: "Quartier Central, Kousseri",
  },
  "eleve@school.cm": {
    id: "3",
    name: "Ahmed Hassan",
    email: "eleve@school.cm",
    password: "eleve123",
    role: "student",
    level: "CM2",
    studentClass: "CM2-A",
    parentName: "M. Hassan Ibrahim",
    enrollmentDate: "2020-09-01",
  },
  "teacher@school.cm": {
    id: "4",
    name: "M. Ibrahim Hassan",
    email: "teacher@school.cm",
    password: "teacher123",
    role: "teacher",
    phone: "+237 555 123 456",
    address: "Kousseri, Cameroun",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Check for stored auth token
    const token = localStorage.getItem("auth-token")
    if (token) {
      try {
        const userData = localStorage.getItem("user-data")
        if (userData) {
          const parsedUser = JSON.parse(userData)
          setUser(parsedUser)
        }
      } catch (err) {
        console.error("Error parsing user data:", err)
        localStorage.removeItem("auth-token")
        localStorage.removeItem("user-data")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    setError(null)

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockUser = mockUsers[email]
      if (mockUser && mockUser.password === password) {
        const { password: _, ...userWithoutPassword } = mockUser
        setUser(userWithoutPassword)

        // Generate mock token
        const token = btoa(`${email}:${Date.now()}`)
        localStorage.setItem("auth-token", token)
        localStorage.setItem("user-data", JSON.stringify(userWithoutPassword))

        return true
      } else {
        setError("Email ou mot de passe incorrect")
        return false
      }
    } catch (err) {
      setError("Erreur de connexion. Veuillez réessayer.")
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setError(null)
    localStorage.removeItem("auth-token")
    localStorage.removeItem("user-data")
  }

  const updateProfile = async (data: Partial<User>): Promise<boolean> => {
    if (!user) return false

    try {
      setIsLoading(true)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const updatedUser = { ...user, ...data }
      setUser(updatedUser)
      localStorage.setItem("user-data", JSON.stringify(updatedUser))

      return true
    } catch (err) {
      setError("Erreur lors de la mise à jour du profil")
      return false
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
