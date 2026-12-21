// Kept in line with the LinkedIn profile (linkedin.com/in/arafdy).
// An entry has either `subtitle` (one role) or `roles` (a progression,
// newest first; a role can list its own `highlights`, shown under its
// title). `skills` renders as tags.

export const experience = [
  {
    title: 'Accenture',
    period: 'Nov 2021 – Present',
    roles: [
      {
        name: 'DevOps/SRE Engineer (Business & Integration Senior Arch Analyst)',
        period: 'Dec 2026 – Present',
        highlights: [
          'Assessing the migration of databases from Oracle to EDB Postgres, cutting license costs by 90%.',
        ],
      },
      {
        name: 'DevOps/SRE Engineer (Business & Integration Arch Analyst)',
        period: 'Nov 2021 – Dec 2026',
      },
    ],
    description:
      'Site reliability and DevOps engineering for enterprise clients, with a focus on cloud migration, platform modernization, and production stability.',
    responsibilities: [
      'Migrated client infrastructure from on-premises to the cloud with minimal disruption, improving scalability and reliability.',
      'Deployed and operate core platform infrastructure (Kubernetes clusters, Redis caching, and Kong API Gateway), improving deployment efficiency and system resilience.',
      'Drive platform modernization across the stack: revamped API gateways, upgraded messaging protocols, and implemented data caching and storage solutions that boosted performance.',
      'Rapidly root-cause production incidents, reducing downtime and client impact while keeping all production environments stable.',
      'Track and analyze incidents and enhancements to surface recurring issues and performance trends, driving proactive fixes and continuous improvement.',
      'Turn log data into interactive Grafana dashboards, giving teams real-time visibility into system behavior for faster decisions.',
    ],
    skills: [
      'AWS',
      'Amazon EKS',
      'Kubernetes',
      'OpenShift',
      'Kong API Gateway',
      'Redis',
      'EDB Postgres',
      'Oracle',
      'Grafana',
      'Jenkins',
      'GitLab',
      'CI/CD',
    ],
  },
  {
    title: 'Smartcart Technology',
    period: 'May 2021 – Sep 2021',
    subtitle: 'IoT Developer',
    description: "Built the hardware and firmware behind Smartcart's IoT devices.",
    responsibilities: [
      'Designed a new version of the device that cut production costs by 40% while performing just as well as the one it replaced.',
      'Rewrote the device backend and firmware around modern communication protocols, noticeably reducing data-transfer latency without compromising data integrity.',
      'Optimized the embedded code for 32-bit microcontrollers to get more performance and responsiveness out of the same hardware.',
    ],
  },
  {
    title: 'PT Duo Multi Solusindo',
    period: 'Jul 2019 – Feb 2020',
    subtitle: 'Renewable Energy Field Engineer Intern',
    description: 'Field engineering internship focused on solar power systems.',
    responsibilities: [
      'Designed and installed solar power systems end to end, from system sizing and efficiency planning to integration with existing electrical infrastructure.',
      'Built a low-cost, real-time monitoring system with a Raspberry Pi and the Modbus protocol, so electrical and industrial equipment could be checked remotely instead of on site.',
      'Took measurements from live electrical systems in the field and turned the data into performance metrics and practical recommendations.',
    ],
  },
  {
    title: 'SMAN 59 Jakarta',
    period: 'Oct 2017 – Dec 2019',
    subtitle: 'Robotics Trainer',
    description:
      'Taught robotics to high school students, from the basics of electronics to building and programming their own hardware. Ran hands-on, project-based classes that pushed students to tinker, experiment, and figure out why something broke, not just follow instructions.',
  },
];

export const certifications = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    date: 'Sep 2025',
  },
  {
    name: 'AWS Well-Architected Proficient',
    issuer: 'Amazon Web Services',
    date: 'Sep 2025',
  },
  {
    name: 'OpenShift Developer II: Building and Deploying Cloud-native Applications (DO288)',
    issuer: 'Red Hat',
    date: 'Jun 2024',
  },
  {
    name: 'OpenShift Development I: Introduction to Containers with Podman (DO188)',
    issuer: 'Red Hat',
    date: 'May 2024',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Apr 2023',
  },
];

export const education = [
  {
    title: 'BINUS University',
    period: '2016 – 2020',
    subtitle: "Bachelor's degree, Computer Engineering",
    description:
      'Specialized in Intelligent Embedded Systems, with coursework in microcontroller programming, IoT systems, and machine learning.',
  },
];

export const activities = [
  {
    title: 'XL Axiata',
    period: 'Sep 2019',
    subtitle: 'Technical Mentor',
    description:
      'Delivered a hands-on workshop on MQTT integration with the XL IoT platform for participants in the XL Business Solutions program.',
  },
  {
    title: 'CEAFO 2017, BINUS University',
    period: 'Sep 2017',
    subtitle: 'Technical Mentor',
    description:
      'Mentored high school students in IoT fundamentals at the annual CEAFO event organized by HIMTEK (Computer Engineering Student Association), covering Arduino programming and sensor integration.',
  },
  {
    title: 'Indonesia Robotic Olympiad',
    period: '2015',
    subtitle: 'Competitor, 2nd Place',
    description: 'Achieved 2nd place in the high school category at IRO 2015, organized by Mikrobot.',
  },
];
