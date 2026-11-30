// Utilidad global para acceder al sessionId desde CUALQUIER LUGAR del código

/**
 * Obtiene el sessionId desde múltiples fuentes en orden de prioridad:
 * 1. Variable global window.__SESSION_ID
 * 2. sessionStorage
 * 3. Cookies
 */
export const getGlobalSessionId = () => {
  if (typeof window === 'undefined') return null
  
  // 1. Desde variable global (establecida por AuthContext)
  if (window.__SESSION_ID) {
    return window.__SESSION_ID
  }
  
  // 2. Desde sessionStorage
  const sessionStorageId = sessionStorage.getItem('sessionId')
  if (sessionStorageId) {
    window.__SESSION_ID = sessionStorageId // Cachear en variable global
    return sessionStorageId
  }
  
  // 3. Desde cookies
  const cookieId = getCookie('sessionId')
  if (cookieId) {
    window.__SESSION_ID = cookieId // Cachear en variable global
    sessionStorage.setItem('sessionId', cookieId) // Guardar en sessionStorage
    return cookieId
  }
  
  return null
}

/**
 * Establece el sessionId globalmente en múltiples lugares
 */
export const setGlobalSessionId = (sessionId) => {
  if (typeof window === 'undefined') return
  
  // 1. Variable global
  window.__SESSION_ID = sessionId
  
  // 2. sessionStorage
  if (sessionId) {
    sessionStorage.setItem('sessionId', sessionId)
  } else {
    sessionStorage.removeItem('sessionId')
  }
  
  // 3. Cookies ya están manejadas por el backend
}

/**
 * Limpia el sessionId de todos los lugares
 */
export const clearGlobalSessionId = () => {
  if (typeof window === 'undefined') return
  
  delete window.__SESSION_ID
  sessionStorage.removeItem('sessionId')
  
  // Limpiar cookie
  document.cookie = 'sessionId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
}

/**
 * Función helper para obtener cookies
 */
const getCookie = (name) => {
  if (typeof document === 'undefined') return null
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop().split(';').shift()
  return null
}

/**
 * Construye una URL con sessionId como query parameter
 */
export const buildUrlWithSession = (url) => {
  const sessionId = getGlobalSessionId()
  if (!sessionId) return url
  
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}sessionId=${encodeURIComponent(sessionId)}`
}

/**
 * Añade sessionId a los headers de una configuración fetch
 */
export const withSessionHeaders = (options = {}) => {
  const sessionId = getGlobalSessionId()
  const headers = {
    ...options.headers,
  }
  
  if (sessionId) {
    headers['X-Session-Id'] = sessionId
  }
  
  return {
    ...options,
    headers
  }
}

/**
 * Hace una petición fetch con sessionId automáticamente
 */
export const fetchWithSession = async (url, options = {}) => {
  const config = withSessionHeaders(options)
  return fetch(url, config)
}