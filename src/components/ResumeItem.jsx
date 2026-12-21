export default function ResumeItem({
  title,
  period,
  subtitle,
  roles,
  description,
  responsibilities,
  skills,
}) {
  return (
    <li className="timeline-item" data-reveal>
      <p className="timeline-period">{period}</p>
      <div className="timeline-body">
        <h4 className="timeline-title">{title}</h4>
        {subtitle && <p className="timeline-subtitle">{subtitle}</p>}
        {roles && (
          <ul className="timeline-roles">
            {roles.map((role) => (
              <li key={role.name}>
                <span className="role-name">{role.name}</span>
                <span className="role-period">{role.period}</span>
                {role.highlights && (
                  <ul className="role-highlights">
                    {role.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
        {description && <p className="timeline-text">{description}</p>}
        {responsibilities && (
          <ul className="timeline-list">
            {responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {skills && (
          <ul className="tags" aria-label="Skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
