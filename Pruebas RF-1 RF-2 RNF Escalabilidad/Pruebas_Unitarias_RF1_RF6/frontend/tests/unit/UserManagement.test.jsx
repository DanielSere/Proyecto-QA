import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import UserManagement from '../../src/pages/UserManagement'

const mocks = vi.hoisted(() => ({
  useAuth: vi.fn(),
  useApi: vi.fn(),
  useGlobalSession: vi.fn()
}))

vi.mock('../../src/contexts/AuthContext', () => ({
  useAuth: mocks.useAuth
}))

vi.mock('../../src/hooks/useApi', () => ({
  useApi: mocks.useApi
}))

vi.mock('../../src/hooks/useGlobalSession', () => ({
  useGlobalSession: mocks.useGlobalSession
}))

let api

beforeEach(() => {
  vi.clearAllMocks()
  api = {
    get: vi.fn().mockResolvedValue({ users: [] }),
    post: vi.fn().mockResolvedValue({ success: true }),
    put: vi.fn().mockResolvedValue({ success: true }),
    delete: vi.fn().mockResolvedValue({ success: true })
  }
  mocks.useApi.mockReturnValue(api)
  mocks.useGlobalSession.mockReturnValue({ sessionId: 'session-test' })
  vi.stubGlobal('confirm', vi.fn().mockReturnValue(true))
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('RF-6 | UserManagement (frontend)', () => {
  it('RF6-FE-UT-01: impide que un usuario ejecutivo vea la gestión de usuarios', () => {
    mocks.useAuth.mockReturnValue({ user: { id: 'user-2', role: 'ejecutivo' } })

    render(<UserManagement />)

    expect(screen.getByText('No tiene permisos para acceder a esta página.'))
      .toBeInTheDocument()
    expect(api.get).not.toHaveBeenCalled()
  })

  it('RF6-FE-UT-02: permite a gerencia enviar el formulario de creación de usuario', async () => {
    mocks.useAuth.mockReturnValue({ user: { id: 'manager-1', role: 'gerencia' } })

    render(<UserManagement />)

    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/auth/users'))

    const emailInput = document.querySelector('input[type="email"]')
    const passwordInput = document.querySelector('input[type="password"]')
    fireEvent.change(emailInput, { target: { value: 'nuevo@banco.test' } })
    fireEvent.change(passwordInput, { target: { value: 'ClaveTemporal123!' } })

    fireEvent.click(screen.getByRole('button', { name: 'Crear Usuario' }))

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/auth/users', {
      email: 'nuevo@banco.test',
      password: 'ClaveTemporal123!',
      role: 'ejecutivo'
    }))
    expect(await screen.findByText('Usuario creado exitosamente')).toBeInTheDocument()
  })

  it('RF6-FE-UT-03: muestra los usuarios devueltos por el servicio API', async () => {
    mocks.useAuth.mockReturnValue({ user: { id: 'manager-1', role: 'gerencia' } })
    api.get.mockResolvedValue({
      users: [{ _id: 'user-1', email: 'ejecutivo@banco.test', role: 'ejecutivo' }]
    })

    render(<UserManagement />)

    expect(await screen.findByText('ejecutivo@banco.test')).toBeInTheDocument()
    expect(screen.getByText('ejecutivo')).toBeInTheDocument()
  })
})
