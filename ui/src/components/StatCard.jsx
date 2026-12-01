export default function StatCard({ label, value, change, accent }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <p>{label}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
      <span className={accent}>{change}</span>
    </div>
  );
}