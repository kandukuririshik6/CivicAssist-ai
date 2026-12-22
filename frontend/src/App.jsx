function App() {
  const services = [
    {
      name: "Frontend",
      stack: "React + Vite",
      endpoint: "http://localhost:5173",
    },
    {
      name: "Main Backend",
      stack: "Node.js + Express",
      endpoint: "GET /api/health",
    },
    {
      name: "AI Service",
      stack: "Python 3.13 + FastAPI",
      endpoint: "GET /health",
    },
    {
      name: "Database (Planned)",
      stack: "Supabase + pgvector",
      endpoint: "Phase 2+",
    },
  ];

  return (
    <main className="page">
      <section className="card" aria-labelledby="project-title">
        <span className="badge">Phase 1 &middot; Foundation Setup</span>
        <h1 id="project-title">CivicAssist AI</h1>
        <p className="subtitle">
          A multilingual, voice-assisted AI platform for government scheme
          guidance and smart form assistance.
        </p>

        <h2 className="section-title">Project Architecture</h2>
        <div className="services">
          {services.map((service) => (
            <article className="service-item" key={service.name}>
              <h3>{service.name}</h3>
              <p>{service.stack}</p>
              <code>{service.endpoint}</code>
            </article>
          ))}
        </div>

        <p className="note">
          This welcome page confirms the Phase 1 workspace setup. AI workflows,
          voice assistance, and database connections will be added in upcoming
          phases.
        </p>
      </section>
    </main>
  );
}

export default App;
