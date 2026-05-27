import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import jwtDecode from 'jwt-decode'
import api from '../lib/api'

const AuthContext = createContext({
  user: null,
  login: async () => {},
  register: async () => {},
  logout: () => {},
  isAuthenticated: false,
})

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('runtime_optimizer_token'))
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (token) {
      localStorage.setItem('runtime_optimizer_token', token)
      try {
        const decoded = jwtDecode(token)
        setUser({ id: decoded.id, username: decoded.username, email: decoded.email })
      } catch (error) {
        setUser(null)
      }
    } else {
      localStorage.removeItem('runtime_optimizer_token')
      setUser(null)
    }
  }, [token])

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    setToken(response.data.token)
    return response.data
  }

  const register = async (registration) => {
    const response = await api.post('/auth/register', registration)
    setToken(response.data.token)
    return response.data
  }

  const logout = () => {
    setToken(null)
  }

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      register,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
