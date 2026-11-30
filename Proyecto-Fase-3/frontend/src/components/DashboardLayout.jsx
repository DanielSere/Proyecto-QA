import Sidebar from './Sidebar'
import Navbar from './Navbar'

const DashboardLayout = ({ children, sidebarOpen, setSidebarOpen, onFiltersChange }) => {
  return (
    <div className="dashboard-layout">
      <Sidebar 
        isOpen={sidebarOpen} 
        onFiltersChange={onFiltersChange} 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Navbar 
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
          sidebarOpen={sidebarOpen}
        />
        <main className="content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout