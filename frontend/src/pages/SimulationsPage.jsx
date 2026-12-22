import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Atom, FlaskConical } from "lucide-react";
import Navbar from "../components/Navbar";

/*
 * Each simulation is one self-contained HTML file in public/simulation-files.
 * (That folder must not be called "simulations": nginx would then serve the
 * folder instead of this page at /simulations.)
 */
const SIMULATIONS = [
  {
    id: "titration",
    file: "titration.html",
    title: "Titration",
    subject: "Chemistry",
    desc: "Run an acid–alkali titration in 3D. Find the end point, record concordant titres and work out the unknown concentration.",
    Icon: FlaskConical,
    color: "purple",
  },
  {
    id: "formula-builder",
    file: "formula-builder.html",
    title: "Formula Builder Quiz",
    subject: "Chemistry",
    desc: "Build chemical formulas from element, number and bracket tiles. Ten questions a round.",
    Icon: Atom,
    color: "green",
  },
];

export default function SimulationsPage() {
  const { id } = useParams();
  if (id) {
    const sim = SIMULATIONS.find((s) => s.id === id);
    return sim ? <SimulationView sim={sim} /> : <Navigate to="/simulations" replace />;
  }

  return (
    <div className="page">
      <Navbar />
      <div className="container" style={{ paddingTop: "2.5rem", paddingBottom: "4rem", width: "100%" }}>
        <h2 style={{ marginBottom: "0.5rem" }}>Simulations</h2>
        <p className="text-muted" style={{ marginBottom: "2rem" }}>Practise experiments and skills on your phone or computer.</p>
        <div className="grid-3">
          {SIMULATIONS.map(({ id: simId, title, subject, desc, Icon, color }) => (
            <Link key={simId} to={`/simulations/${simId}`} className="card sim-card">
              <div className="card-body">
                <div className={`feature-icon feature-icon-${color}`}><Icon size={24} /></div>
                <span className="badge badge-primary">{subject}</span>
                <h4>{title}</h4>
                <p className="text-muted">{desc}</p>
                <span className="sim-card-open">Open <ArrowRight size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function SimulationView({ sim }) {
  return (
    <div className="sim-view">
      <header className="sim-view-bar">
        <Link to="/simulations" className="btn btn-outline btn-sm"><ArrowLeft size={14} /> Simulations</Link>
        <span>{sim.title}</span>
      </header>
      <iframe src={`/simulation-files/${sim.file}`} title={sim.title} />
    </div>
  );
}
