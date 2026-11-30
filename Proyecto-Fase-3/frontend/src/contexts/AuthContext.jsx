import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useApi } from '../hooks/useApi'

export const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [sessionId, setSessionId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [initialCheckDone, setInitialCheckDone] = useState(false)
  const api = useApi()

  // Función para obtener cookies
  const getCookie = useCallback((name) => {
    if (typeof document === 'undefined') return null
    const value = `; ${document.cookie}`
    const parts = value.split(`; ${name}=`)
    if (parts.length === 2) return parts.pop().split(';').shift()
    return null
  }, [])

  // Obtener sessionId desde cookies
  const getSessionIdFromCookie = useCallback(() => {
    return getCookie('sessionId')
  }, [getCookie])

  // Guardar sessionId en sessionStorage para acceso global
  const saveSessionIdGlobally = useCallback((id) => {
    if (typeof window !== 'undefined') {
      window.__SESSION_ID = id
      sessionStorage.setItem('sessionId', id)
    }
  }, [])

  // Limpiar sessionId global
  const clearSessionIdGlobally = useCallback(() => {
    if (typeof window !== 'undefined') {
      delete window.__SESSION_ID
      sessionStorage.removeItem('sessionId')
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      console.log('🔵 [AuthContext] Verificando autenticación...')
      const response = await api.get('/auth/profile',{
        params: {
            sessionId: sessionId
            }
      })
      
      if (response.user) {
        console.log('🟢 [AuthContext] Usuario autenticado:', response.user)
        setUser(response.user)
        
        // Intentar obtener sessionId desde cookie
        const cookieSessionId = getSessionIdFromCookie()
        if (cookieSessionId) {
          setSessionId(cookieSessionId)
          saveSessionIdGlobally(cookieSessionId)
          console.log('🟢 [AuthContext] SessionId obtenido de cookie:', cookieSessionId)
        }
      } else {
        console.log('🟡 [AuthContext] No hay usuario autenticado')
        setUser(null)
        setSessionId(null)
        clearSessionIdGlobally()
      }
    } catch (error) {
      console.log('🟡 [AuthContext] Error en checkAuth:', error.message)
      setUser(null)
      setSessionId(null)
      clearSessionIdGlobally()
    } finally {
      setLoading(false)
      setInitialCheckDone(true)
    }
  }

  const login = async (email, password) => {
    try {
      console.log('🔵 [AuthContext] Iniciando login para:', email)
      const response = await api.post('/auth/login', { email, password })
      
      console.log('🟢 [AuthContext] Login response:', response)
      
      if (response.success) {
        console.log('🟢 [AuthContext] Login exitoso')
        
        // Guardar usuario y sessionId de la respuesta
        setUser(response.user)
        
        if (response.sessionId) {
          setSessionId(response.sessionId)
          saveSessionIdGlobally(response.sessionId)
          console.log('🟢 [AuthContext] SessionId guardado de respuesta:', response.sessionId)
        } else {
          // Si no viene en respuesta, obtener de cookie
          const cookieSessionId = getSessionIdFromCookie()
          if (cookieSessionId) {
            setSessionId(cookieSessionId)
            saveSessionIdGlobally(cookieSessionId)
            console.log('🟢 [AuthContext] SessionId obtenido de cookie:', cookieSessionId)
          }
        }
        
        return { success: true }
      } else {
        console.log('🔴 [AuthContext] Login falló en response:', response)
        return { 
          success: false, 
          message: response.error || 'Error en credenciales' 
        }
      }
    } catch (error) {
      console.error('🔴 [AuthContext] Error en login:', error)
      
      let errorMessage = 'Error al iniciar sesión'
      
      if (error.message.includes('401')) {
        errorMessage = 'Email o contraseña incorrectos'
      } else if (error.message.includes('Network Error')) {
        errorMessage = 'No se pudo conectar con el servidor'
      } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Error de conexión. Verifica que el backend esté corriendo.'
      } else {
        errorMessage = error.message
      }
      
      return { 
        success: false, 
        message: errorMessage 
      }
    }
  }

  const logout = async () => {
    try {
      // Enviar sessionId al backend para logout específico
      if (sessionId) {
        await api.post('/auth/logout', { sessionId })
      } else {
        await api.post('/auth/logout')
      }
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    } finally {
      setUser(null)
      setSessionId(null)
      clearSessionIdGlobally()
      
      // Limpiar cookies manualmente
      document.cookie = 'sessionId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
    }
  }

  // Función para obtener sessionId actual (útil para componentes)
  const getCurrentSessionId = () => {
    return sessionId
  }

  // Función para hacer requests con sessionId en headers
  const apiWithSession = async (url, options = {}) => {
    const currentSessionId = getCurrentSessionId()
    const headers = {
      ...options.headers,
    }
    
    if (currentSessionId) {
      headers['X-Session-Id'] = currentSessionId
    }
    
    return api.request(url, {
      ...options,
      headers
    })
  }

  const value = {
    api,
    user,
    sessionId,
    loading,
    initialCheckDone,
    login,
    logout,
    checkAuth,
    getCurrentSessionId,
    apiWithSession,
    AuthContext
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}