// import React, { useState, useEffect } from 'react'
// import { useAuth} from '../contexts/AuthContext'
// import { useApi } from '../hooks/useApi'
// import { useGlobalSession } from '../hooks/useGlobalSession'
// import "../style/UserManagement.css"

// const UserManagement = () => {
//   const [users, setUsers] = useState([])
//   const [newUser, setNewUser] = useState({ email: '', password: '', role: 'ejecutivo' })
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState('')
//   const { sessionId, getUrlWithSession, getHeadersWithSession } = useGlobalSession()
//   const { user } = useAuth()
//   const api = useApi()

//   // Solo gerencia puede acceder a esta página
//   if (user?.role !== 'gerencia') {
//     return (
//       <div className="p-6">
//         <div className="rounded-md bg-red-50 p-4">
//           <div className="text-sm text-red-700">No tiene permisos para acceder a esta página.</div>
//         </div>
//       </div>
//     )
//   }

//   const loadUsers = async () => {
//     setLoading(true)
//     try {
//       console.log(sessionId)
//       const response = await api.get('/auth/users')
 
//       setUsers(response.users || [])
//     } catch (err) {
//       setError('Error al cargar usuarios')
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     loadUsers()
//   }, [])

//   const handleCreateUser = async (e) => {
//     e.preventDefault()
//     setError('')
//     setSuccess('')

//     try {
//       await api.post('/auth/users', newUser)
//       setSuccess('Usuario creado exitosamente')
//       setNewUser({ email: '', password: '', role: 'ejecutivo' })
//       loadUsers()
//     } catch (err) {
//       setError(err.message || 'Error al crear usuario')
//     }
//   }

//   const handleDeleteUser = async (userId) => {
//     if (!window.confirm('¿Está seguro de eliminar este usuario?')) return

//     try {
//       await api.delete(`/auth/users/${userId}`)
//       setSuccess('Usuario eliminado exitosamente')
//       loadUsers()
//     } catch (err) {
//       setError(err.message || 'Error al eliminar usuario')
//     }
//   }

//   const handleLogoutAllSessions = async (userId) => {
//     if (!window.confirm('¿Cerrar todas las sesiones de este usuario?')) return

//     try {
//       await api.post(`/auth/users/${userId}/logout-all`)
//       setSuccess('Todas las sesiones del usuario han sido cerradas')
//     } catch (err) {
//       setError(err.message || 'Error al cerrar sesiones')
//     }
//   }

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold text-gray-900 mb-6">Gestión de Usuarios</h1>

//       {error && (
//         <div className="mb-4 rounded-md bg-red-50 p-4">
//           <div className="text-sm text-red-700">{error}</div>
//         </div>
//       )}

//       {success && (
//         <div className="mb-4 rounded-md bg-green-50 p-4">
//           <div className="text-sm text-green-700">{success}</div>
//         </div>
//       )}

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Formulario para crear usuario */}
//         <div className="bg-white shadow rounded-lg p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-4">Crear Nuevo Usuario</h2>
//           <form onSubmit={handleCreateUser}>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Email</label>
//                 <input
//                   type="email"
//                   required
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                   value={newUser.email}
//                   onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Contraseña</label>
//                 <input
//                   type="password"
//                   required
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                   value={newUser.password}
//                   onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Rol</label>
//                 <select
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                   value={newUser.role}
//                   onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
//                 >
//                   <option value="ejecutivo">Ejecutivo</option>
//                   <option value="gerencia">Gerencia</option>
//                 </select>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
//               >
//                 {loading ? 'Creando...' : 'Crear Usuario'}
//               </button>
//             </div>
//           </form>
//         </div>

//         {/* Lista de usuarios existentes */}
//         <div className="bg-white shadow rounded-lg p-6">
//           <h2 className="text-lg font-medium text-gray-900 mb-4">Usuarios Existentes</h2>
          
//           {loading ? (
//             <div className="text-center py-4">Cargando usuarios...</div>
//           ) : users.length === 0 ? (
//             <div className="text-center py-4 text-gray-500">No hay usuarios registrados</div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead>
//                   <tr>
//                     <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Email
//                     </th>
//                     <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Rol
//                     </th>
//                     <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Acciones
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {users.map((userItem) => (
//                     <tr key={userItem._id || userItem.id}>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {userItem.email}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm">
//                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                           userItem.role === 'gerencia' 
//                             ? 'bg-purple-100 text-purple-800' 
//                             : 'bg-green-100 text-green-800'
//                         }`}>
//                           {userItem.role}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
//                         <button
//                           onClick={() => handleLogoutAllSessions(userItem._id || userItem.id)}
//                           className="text-yellow-600 hover:text-yellow-900"
//                           title="Cerrar todas las sesiones"
//                         >
//                           🚫
//                         </button>
//                         <button
//                           onClick={() => handleDeleteUser(userItem._id || userItem.id)}
//                           className="text-red-600 hover:text-red-900"
//                           title="Eliminar usuario"
//                         >
//                           🗑️
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default UserManagement







// import React, { useState, useEffect } from 'react'
// import { useAuth} from '../contexts/AuthContext'
// import { useApi } from '../hooks/useApi'
// import { useGlobalSession } from '../hooks/useGlobalSession'
// import '../style/UserManagement.css'

// const UserManagement = () => {
//   const [users, setUsers] = useState([])
//   const [newUser, setNewUser] = useState({ email: '', password: '', role: 'ejecutivo' })
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [success, setSuccess] = useState('')
//   const { sessionId, getUrlWithSession, getHeadersWithSession } = useGlobalSession()
//   const { user } = useAuth()
//   const api = useApi()

//   // Solo gerencia puede acceder a esta página
//   if (user?.role !== 'gerencia') {
//     return (
//       <div className="user-management-container">
//         <div className="permission-denied">
//           <div className="permission-denied-text">No tiene permisos para acceder a esta página.</div>
//         </div>
//       </div>
//     )
//   }

//   const loadUsers = async () => {
//     setLoading(true)
//     try {
//       console.log(sessionId)
//       const response = await api.get('/auth/users')
//       setUsers(response.users || [])
//     } catch (err) {
//       setError('Error al cargar usuarios')
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     loadUsers()
//   }, [])

//   const handleCreateUser = async (e) => {
//     e.preventDefault()
//     setError('')
//     setSuccess('')

//     try {
//       await api.post('/auth/users', newUser)
//       setSuccess('Usuario creado exitosamente')
//       setNewUser({ email: '', password: '', role: 'ejecutivo' })
//       loadUsers()
//     } catch (err) {
//       setError(err.message || 'Error al crear usuario')
//     }
//   }

//   const handleDeleteUser = async (userId) => {
//     if (!window.confirm('¿Está seguro de eliminar este usuario?')) return

//     try {
//       await api.delete(`/auth/users/${userId}`)
//       setSuccess('Usuario eliminado exitosamente')
//       loadUsers()
//     } catch (err) {
//       setError(err.message || 'Error al eliminar usuario')
//     }
//   }

//   const handleLogoutAllSessions = async (userId) => {
//     if (!window.confirm('¿Cerrar todas las sesiones de este usuario?')) return

//     try {
//       await api.post(`/auth/users/${userId}/logout-all`)
//       setSuccess('Todas las sesiones del usuario han sido cerradas')
//     } catch (err) {
//       setError(err.message || 'Error al cerrar sesiones')
//     }
//   }

//   return (
//     <div className="user-management-container">
//       <h1 className="page-title">Gestión de Usuarios</h1>

//       {error && (
//         <div className="alert-message alert-error">
//           <span>⚠️</span>
//           <div>{error}</div>
//         </div>
//       )}

//       {success && (
//         <div className="alert-message alert-success">
//           <span>✅</span>
//           <div>{success}</div>
//         </div>
//       )}

//       <div className="main-grid">
//         {/* Formulario para crear usuario */}
//         <div className="card">
//           <h2 className="card-title">Crear Nuevo Usuario</h2>
//           <form onSubmit={handleCreateUser} className="form-container">
//             <div className="form-group">
//               <label className="form-label">Email</label>
//               <input
//                 type="email"
//                 required
//                 className="form-input"
//                 value={newUser.email}
//                 onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
//               />
//             </div>

//             <div className="form-group">
//               <label className="form-label">Contraseña</label>
//               <input
//                 type="password"
//                 required
//                 className="form-input"
//                 value={newUser.password}
//                 onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
//               />
//             </div>

//             <div className="form-group">
//               <label className="form-label">Rol</label>
//               <select
//                 className="form-select"
//                 value={newUser.role}
//                 onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
//               >
//                 <option value="ejecutivo">Ejecutivo</option>
//                 <option value="gerencia">Gerencia</option>
//               </select>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="btn btn-primary"
//             >
//               {loading ? 'Creando...' : 'Crear Usuario'}
//             </button>
//           </form>
//         </div>

//         {/* Lista de usuarios existentes */}
//         <div className="card">
//           <h2 className="card-title">Usuarios Existentes</h2>
          
//           {loading ? (
//             <div className="loading-state">
//               <div className="loading-spinner"></div>
//               <div>Cargando usuarios...</div>
//             </div>
//           ) : users.length === 0 ? (
//             <div className="empty-state">
//               <div className="empty-state-icon">👤</div>
//               <div>No hay usuarios registrados</div>
//             </div>
//           ) : (
//             <div className="users-table-container">
//               <table className="users-table">
//                 <thead>
//                   <tr>
//                     <th>Email</th>
//                     <th>Rol</th>
//                     <th>Acciones</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {users.map((userItem) => (
//                     <tr key={userItem._id || userItem.id}>
//                       <td>{userItem.email}</td>
//                       <td>
//                         <span className={`role-badge ${
//                           userItem.role === 'gerencia' 
//                             ? 'role-gerencia' 
//                             : 'role-ejecutivo'
//                         }`}>
//                           {userItem.role}
//                         </span>
//                       </td>
//                       <td>
//                         <div className="action-buttons">
//                           <button
//                             onClick={() => handleLogoutAllSessions(userItem._id || userItem.id)}
//                             className="btn-icon btn-icon-warning"
//                             title="Cerrar todas las sesiones"
//                           >
//                             🚫
//                           </button>
//                           <button
//                             onClick={() => handleDeleteUser(userItem._id || userItem.id)}
//                             className="btn-icon btn-icon-danger"
//                             title="Eliminar usuario"
//                           >
//                             🗑️
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default UserManagement
















import React, { useState, useEffect } from 'react'
import { useAuth} from '../contexts/AuthContext'
import { useApi } from '../hooks/useApi'
import { useGlobalSession } from '../hooks/useGlobalSession'
import '../style/UserManagement.css'

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [newUser, setNewUser] = useState({ email: '', password: '', role: 'ejecutivo' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [changingRole, setChangingRole] = useState(null) // Para trackear qué usuario está cambiando rol
  const { sessionId, getUrlWithSession, getHeadersWithSession } = useGlobalSession()
  const { user } = useAuth()
  const api = useApi()

  // Solo gerencia puede acceder a esta página
  if (user?.role !== 'gerencia') {
    return (
      <div className="user-management-container">
        <div className="permission-denied">
          <div className="permission-denied-text">No tiene permisos para acceder a esta página.</div>
        </div>
      </div>
    )
  }

  const loadUsers = async () => {
    setLoading(true)
    try {
      console.log(sessionId)
      const response = await api.get('/auth/users')
      setUsers(response.users || [])
    } catch (err) {
      setError('Error al cargar usuarios')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleCreateUser = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      await api.post('/auth/users', newUser)
      setSuccess('Usuario creado exitosamente')
      setNewUser({ email: '', password: '', role: 'ejecutivo' })
      loadUsers()
    } catch (err) {
      setError(err.message || 'Error al crear usuario')
    }
  }

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('¿Está seguro de eliminar este usuario?')) return

    try {
      await api.delete(`/auth/users/${userId}`)
      setSuccess('Usuario eliminado exitosamente')
      loadUsers()
    } catch (err) {
      setError(err.message || 'Error al eliminar usuario')
    }
  }

  const handleLogoutAllSessions = async (userId) => {
    if (!window.confirm('¿Cerrar todas las sesiones de este usuario?')) return

    try {
      await api.post(`/auth/users/${userId}/logout-all`)
      setSuccess('Todas las sesiones del usuario han sido cerradas')
    } catch (err) {
      setError(err.message || 'Error al cerrar sesiones')
    }
  }

  const handleChangeRole = async (userItem) => {
    if (!window.confirm(`¿Está seguro de cambiar el rol de ${userItem.email}?`)) return

    setChangingRole(userItem._id || userItem.id)
    setError('')
    setSuccess('')

    const newRole = userItem.role === 'gerencia' ? 'ejecutivo' : 'gerencia'

    try {
      await api.put(`/auth/users/${userItem._id || userItem.id}`, { role: newRole })
      setSuccess(`Rol de ${userItem.email} cambiado a ${newRole} exitosamente`)
      loadUsers()

      await api.post(`/auth/users/${userItem._id || userItem.id}/logout-all`)
    } catch (err) {
      setError(err.message || 'Error al cambiar rol')
    } finally {
      setChangingRole(null)
    }
  }

  return (
    <div className="user-management-container">
      <h1 className="page-title">Gestión de Usuarios</h1>

      {error && (
        <div className="alert-message alert-error">
          <span>⚠️</span>
          <div>{error}</div>
        </div>
      )}

      {success && (
        <div className="alert-message alert-success">
          <span>✅</span>
          <div>{success}</div>
        </div>
      )}

      <div className="main-grid">
        {/* Formulario para crear usuario */}
        <div className="card">
          <h2 className="card-title">Crear Nuevo Usuario</h2>
          <form onSubmit={handleCreateUser} className="form-container">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                required
                className="form-input"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                required
                className="form-input"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Rol</label>
              <select
                className="form-select"
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              >
                <option value="ejecutivo">Ejecutivo</option>
                <option value="gerencia">Gerencia</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Creando...' : 'Crear Usuario'}
            </button>
          </form>
        </div>

        {/* Lista de usuarios existentes */}
        <div className="card">
          <h2 className="card-title">Usuarios Existentes</h2>
          
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <div>Cargando usuarios...</div>
            </div>
          ) : users.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">👤</div>
              <div>No hay usuarios registrados</div>
            </div>
          ) : (
            <div className="users-table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((userItem) => (
                    <tr key={userItem._id || userItem.id}>
                      <td>{userItem.email}</td>
                      <td>
                        <span className={`role-badge ${
                          userItem.role === 'gerencia' 
                            ? 'role-gerencia' 
                            : 'role-ejecutivo'
                        }`}>
                          {userItem.role}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => handleChangeRole(userItem)}
                            className="btn-icon btn-icon-change"
                            title="Cambiar rol"
                            disabled={changingRole === (userItem._id || userItem.id)}
                          >
                            {changingRole === (userItem._id || userItem.id) ? (
                              <span className="spinner-small"></span>
                            ) : (
                              '🔄'
                            )}
                          </button>
                          <button
                            onClick={() => handleLogoutAllSessions(userItem._id || userItem.id)}
                            className="btn-icon btn-icon-warning"
                            title="Cerrar todas las sesiones"
                          >
                            🚫
                          </button>
                          <button
                            onClick={() => handleDeleteUser(userItem._id || userItem.id)}
                            className="btn-icon btn-icon-danger"
                            title="Eliminar usuario"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserManagement