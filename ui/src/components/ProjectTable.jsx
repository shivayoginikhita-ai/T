const projects = [
  { id: 101, name: "Job Portal", owner: "Rahul", status: "Completed" },
  { id: 102, name: "Food App", owner: "Priya", status: "In Progress" },
  { id: 103, name: "Quiz App", owner: "Anu", status: "In Review" }
];

export default function ProjectTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[500px] bg-white text-center">
        <thead className="bg-blue-200">
          <tr>
            <th className="p-3">ID</th>
            <th>Project</th>
            <th>Owner</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {projects.map(p => (
            <tr key={p.id} className="border-b hover:bg-gray-100">
              <td className="p-3">{p.id}</td>
              <td>{p.name}</td>
              <td>{p.owner}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
