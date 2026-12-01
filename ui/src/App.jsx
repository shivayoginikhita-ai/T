import { useState } from "react";
import StatCard from "./components/StatCard";
import ProjectTable from "./components/ProjectTable";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-blue-900 text-white p-4">
        <div className="flex justify-between">
          <h1 className="text-xl font-bold">Student Dashboard</h1>

          <button className="md:hidden"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        <nav className={`${menuOpen ? "block" : "hidden"} md:block mt-2`}>
          <a href="#overview" className="mr-4 hover:text-yellow-300 focus:outline-2">
            Overview
          </a>
          <a href="#projects" className="hover:text-yellow-300 focus:outline-2">
            Projects
          </a>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto p-5">

        <h1 id="overview" className="text-2xl font-bold mb-4">
          Project Overview
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          <StatCard label="Active Projects" value="20"
            change="+5%" accent="text-green-600" />

          <StatCard label="Teams" value="10"
            change="+2 Teams" accent="text-blue-600" />

          <StatCard label="In Review" value="5"
            change="Pending" accent="text-orange-600" />

          <StatCard label="Completed" value="15"
            change="+10%" accent="text-green-600" />

        </div>

        <div id="projects" className="mt-8">
          <h2 className="text-xl font-bold mb-3">Recent Projects</h2>

          <button className="bg-blue-600 text-white p-2 rounded mb-3 hover:bg-blue-800 focus:outline-2">
            Export Report
          </button>

          <ProjectTable />
        </div>

      </main>
    </div>
  );
}