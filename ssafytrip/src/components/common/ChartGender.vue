<template>
  <div>
    <h3 class="chart-title">성비</h3>
    <Doughnut :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const props = defineProps({
  male: Number,
  female: Number,
})

const chartData = {
  labels: ['남성', '여성'],
  datasets: [
    {
      data: [props.male || 0, props.female || 0],
      backgroundColor: ['#42A5F5', '#EF5350'],
      hoverOffset: 10,
    },
  ],
}

const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'bottom',
    },
  },
}
</script>
