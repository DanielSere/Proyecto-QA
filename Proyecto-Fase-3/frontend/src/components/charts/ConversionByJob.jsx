import React from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

const ConversionByJob = ({ data }) => {
  if (!data) {
    return <div className="chart-placeholder">No hay datos disponibles</div>
  }

  // Ordenar trabajos por tasa de conversión (de mayor a menor)
  const jobs = Object.entries(data).sort(([, a], [, b]) => b.rate - a.rate)

  // Paleta de colores para los diferentes trabajos
  const colors = [
    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
    '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384', '#36A2EB'
  ]

  const chartData = {
    labels: jobs.map(([job]) => {
      // Formatear nombres para mejor visualización
      const formattedJob = job
        .replace('blue-collar', 'Blue Collar')
        .replace('admin.', 'Administrative')
        .replace('self-employed', 'Self Employed')
        .replace('housemaid', 'House Maid')
        .replace(/\.$/, '') // Remover punto final
      return formattedJob.charAt(0).toUpperCase() + formattedJob.slice(1)
    }),
    datasets: [
      {
        label: 'Tasa de Conversión (%)',
        data: jobs.map(([, data]) => (data.rate || 0) * 100),
        backgroundColor: colors,
        borderColor: colors.map(color => color.replace('0.6', '1')),
        borderWidth: 2,
        hoverBackgroundColor: colors.map(color => color.replace('0.6', '0.8')),
      }
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%', // Tamaño del hueco central para hacerlo dona
    plugins: {
      legend: {
        position: 'right',
        labels: {
          boxWidth: 12,
          padding: 15,
          font: {
            size: 11
          },
          generateLabels: function(chart) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label, i) => {
                const value = data.datasets[0].data[i];
                return {
                  text: `${label} (${value.toFixed(1)}%)`,
                  fillStyle: data.datasets[0].backgroundColor[i],
                  strokeStyle: data.datasets[0].borderColor[i],
                  lineWidth: 1,
                  hidden: false,
                  index: i
                };
              });
            }
            return [];
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const jobIndex = context.dataIndex;
            const job = jobs[jobIndex];
            const jobData = job[1];
            return [
              `Tasa: ${context.parsed.toFixed(2)}%`,
              `Convertidos: ${jobData.yes} de ${jobData.total}`,
              `Efectividad: ${(jobData.rate * 100).toFixed(1)}%`
            ]
          }
        }
      },
      title: {
        display: true,
        text: 'Tasa de Conversión por Trabajo',
        font: {
          size: 16
        }
      }
    },
    elements: {
      arc: {
        borderWidth: 1
      }
    }
  }

  // Plugin para texto central personalizado
  const plugins = [{
    id: 'centerText',
    afterDraw: (chart) => {
      const { ctx, chartArea } = chart
      
      if (!chartArea) return
      
      const centerX = (chartArea.left + chartArea.right) / 2
      const centerY = (chartArea.top + chartArea.bottom) / 2
      
      ctx.save()
      
      // Texto principal
      ctx.font = 'bold 16px Arial'
      ctx.fillStyle = '#333'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('Conversión', centerX, centerY - 10)
      
      // Texto secundario
      ctx.font = '14px Arial'
      ctx.fillStyle = '#666'
      ctx.fillText('por Trabajo', centerX, centerY + 10)
      
      ctx.restore()
    }
  }]

  return (
    <div className="chart-container" style={{ height: '500px', position: 'relative' }}>
      <Doughnut data={chartData} options={options} plugins={plugins} />
    </div>
  )
}

export default ConversionByJob