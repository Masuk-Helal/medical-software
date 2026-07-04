document.addEventListener('DOMContentLoaded', () => {
  const ctx = document.getElementById('revenueChart');
  if (!ctx) return;

  new Chart(ctx.getContext('2d'), {
    type: 'line',
    data: {
      labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      datasets: [
        {
          label: 'Income',
          data: [18000,22000,19500,26000,24000,38200,31000,29000,33000,27000,35000,40000],
          borderColor: '#0d9488',
          backgroundColor: 'rgba(13,148,136,0.08)',
          borderWidth: 2.5,
          pointBackgroundColor: '#0d9488',
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Expenses',
          data: [8000,9500,7800,11000,10200,12800,9500,10800,11500,9200,12000,14000],
          borderColor: '#f43f5e',
          backgroundColor: 'rgba(244,63,94,0.06)',
          borderWidth: 2.5,
          pointBackgroundColor: '#f43f5e',
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.4,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            font: { size: 11, family: 'Inter' },
            usePointStyle: true,
            pointStyleWidth: 8,
            boxHeight: 6,
          },
        },
        tooltip: {
          backgroundColor: '#1e293b',
          titleFont: { size: 12, family: 'Inter' },
          bodyFont: { size: 11, family: 'Inter' },
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: ctx => ` $${ctx.parsed.y.toLocaleString()}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { font: { size: 11, family: 'Inter' }, color: '#94a3b8' },
        },
        y: {
          grid: { color: '#f1f5f9', lineWidth: 1 },
          ticks: {
            font: { size: 11, family: 'Inter' },
            color: '#94a3b8',
            callback: v => '$' + (v / 1000).toFixed(0) + 'k',
          },
        },
      },
    },
  });
});
