import { useState, useRef, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { DataProvider } from './contexts/DataContext'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import DashboardLayout from './components/DashboardLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Table from './pages/Table'
import UserManagement from './pages/UserManagement'
import Simulation from './pages/Simulation' // NUEVO
import './App.css'

// Componente de carga
const LoadingScreen = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Cargando aplicación...</p>
    </div>
  </div>
)

// Componente para rutas protegidas
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { user, loading, initialCheckDone } = useAuth()
  const location = useLocation()

  // Mostrar loading solo si aún no se ha completado la verificación inicial
  if (!initialCheckDone || loading) {
    return <LoadingScreen />
  }

  if (!user) {
    // Guardar la ubicación a la que intentaba acceder
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />
  }

  return children
}

// Wrapper para Login que maneja redirección si ya está autenticado
const LoginRoute = () => {
  const { user, initialCheckDone, loading } = useAuth()
  const location = useLocation()
  
  if (!initialCheckDone || loading) {
    return <LoadingScreen />
  }
  
  // Si ya está autenticado, redirigir a la página de origen o al dashboard
  if (user) {
    const from = location.state?.from?.pathname || '/'
    return <Navigate to={from} replace />
  }
  
  return <Login />
}

// function AppContent() {
//   const [sidebarOpen, setSidebarOpen] = useState(true)
//   const [filterConditions, setFilterConditions] = useState([])
//   const appRef = useRef(null)
//   const { initialCheckDone } = useAuth()

//   const handleFiltersChange = (conditions) => {
//     setFilterConditions(conditions)
//   }

//   // Si aún no se ha completado la verificación inicial, mostrar loading
//   if (!initialCheckDone) {
//     return <LoadingScreen />
//   }

//   return (
//     <div className="App" ref={appRef}>
//       <Routes>
//         <Route path="/login" element={<LoginRoute />} />
//         <Route path="/" element={
//           <ProtectedRoute>
//             <DashboardLayout 
//               sidebarOpen={sidebarOpen} 
//               setSidebarOpen={setSidebarOpen}
//               onFiltersChange={handleFiltersChange}
//             >
//               <Dashboard filterConditions={filterConditions} appRef={appRef}/>
//             </DashboardLayout>
//           </ProtectedRoute>
//         } />
//         <Route path="/tabla" element={
//           <ProtectedRoute>
//             <DashboardLayout 
//               sidebarOpen={sidebarOpen} 
//               setSidebarOpen={setSidebarOpen}
//               onFiltersChange={handleFiltersChange}
//             >
//               <Table filterConditions={filterConditions} />
//             </DashboardLayout>
//           </ProtectedRoute>
//         } />
//         <Route path="/usuarios" element={
//           <ProtectedRoute requiredRole="gerencia">
//             <DashboardLayout 
//               sidebarOpen={sidebarOpen} 
//               setSidebarOpen={setSidebarOpen}
//               onFiltersChange={handleFiltersChange}
//             >
//               <UserManagement />
//             </DashboardLayout>
//           </ProtectedRoute>
//         } />
//       </Routes>
//     </div>
//   )
// }



function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [filterConditions, setFilterConditions] = useState([])
  const appRef = useRef(null)
  const { initialCheckDone } = useAuth()

  const handleFiltersChange = (conditions) => {
    setFilterConditions(conditions)
  }

  if (!initialCheckDone) {
    return <LoadingScreen />
  }

  return (
    <div className="App" ref={appRef}>
      <Routes>
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/" element={
          <ProtectedRoute>
            <DashboardLayout 
              sidebarOpen={sidebarOpen} 
              setSidebarOpen={setSidebarOpen}
              onFiltersChange={handleFiltersChange}
            >
              <Dashboard filterConditions={filterConditions} appRef={appRef}/>
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/tabla" element={
          <ProtectedRoute>
            <DashboardLayout 
              sidebarOpen={sidebarOpen} 
              setSidebarOpen={setSidebarOpen}
              onFiltersChange={handleFiltersChange}
            >
              <Table filterConditions={filterConditions} />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/usuarios" element={
          <ProtectedRoute requiredRole="gerencia">
            <DashboardLayout 
              sidebarOpen={sidebarOpen} 
              setSidebarOpen={setSidebarOpen}
              onFiltersChange={handleFiltersChange}
            >
              <UserManagement />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        {/* NUEVA RUTA DE SIMULACIÓN */}
        <Route path="/simulacion" element={
          <ProtectedRoute>
            <DashboardLayout 
              sidebarOpen={sidebarOpen} 
              setSidebarOpen={setSidebarOpen}
              onFiltersChange={handleFiltersChange}
            >
              <Simulation />
            </DashboardLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
          <AppContent />
        </DataProvider>
      </AuthProvider>
    </Router>
  )
}

export default App