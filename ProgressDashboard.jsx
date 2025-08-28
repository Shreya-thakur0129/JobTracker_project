import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";
Chart.register(BarElement,CategoryScale,LinearScale,Tooltip,Legend);

export default function ProgressDashboard({stats}) {
  const labels = Object.keys(stats);
  const data = {
    labels,
    datasets:[{ label:"Applications", data:labels.map(k=>stats[k]||0) }]
  };
  return (
    <section className="card">
      <h2 style={{marginTop:0}}>Progress Overview</h2>
      <Bar data={data} options={{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}} />
    </section>
  );
}
