import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const ContactsByJobChart = ({ data }) => {
  if (!data) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  // Ordenar por cantidad de contactos (de mayor a menor)
  const jobs = Object.entries(data).sort(([, a], [, b]) => b - a)

  const chartData = {
    labels: jobs.map(([job]) => job),
    datasets: [
      {
        label: 'Número de Contactos',
        data: jobs.map(([, contacts]) => contacts),
        backgroundColor: '#7209b7',
        borderColor: '#560bad',
        borderWidth: 1,
      }
    ],
  }

//   const options = {
//     indexAxis: 'y',
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         display: false,
//       },
//       title: {
//         display: true,
//         text: 'Contactos por Trabajo',
//         font: {
//           size: 16
//         }
//       },
//       tooltip: {
//         callbacks: {
//           label: function(context) {
//             return `Contactos: ${context.parsed.x.toLocaleString()}`
//           }
//         }
//       }
//     },
//     scales: {
//       x: {
//         beginAtZero: true,
//         title: {
//           display: true,
//           text: 'Número de Contactos'
//         },
//         ticks: {
//           callback: function(value) {
//             return value.toLocaleString()
//           }
//         }
//       },
//       y: {
//         title: {
//           display: true,
//           text: 'Tipo de Trabajo'
//         }
//       },
//     },
//   }

const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Contactos por Trabajo',
        font: {
          size: 16
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Contactos: ${context.parsed.x.toLocaleString()}`
          }
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Número de Contactos'
        },
        ticks: {
          callback: function(value) {
            return value.toLocaleString()
          }
        }
      },
      y: {
        title: {
          display: true,
          text: 'Tipo de Trabajo'
        },
        ticks: {
          // Reducir el tamaño de la fuente de las etiquetas
          font: {
            size: 12 // Ajusta este valor según sea necesario
          },
          // Opcional: ajustar el padding de las etiquetas
          padding: 2
        }
      },
    },
  }

  return (
    <div className="chart-container" style={{
        height: '450px',
        // minWidth: '800px',
    }}>
      <Bar data={chartData} options={options} />
    </div>
  )
}

export default ContactsByJobChart