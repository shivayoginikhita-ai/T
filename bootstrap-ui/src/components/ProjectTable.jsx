const projects = [
  { id: 101, name: "Job Portal", owner: "Rahul", status: "Completed" },
  { id: 102, name: "Food App", owner: "Priya", status: "Pending" },
  { id: 103, name: "Quiz App", owner: "Anu", status: "In Progress" }
];

export default function ProjectTable() {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover">
        <thead className="table-primary">
          <tr>
            <th>ID</th>
            <th>Project</th>
            <th>Owner</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {projects.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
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