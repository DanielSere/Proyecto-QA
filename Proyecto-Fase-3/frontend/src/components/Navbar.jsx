// import { useState } from 'react'
// import { Link, useLocation } from 'react-router-dom'

// const Navbar = ({ onToggleSidebar }) => {
//   const [isProfileOpen, setIsProfileOpen] = useState(false)
//   const location = useLocation()

//   const navItems = [
//     { path: '/', label: 'Dashboard', icon: '📊' },
//     { path: '/tabla', label: 'Tabla', icon: '📈' },
//     // { path: '/reports', label: 'Reports', icon: '📋' },
//   ]

//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <button className="sidebar-toggle" onClick={onToggleSidebar}>
//           ☰
//         </button>
//         <div className="nav-links">
//           {navItems.map(item => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
//             >
//               <span className="nav-icon">{item.icon}</span>
//               {item.label}
//             </Link>
//           ))}
//         </div>
//       </div>
      
//       <div className="navbar-right">
        


//       </div>
//     </nav>
//   )
// }

// export default Navbar
























// import { useState, useEffect } from 'react'
// import { Link, useLocation, useNavigate } from 'react-router-dom'
// import { useAuth } from '../contexts/AuthContext'
// import "../style/Navbar.css"

// const Navbar = ({ onToggleSidebar, sidebarOpen }) => {
//   const [isProfileOpen, setIsProfileOpen] = useState(false)
//   const location = useLocation()
//   const navigate = useNavigate()
//   const { user, logout } = useAuth()

//   const navItems = [
//     { path: '/', label: 'Dashboard', icon: '📊' },
//     { path: '/tabla', label: 'Tabla', icon: '📈' },
//     ...(user?.role === 'gerencia' 
//       ? [{ path: '/usuarios', label: 'Usuarios', icon: '👥' }] 
//       : [])
//   ]

//   const handleLogout = async () => {
//     await logout()
//     navigate('/login')
//   }

//   // Cerrar el dropdown si se hace clic fuera
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (isProfileOpen && !event.target.closest('.user-menu')) {
//         setIsProfileOpen(false)
//       }
//     }
//     document.addEventListener('click', handleClickOutside)
//     return () => document.removeEventListener('click', handleClickOutside)
//   }, [isProfileOpen])

//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <button className="sidebar-toggle" onClick={onToggleSidebar}>
//           {sidebarOpen ? '◀' : '▶'}
//         </button>
//         <div className="nav-links">
//           {navItems.map(item => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
//             >
//               <span className="nav-icon">{item.icon}</span>
//               {item.label}
//             </Link>
//           ))}
//         </div>
//       </div>
      
//       <div className="navbar-right">
//         <div className="user-menu">
//           <button 
//             className="user-menu-button"
//             onClick={() => setIsProfileOpen(!isProfileOpen)}
//           >
//             <div className="user-avatar">
//               {user?.email?.charAt(0).toUpperCase() || 'U'}
//             </div>
//             <div className="user-info">
//               <span className="user-email">{user?.email || 'Usuario'}</span>
//               <span className="user-role">
//                 {user?.role === 'gerencia' ? 'Gerencia' : 'Ejecutivo'}
//               </span>
//             </div>
//             <span className="dropdown-arrow">▼</span>
//           </button>
          
//           {isProfileOpen && (
//             <div className="dropdown-menu">
//               <div className="dropdown-header">
//                 <div className="dropdown-avatar">
//                   {user?.email?.charAt(0).toUpperCase() || 'U'}
//                 </div>
//                 <div>
//                   <div className="dropdown-email">{user?.email}</div>
//                   <div className="dropdown-role">
//                     <span className={`role-badge ${user?.role}`}>
//                       {user?.role === 'gerencia' ? 'Gerencia' : 'Ejecutivo'}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//               <div className="dropdown-divider"></div>
//               <button 
//                 className="dropdown-item logout-btn"
//                 onClick={handleLogout}
//               >
//                 <span className="logout-icon">🚪</span>
//                 Cerrar Sesión
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   )
// }

// export default Navbar
















import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useGlobalSession } from '../hooks/useGlobalSession'
import "../style/Navbar.css"

const Navbar = ({ onToggleSidebar, sidebarOpen }) => {
  const { sessionId, getUrlWithSession, getHeadersWithSession } = useGlobalSession()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [passwordError, setPasswordError] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState('')
  const [isChangingPassword, setIsChangingPassword] = useState(false)

    
  
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout, api } = useAuth()

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/tabla', label: 'Tabla', icon: '📈' },
    { path: '/simulacion', label: 'Simulacion', icon: '🧠' },
    ...(user?.role === 'gerencia' 
      ? [{ path: '/usuarios', label: 'Usuarios', icon: '👥' }] 
      : [])
  ]

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setPasswordError('')
    setPasswordSuccess('')
    
    // Validaciones
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      setPasswordError('Todos los campos son obligatorios')
      return
    }
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Las contraseñas nuevas no coinciden')
      return
    }
    
    if (passwordForm.newPassword.length < 6) {
      setPasswordError('La nueva contraseña debe tener al menos 6 caracteres')
      return
    }
    
    setIsChangingPassword(true)
    
    try {
      const response = await api.put('/auth/profile/password/', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
    
      })
      
      if (response.success) {
        setPasswordSuccess('Contraseña cambiada exitosamente')
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        })
        
        // Cerrar el modal después de 2 segundos
        setTimeout(() => {
          setShowChangePassword(false)
          setPasswordSuccess('')
        }, 2000)
      } else {
        setPasswordError(response.message || 'Error al cambiar contraseña')
      }
    } catch (error) {
      console.error('Error cambiando contraseña:', error)
      setPasswordError(error.message || 'Error al cambiar contraseña')
    } finally {
      setIsChangingPassword(false)
    }
  }

  // Cerrar el dropdown si se hace clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isProfileOpen && !event.target.closest('.user-menu')) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [isProfileOpen])

  // Cerrar modal de contraseña con Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showChangePassword) {
        setShowChangePassword(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [showChangePassword])

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <button className="sidebar-toggle" onClick={onToggleSidebar}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
          <div className="nav-links">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        
        <div className="navbar-right">
          <div className="user-menu">
            <button 
              className="user-menu-button"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <div className="user-avatar">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="user-info">
                <span className="user-email">{user?.email || 'Usuario'}</span>
                <span className="user-role">
                  {user?.role === 'gerencia' ? 'Gerencia' : 'Ejecutivo'}
                </span>
              </div>
              <span className="dropdown-arrow">▼</span>
            </button>
            
            {isProfileOpen && (
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  <div className="dropdown-avatar">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <div className="dropdown-email">{user?.email}</div>
                    <div className="dropdown-role">
                      <span className={`role-badge ${user?.role}`}>
                        {user?.role === 'gerencia' ? 'Gerencia' : 'Ejecutivo'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                <button 
                  className="dropdown-item"
                  onClick={() => {
                    setShowChangePassword(true)
                    setIsProfileOpen(false)
                  }}
                >
                  <span className="dropdown-item-icon">🔒</span>
                  Cambiar Contraseña
                </button>
                <button 
                  className="dropdown-item logout-btn"
                  onClick={handleLogout}
                >
                  <span className="logout-icon">🚪</span>
                  Cerrar Sesión
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Modal para cambiar contraseña */}
      {showChangePassword && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Cambiar Contraseña</h3>
              <button 
                className="modal-close"
                onClick={() => setShowChangePassword(false)}
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleChangePassword} className="password-form">
              {passwordError && (
                <div className="password-error">
                  <span>⚠️</span>
                  {passwordError}
                </div>
              )}
              
              {passwordSuccess && (
                <div className="password-success">
                  <span>✅</span>
                  {passwordSuccess}
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="currentPassword" className="form-label">
                  Contraseña Actual
                </label>
                <input
                  type="password"
                  id="currentPassword"
                  className="form-input"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({
                    ...passwordForm,
                    currentPassword: e.target.value
                  })}
                  placeholder="Ingresa tu contraseña actual"
                  disabled={isChangingPassword}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="newPassword" className="form-label">
                  Nueva Contraseña
                </label>
                <input
                  type="password"
                  id="newPassword"
                  className="form-input"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({
                    ...passwordForm,
                    newPassword: e.target.value
                  })}
                  placeholder="Mínimo 6 caracteres"
                  disabled={isChangingPassword}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirmar Nueva Contraseña
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  className="form-input"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({
                    ...passwordForm,
                    confirmPassword: e.target.value
                  })}
                  placeholder="Repite la nueva contraseña"
                  disabled={isChangingPassword}
                  required
                />
              </div>
              
              <div className="form-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowChangePassword(false)}
                  disabled={isChangingPassword}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={isChangingPassword}
                >
                  {isChangingPassword ? (
                    <>
                      <span className="spinner"></span>
                      Cambiando...
                    </>
                  ) : 'Cambiar Contraseña'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar