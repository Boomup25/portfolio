const skillGroups = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "HTML & CSS"] },
  { category: "Backend", items: ["C#", ".NET", "Node.js", "Express", "REST APIs"] },
  { category: "Data", items: ["PostgreSQL", "SQL Server", "Entity Framework"] },
  { category: "Delivery", items: ["Railway", "Docker", "Git", "GitHub Actions"] },
  { category: "Agentic coding", items: ["Codex", "Claude", "MCP", "Parallel development", "Automated QA and review"] },
];

export default function Skills() {
  return (
    <section className="section-wrap skills" id="capabilities" aria-labelledby="skills-title">
      <h2 id="skills-title">Technical skills</h2>
      <dl className="skills__list">
        {skillGroups.map(({ category, items }) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
