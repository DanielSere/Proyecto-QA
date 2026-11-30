import { useContext, useEffect } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { 
  getGlobalSessionId, 
  setGlobalSessionId, 
  buildUrlWithSession,
  withSessionHeaders 
} from '../utils/globalSession'

/**
 * Hook para acceder al sessionId desde cualquier componente
 * Se sincroniza automáticamente con el AuthContext
 */
export const useGlobalSession = () => {
  const authContext = useContext(AuthContext)
  
  // Sincronizar sessionId del AuthContext con el almacenamiento global
  useEffect(() => {
    if (authContext?.sessionId) {
      setGlobalSessionId(authContext.sessionId)
    }
  }, [authContext?.sessionId])
  
  // Obtener sessionId actual
  const getSessionId = () => {
    return authContext?.sessionId || getGlobalSessionId()
  }
  
  // Construir URL con sessionId
  const getUrlWithSession = (url) => {
    return buildUrlWithSession(url)
  }
  
  // Añadir headers con sessionId
  const getHeadersWithSession = (headers = {}) => {
    const sessionId = getSessionId()
    if (!sessionId) return headers
    
    return {
      ...headers,
      'X-Session-Id': sessionId
    }
  }
  
  return {
    // Datos
    sessionId: getSessionId(),
    user: authContext?.user,
    
    // Funciones
    getSessionId,
    getUrlWithSession,
    getHeadersWithSession,
    
    // Estado
    isAuthenticated: !!authContext?.user,
    isLoading: authContext?.loading,
    initialCheckDone: authContext?.initialCheckDone,
    
    // Acciones
    login: authContext?.login,
    logout: authContext?.logout,
    checkAuth: authContext?.checkAuth
  }
}