import { useState } from "react";
import StatCard from "./components/StatCard";
import ProjectTable from "./components/ProjectTable";

export default function App() {
  const [menu, setMenu] = useState(false);

  return (
    <div className="bg-light min-vh-100">

      <header className="bg-primary text-white p-3">
        <h2>Student Dashboard</h2>

        <button className="btn btn-light d-md-none"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}>
          {menu ? "Close" : "Menu"}
        </button>

        <nav className={`${menu ? "d-block" : "d-none"} d-md-block`}>
          <a href="#overview" className="text-white me-3">Overview</a>
          <a href="#projects" className="text-white">Projects</a>
        </nav>
      </header>

      <main className="container mt-4">
        <h2 id="overview">Project Overview</h2>

        <div className="row g-3">

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard label="Active Projects" value="20"
              change="+5%" accent="text-success" />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard label="Teams" value="10"
              change="+2 Teams" accent="text-primary" />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard label="In Review" value="5"
              change="Pending" accent="text-warning" />
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <StatCard label="Completed" value="15"
              change="+10%" accent="text-success" />
          </div>

        </div>

        <h3 id="projects" className="mt-4">Recent Projects</h3>

        <button className="btn btn-primary mb-3">
          Export Report
        </button>

        <ProjectTable />
      </main>
    </div>
  );
}