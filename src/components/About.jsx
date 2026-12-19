import SectionTitle from './SectionTitle';

const facts = [
  {
    label: 'Currently',
    value: 'DevOps/SRE Engineer at Accenture (Business & Integration Senior Arch Analyst)',
  },
  { label: 'Focus', value: 'Cloud migration, platform modernization, production stability' },
  { label: 'Stack', value: 'AWS, Kubernetes, OpenShift, Kong, Redis, EDB Postgres, Grafana, CI/CD' },
  { label: 'Certified', value: 'AWS Solutions Architect – Associate' },
  { label: 'Education', value: 'Computer Engineering, BINUS University' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle index="01" title="About" />

        <div className="about-grid">
          <div className="about-text" data-reveal>
            <p className="about-lead">DevOps/SRE Engineer &amp; AWS Certified Solutions Architect</p>
            <p>
              I am a Computer Engineering graduate from BINUS University, specializing in
              Intelligent Embedded Systems. With a strong foundation in both hardware and
              software design, I am passionate about building smart systems that bridge the
              gap between the physical and digital worlds. I firmly believe that artificial
              intelligence and embedded technologies will continue to transform industries
              and improve everyday life.
            </p>
            <p>
              Today I work as a DevOps/SRE Engineer at Accenture in Jakarta, at the Business
              &amp; Integration Senior Arch Analyst level. I help enterprise clients move from
              on-premises infrastructure to the cloud, assess and migrate databases from Oracle to EDB
              Postgres (cutting license costs by 90%), modernize their platforms with
              Kubernetes, OpenShift, Kong API Gateway and Redis, and keep production stable
              through fast incident response and clear observability. I hold the AWS Certified
              Solutions Architect – Associate certification and have completed Red Hat&apos;s
              OpenShift developer training.
            </p>
          </div>

          <dl className="facts" data-reveal style={{ '--reveal-delay': '100ms' }}>
            {facts.map(({ label, value }) => (
              <div key={label} className="fact">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
