const services = [
  {
    title: "Build a web application",
    description:
      "I turn a product idea or a manual process into a working app. I build the interface, application logic, and database, then deploy it.",
  },
  {
    title: "Move a product forward",
    description:
      "I work alongside your team to ship a feature, connect an API, or take on a defined part of an existing product.",
  },
  {
    title: "Improve a workflow",
    description:
      "I build tools for the work your team repeats, from tracking and reporting to handling client requests.",
  },
];

export default function Services() {
  return (
    <section className="section-wrap services" id="services" aria-labelledby="services-title" tabIndex={-1}>
      <h2 id="services-title">Services</h2>
      <div className="services__list">
        {services.map(({ title, description }) => (
          <div className="service" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
