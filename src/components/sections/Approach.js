const steps = [
  {
    title: "Understand the problem",
    description:
      "We start with the people using the software, walk through their workflow, and agree on what the first release needs to do.",
  },
  {
    title: "Build in small steps",
    description:
      "I break the work into focused pieces and share progress so you can give feedback while the product takes shape.",
  },
  {
    title: "Ship and hand it over",
    description:
      "I deploy the software and leave your team with the notes they need to keep it running and build on it.",
  },
];

export default function Approach() {
  return (
    <section className="approach" id="approach" aria-labelledby="approach-title" tabIndex={-1}>
      <div className="section-wrap">
        <h2 id="approach-title">My approach</h2>
        <ol className="approach__steps">
          {steps.map(({ title, description }, index) => (
            <li key={title}>
              <span aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
