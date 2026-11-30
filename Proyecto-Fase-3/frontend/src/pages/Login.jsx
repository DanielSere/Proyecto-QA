// import React, { useState, useEffect, useRef } from 'react'
// import { useNavigate, useLocation } from 'react-router-dom'
// import { useAuth } from '../contexts/AuthContext'
// import "../style/Login.css"


// const Login = () => {
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)
  
//   // Usar useRef en lugar de useState para isMounted
//   const isComponentMounted = useRef(true)
//   const { login } = useAuth()
//   const navigate = useNavigate()
//   const location = useLocation()

//   // Configurar el ref cuando el componente se monta/desmonta
//   useEffect(() => {
//     isComponentMounted.current = true
    
//     return () => {
//       isComponentMounted.current = false
//     }
//   }, [])

//   const handleSubmit = async (e) => {
//     e.preventDefault()
    
//     console.log('🔵 [Login] handleSubmit llamado')
//     console.log('🔵 [Login] Email:', email)
//     console.log('🔵 [Login] Password:', password ? '***' : 'vacío')
    
//     // Validación básica
//     if (!email || !password) {
//       setError('Email y contraseña son requeridos')
//       return
//     }
    
//     setError('')
//     setLoading(true)

//     try {
//       console.log('🟡 [Login] Llamando a login()...')
//       const result = await login(email, password)
//       console.log('🟢 [Login] Resultado de login:', result)
      
//       if (result.success) {
//         console.log('🟢 [Login] Login exitoso, navegando...')
//         // Navegar al dashboard
//         const from = location.state?.from?.pathname || '/'
        
//         // Usar setTimeout para asegurar que el componente siga montado
//         setTimeout(() => {
//           if (isComponentMounted.current) {
//             navigate(from, { replace: true })
//           }
//         }, 100)
//       } else {
//         console.log('🔴 [Login] Error de login:', result.message)
//         if (isComponentMounted.current) {
//           setError(result.message || 'Error al iniciar sesión')
//         }
//       }
//     } catch (err) {
//       console.error('🔴 [Login] Error catch:', err)
//       console.error('🔴 [Login] Error stack:', err.stack)
//       if (isComponentMounted.current) {
//         setError(`Error inesperado: ${err.message}. Intente nuevamente.`)
//       }
//     } finally {
//       console.log('🟡 [Login] Finalizando submit')
//       if (isComponentMounted.current) {
//         setLoading(false)
//       }
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
//         <div>
//           <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
//             Sistema de Marketing Bancario
//           </h2>
//           <p className="mt-2 text-center text-sm text-gray-600">
//             Inicie sesión para continuar
//           </p>
//         </div>
        
//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           {error && (
//             <div className="rounded-md bg-red-50 p-4">
//               <div className="flex">
//                 <div className="ml-3">
//                   <h3 className="text-sm font-medium text-red-800">Error</h3>
//                   <div className="mt-2 text-sm text-red-700">{error}</div>
//                 </div>
//               </div>
//             </div>
//           )}
          
//           <div className="rounded-md shadow-sm -space-y-px">
//             <div className="mb-4">
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//                 Correo electrónico
//               </label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 autoComplete="email"
//                 required
//                 className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                 placeholder="usuario@ejemplo.com"
//                 value={email}
//                 onChange={(e) => {
//                   console.log('🟡 [Login] Email cambiado:', e.target.value)
//                   setEmail(e.target.value)
//                 }}
//                 disabled={loading}
//               />
//             </div>
            
//             <div>
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//                 Contraseña
//               </label>
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 autoComplete="current-password"
//                 required
//                 className="appearance-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
//                 placeholder="••••••••"
//                 value={password}
//                 onChange={(e) => {
//                   console.log('🟡 [Login] Password cambiado')
//                   setPassword(e.target.value)
//                 }}
//                 disabled={loading}
//               />
//             </div>
//           </div>

//           <div>
//             <button
//               type="submit"
//               disabled={loading}
//               className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out"
//             >
//               {loading ? (
//                 <>
//                   <span className="absolute left-0 inset-y-0 flex items-center pl-3">
//                     <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
//                   </span>
//                   Iniciando sesión...
//                 </>
//               ) : 'Iniciar Sesión'}
//             </button>
//           </div>

//           <div className="mt-6 p-4 bg-gray-50 rounded-lg">
//             <h3 className="text-sm font-medium text-gray-900 mb-2">Usuarios de prueba:</h3>
//             <div className="space-y-1 text-sm text-gray-600">
//               <div className="flex justify-between">
//                 <span className="font-medium">Gerencia:</span>
//                 <span>gerencia@banco.com / gerencia123</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="font-medium">Ejecutivo:</span>
//                 <span>ejecutivo@banco.com / ejecutivo123</span>
//               </div>
//             </div>
//             <div className="mt-3 text-xs text-gray-500">
//               <p>⚠️ Asegúrate de que el backend esté corriendo en http://localhost:3000</p>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default Login

















import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import "../style/Login.css"

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const isComponentMounted = useRef(true)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    isComponentMounted.current = true
    
    return () => {
      isComponentMounted.current = false
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    console.log('🔵 [Login] handleSubmit llamado')
    console.log('🔵 [Login] Email:', email)
    console.log('🔵 [Login] Password:', password ? '***' : 'vacío')
    
    if (!email || !password) {
      setError('Email y contraseña son requeridos')
      return
    }
    
    setError('')
    setLoading(true)

    try {
      console.log('🟡 [Login] Llamando a login()...')
      const result = await login(email, password)
      console.log('🟢 [Login] Resultado de login:', result)
      
      if (result.success) {
        console.log('🟢 [Login] Login exitoso, navegando...')
        const from = location.state?.from?.pathname || '/'
        
        setTimeout(() => {
          if (isComponentMounted.current) {
            navigate(from, { replace: true })
          }
        }, 100)
      } else {
        console.log('🔴 [Login] Error de login:', result.message)
        if (isComponentMounted.current) {
          setError(result.message || 'Error al iniciar sesión')
        }
      }
    } catch (err) {
      console.error('🔴 [Login] Error catch:', err)
      console.error('🔴 [Login] Error stack:', err.stack)
      if (isComponentMounted.current) {
        setError(`Error inesperado: ${err.message}. Intente nuevamente.`)
      }
    } finally {
      console.log('🟡 [Login] Finalizando submit')
      if (isComponentMounted.current) {
        setLoading(false)
      }
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2 className="login-title">
            Sistema de Marketing Bancario
          </h2>
          <p className="login-subtitle">
            Inicie sesión para continuar
          </p>
        </div>
        
        <form className="login-form" onSubmit={handleSubmit}>
          {error && (
            <div className="login-error-container">
              <div className="login-error-content">
                <h3 className="login-error-title">Error</h3>
                <div className="login-error-message">{error}</div>
              </div>
            </div>
          )}
          
          <div className="login-inputs-container">
            <div className="login-input-group">
              <label htmlFor="email" className="login-label">
                Correo electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="login-input"
                placeholder="usuario@ejemplo.com"
                value={email}
                onChange={(e) => {
                  console.log('🟡 [Login] Email cambiado:', e.target.value)
                  setEmail(e.target.value)
                }}
                disabled={loading}
              />
            </div>
            
            <div className="login-input-group">
              <label htmlFor="password" className="login-label">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="login-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  console.log('🟡 [Login] Password cambiado')
                  setPassword(e.target.value)
                }}
                disabled={loading}
              />
            </div>
          </div>

          <div className="login-button-container">
            <button
              type="submit"
              disabled={loading}
              className="login-button"
            >
              {loading ? (
                <>
                  <span className="login-spinner-container">
                    <div className="login-spinner"></div>
                  </span>
                  Iniciando sesión...
                </>
              ) : 'Iniciar Sesión'}
            </button>
          </div>

          <div className="login-info-panel">
            <h3 className="login-info-title">Usuarios de prueba:</h3>
            <div className="login-info-content">
              <div className="login-info-row">
                <span className="login-info-label">Gerencia:</span>
                <span className="login-info-value">gerencia@banco.com / nuevaGerencia123</span>
              </div>
              <div className="login-info-row">
                <span className="login-info-label">Ejecutivo:</span>
                <span className="login-info-value">ejecutivo@banco.com / ejecutivo123</span>
              </div>
            </div>
   
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login