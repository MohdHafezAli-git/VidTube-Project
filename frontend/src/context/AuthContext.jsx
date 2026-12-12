import React, { createContext, useContext, useEffect, useState } from 'react'
import { getCurrentUser } from '../services/authService'

export const AuthContext = createContext({
  user: null,
  isAuthenticated : false,
  login: (user) => {},
  logout: () => {},
  register: (user)=> {},
  updateUser: (user)=> {}
})

export const useAuth = () => {
  return useContext(AuthContext)
}

export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const fetchCurrentUser = async() => {
      try {
        const currentUser = await getCurrentUser()

        if (isMounted && currentUser){
          setUser(currentUser)
          setIsAuthenticated(true)
        }
        else if (isMounted){
          setUser(null)
          setIsAuthenticated(false)
        }
      } catch (error) {
        if (isMounted){
          setUser(null)
          setIsAuthenticated(false)
        }
      }
      finally{
        if (isMounted){
          setLoading(false)
        }
      }
    }
    fetchCurrentUser()

    return () => {
      isMounted = false
    } 
  },[])

  const register = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
  }

  const login = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  const updateUser = (userData) => {
    setUser(userData)
  }

  return (
    <AuthContext.Provider value={{user, register, login, logout, isAuthenticated, loading, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
} 
