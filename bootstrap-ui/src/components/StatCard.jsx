export default function StatCard({ label, value, change, accent }) {
  return (
    <div className="card p-3 shadow">
      <p>{label}</p>
      <h2>{value}</h2>
      <span className={accent}>{change}</span>
    </div>
  );
}