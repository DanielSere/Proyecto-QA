import { useState } from 'react'
import { getGlobalSessionId, buildUrlWithSession } from '../utils/globalSession'

export const useApi = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const request = async (url, options = {}) => {
    setLoading(true)
    setError(null)
    
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      
      // Obtener sessionId global
      const sessionId = getGlobalSessionId()
      
      const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
      }
      
      // Agregar sessionId como header si está disponible
      if (sessionId) {
        headers['X-Session-Id'] = sessionId
      }

      const config = {
        credentials: 'include',
        headers,
        ...options,
      }

      if (options.body instanceof FormData) {
        delete config.headers['Content-Type']
      }

      const response = await fetch(`${baseUrl}${url}`, config)
      
      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Error ${response.status}: ${errorText}`)
      }
      
      const contentType = response.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        return await response.json()
      } else {
        return await response.blob()
      }
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const get = (url) => request(url, { method: 'GET' })
  
  const post = (url, body, options = {}) => request(url, {
    method: 'POST',
    body: body instanceof FormData ? body : JSON.stringify(body),
    ...options
  })

  const put = (url, body) => request(url, {
    method: 'PUT',
    body: JSON.stringify(body)
  })

  const deleteMethod = (url) => request(url, {
    method: 'DELETE'
  })

  // Método especial que agrega sessionId como query parameter
  const getWithSessionQuery = (url) => {
    const fullUrl = buildUrlWithSession(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}${url}`)
    return fetch(fullUrl, {
      credentials: 'include'
    }).then(r => r.json())
  }

  // Método para hacer POST con sessionId en el body
  const postWithSessionInBody = (url, body = {}) => {
    const sessionId = getGlobalSessionId()
    const bodyWithSession = sessionId ? { ...body, sessionId } : body
    return post(url, bodyWithSession)
  }

  return {
    get,
    post,
    put,
    delete: deleteMethod,
    getWithSessionQuery,
    postWithSessionInBody,
    loading,
    error,
    setError
  }
}