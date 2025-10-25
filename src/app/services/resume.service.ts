import { Injectable } from '@angular/core';
import { Resume } from   '../models/resume.model';// '../models/resume.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeService {
  public data: Resume = {
    name: 'Soumyajit Chand',
    title: 'Senior Full-Stack Software Developer',
    location: "Samartha's Diamond View, Hyderabad",
    phone: '+91-9493332285',
    email: 'chand.soumyajit@gmail.com',
    linkedin: 'https://www.linkedin.com/in/schand12345/',
    github: 'https://github.com/schand12345',
    summary: `A highly skilled Full Stack Software Developer with over 13.5 years of experience in designing, developing, and optimizing both web and desktop applications across Supply Chain Management, Learning Management Platforms (LMS), and Cybersecurity. Experienced across SDLC with expertise in .NET Core, React, Microservices, and Cloud (Azure).`,
    services: [
      { title: 'Web & API Development', desc: 'ASP.NET Core APIs, Microservices, performance optimization, SQL Server', icon: '🌐' },
      { title: 'Identity & Security', desc: 'SSO, MFA, OAuth2, OpenID Connect, SCIM, CyberArk PAM integrations', icon: '🔒' },
      { title: 'Cloud & DevOps', desc: 'Azure (AKS, API Management), Docker, Kubernetes, CI/CD', icon: '☁️' },
      { title: 'Architecture & Design', desc: 'HLD/LLD, distributed systems, caching, scaling', icon: '🧩' }
    ],
    experiences: [
      {
        role: 'Senior Full Stack Developer',
        company: 'CyberArk',
        period: 'Mar 2021 – Present',
        location: 'Hyderabad, Telangana',
        bullets: [
          'CyberArk’s IAM unifies all the essential services of identity and access management. With CyberArk’s IAM platform, Any organization can simplify access management with Single-Sign-On, protect user credentials and devices with multi-factor authentication and automate on-boarding and off-boarding processes. This secures access everywhere by verifying the user and devices. This solution ensures the right individuals have the right access to the right IT resources for the right reason, at the right time.',
          'Architected and developed enterprise-grade web applications using ASP.NET Core, React, and SQL Server.',
          'Implemented SSO and Multi-Factor Authentication in IAM platform; automated onboarding via SCIM.',
          'Integrated IGA solutions such as SailPoint with CyberArk IAM.',
          'Reduced latency of fetching PAM/IAM objects by 65% using caching strategies.',
          'Implemented index and query optimisation techniques to enhance API performance by 30%.'
        ]
      },
      {
        role: 'Senior Software Developer',
        company: 'UWorld',
        period: 'Mar 2020 – Mar 2021',
        location: 'Hyderabad, Telangana',
        bullets: [
          'LearningPlatform is a learning application which is used by the users to create a test and prepare for the medical exams. Students can practice a test. There are other users like faculty, district admin. District admin can configure the schools, classes, students and assign the licenses to the schools. Each school has classes. Each class has a lead faculty who can teach a course. Faculty can schedule a unit test and release to students.',
          'Developed multimedia-rich training content for LMS increasing engagement by 35%.',
          'Deployed microservices to AKS and used Azure services for production readiness.'
        ]
      },
      {
        role: 'Software Engineer Intermediate',
        company: 'Blue Yonder (BY)',
        period: 'Jan 2017 – Mar 2020',
        location: 'Hyderabad, Telangana',
        bullets: [
          'An enterprise store operation project based on supply chain management. The management of the flow of goods and services involves the movement and storage of raw materials, work-in-process inventory, and of finished goods from point of origin to point of consumption. It is based on supplier and retail management. Allows users to configure own business unit, supplier, item and retail items. User (Store Manager) can sell, receive, and order an item based on the goods available in the store.  Automatically update the store after a sell, receive or order has been placed.',
          'Worked on Enterprise Store Operations (ESO): order/item management modules.',
          'Applied caching (Redis/Memcached) and CDNs to improve API response times by ~30%.',
          'Implemented JWT-based authentication across microservices.'
        ]
      },
      {
        role: 'Software Engineer',
        company: 'AVEVA Software Solutions',
        period: 'Jan 2015 – Dec 2016',
        location: 'Hyderabad, Telangana',
        bullets: [
          'Global provides concurrent, distributed 3D plant design with central project administration, it allows for flexibility with control, and offers fast performance and is tolerant of communication faults. Global significantly improves project manageability whilst reducing cost, risk and timescales.',
          'A component of the AVEVA Plant Design Suite, Global expands the capabilities of companies involved in multi- location or distributed project execution using AVEVA\'s leading PDMS systems. Global enables the effective sharing of the design information with other offices, subcontractors, vendors etc. whilst retaining project and system control.', 
          'Implemented WCF-based distributed components for multi-location deployments.'
        ]
      },
      {
        role: 'Software Engineer',
        company: 'Zen Technologies Ltd.',
        period: 'Jan 2012 – Dec 2014',
        location: 'Hyderabad, Telangana',
        bullets: [
          'There are two forces BLUE and RED(foe) forces took part in the War Gaming System. A HICON (High-level Controller) is set up the initial parameters like Terrain, Environment, Weather conditions, Orbat allocation and Initial game time before starting the game remotely. The local system is connected with different live simulators (Tactical Simulator, 81MM Mortar and T90 Tank Simulator).',
          'Developed war-gaming solutions using OGRE engine; designed HLD/LLD.'
        ]
      }
    ],
    skills: [
      'C#', 'ASP.NET Core', 'React', 'Angular', 'TypeScript', 'SQL Server',
      'Azure', 'Docker', 'Kubernetes', 'Microservices', 'OAuth2/OpenID', 'SCIM', 'Redis'
    ],
    projects: [
      
      { name: 'CyberArk IAM Platform', desc: 'CyberArk’s IAM unifies all the essential services of identity and access management. With CyberArk’s IAM platform, Any organization can simplify access management with Single-Sign-On, protect user credentials and devices with multi-factor authentication and automate on-boarding and off-boarding processes. This secures access everywhere by verifying the user and devices. This solution ensures the right individuals have the right access to the right IT resources for the right reason, at the right time.',
        tech: ["React Js",
          "Type Script",
          "Ext Js",
          "JavaScript",
          "C#.Net",
          "Web API",
          "ASP.Net Core",
          "Python",
          "Azure Cloud",
          "Kubernetes",
          "SQL Server",
          "PostgreSQL"] },
       

      { name: 'LMS (UWorld)', desc: 'LearningPlatform is a learning application which is used by the users to create a test and prepare for the medical exams. Students can practice a test. There are other users like faculty, district admin. District admin can configure the schools, classes, students and assign the licenses to the schools. Each school has classes. Each class has a lead faculty who can teach a course. Faculty can schedule a unit test and release to students.', 
        tech:  ["Angular",
          "Type Script",
          "JavaScript",
          "C#.Net",
          "Web API",
          "ASP.Net Core",
          "Azure Cloud",
          "Docker",
          "SQL Server"]},
      { name: 'ESO (Blue Yonder)', desc: 'An enterprise store operation project based on supply chain management. The management of the flow of goods and services involves the movement and storage of raw materials, work-in-process inventory, and of finished goods from point of origin to point of consumption. It is based on supplier and retail management. Allows users to configure own business unit, supplier, item and retail items. User (Store Manager) can sell, receive, and order an item based on the goods available in the store.  Automatically update the store after a sell, receive or order has been placed.',
        tech: ['C#', 'SQL Server', "C#.Net",
          "Web API",
          "ASP.Net Core"] },
      { name: 'Global Product (AVEVA)', desc: 'Global provides concurrent, distributed 3D plant design with central project administration, it allows for flexibility with control, and offers fast performance and is tolerant of communication faults. Global significantly improves project manageability whilst reducing cost, risk and timescales.',
        tech: ['Angular', '.NET Core', 'WEB API'] },

      { name: 'SimFire (Zen technologies Ltd)', desc: 'There are two forces BLUE and RED(foe) forces took part in the War Gaming System. A HICON (High-level Controller) is set up the initial parameters like Terrain, Environment, Weather conditions, Orbat allocation and Initial game time before starting the game remotely. The local system is connected with different live simulators (Tactical Simulator, 81MM Mortar and T90 Tank Simulator).',
        tech: ['WEB API', '.NET Framework', 'C#.NET'] }

    ],
    education: [
      { school: 'University of Hyderabad', degree: 'Master of Computer Application (MCA)', period: 'Jul 2009 – May 2012', details: 'Relevant coursework: OOP, DS, Algorithms, DB, AI/ML' }
    ],
    awards: [
      'MCA 2nd rank in OJEE entrance',
      'Certified by IBM for TGMC project',
      'Microsoft Certified C# developer'
    ]
  };

  getResume() {
    return this.data;
  }
}
