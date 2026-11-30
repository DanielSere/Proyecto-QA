import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import DatasetSelector from '../../src/components/DatasetSelector'

const mocks = vi.hoisted(() => ({
  useData: vi.fn()
}))

vi.mock('../../src/contexts/DataContext', () => ({
  useData: mocks.useData
}))

const validCsv = 'age;job\n32;admin.\n'

function buildDataContext(overrides = {}) {
  return {
    datasets: [],
    currentDataset: null,
    setCurrentDataset: vi.fn(),
    listDatasets: vi.fn().mockResolvedValue([]),
    createDataset: vi.fn().mockResolvedValue({
      dataset: {
        id: 'dataset-test-1',
        filename: 'clientes.csv',
        rowsCount: 1,
        status: 'ready'
      }
    }),
    loading: false,
    ...overrides
  }
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubGlobal('alert', vi.fn())
  vi.stubGlobal('FileReader', class {
    readAsText() {
      this.onload?.({ target: { result: validCsv } })
    }
  })
  mocks.useData.mockReturnValue(buildDataContext())
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('RF-1 | DatasetSelector (frontend)', () => {
  it('RF1-FE-UT-01: abre el formulario y presenta el reporte al seleccionar un CSV válido', async () => {
    render(<DatasetSelector />)

    fireEvent.click(screen.getByRole('button', { name: /subir csv/i }))
    expect(screen.getByText('Selecciona un archivo CSV')).toBeInTheDocument()

    const fileInput = document.querySelector('input[type="file"]')
    const csvFile = new File(['contenido simulado'], 'clientes.csv', { type: 'text/csv' })
    fireEvent.change(fileInput, { target: { files: [csvFile] } })

    expect(await screen.findByText('Reporte de Calidad')).toBeInTheDocument()
    expect(screen.getByText('clientes.csv')).toBeInTheDocument()
    expect(document.querySelector('.quality-stats .stat-card.valid .stat-value'))
      .toHaveTextContent('1')
    expect(document.querySelector('.quality-stats .stat-card.invalid .stat-value'))
      .toHaveTextContent('0')
  })

  it('RF1-FE-UT-02: muestra un aviso y no procesa archivos que no son CSV', () => {
    render(<DatasetSelector />)

    fireEvent.click(screen.getByRole('button', { name: /subir csv/i }))
    const fileInput = document.querySelector('input[type="file"]')
    const textFile = new File(['texto'], 'clientes.txt', { type: 'text/plain' })
    fireEvent.change(fileInput, { target: { files: [textFile] } })

    expect(window.alert).toHaveBeenCalledWith('Por favor selecciona un archivo CSV válido')
    expect(screen.queryByText('Reporte de Calidad')).not.toBeInTheDocument()
  })

  it('RF1-FE-UT-03: envía al contexto las filas del CSV confirmado', async () => {
    const dataContext = buildDataContext()
    mocks.useData.mockReturnValue(dataContext)
    render(<DatasetSelector />)

    fireEvent.click(screen.getByRole('button', { name: /subir csv/i }))
    fireEvent.change(document.querySelector('input[type="file"]'), {
      target: { files: [new File(['contenido simulado'], 'clientes.csv', { type: 'text/csv' })] }
    })

    await screen.findByText('Reporte de Calidad')
    fireEvent.click(screen.getByRole('button', { name: /confirmar subida/i }))

    await waitFor(() => expect(dataContext.createDataset).toHaveBeenCalledWith({
      filename: 'clientes.csv',
      ownerId: 'user-42',
      rows: [{ age: 32, job: 'admin.' }]
    }))
  })
})
