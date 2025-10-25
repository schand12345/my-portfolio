import { Injectable } from '@angular/core';
import { Resume } from '../models/resume.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeService {
  private data: Resume = {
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
          'Implemented WCF-based distributed components for multi-location deployments.'
        ]
      },
      {
        role: 'Software Engineer',
        company: 'Zen Technologies Ltd.',
        period: 'Jan 2012 – Dec 2014',
        location: 'Hyderabad, Telangana',
        bullets: [
          'Developed war-gaming solutions using OGRE engine; designed HLD/LLD.'
        ]
      }
    ],
    skills: [
      'C#', 'ASP.NET Core', 'React', 'Angular', 'TypeScript', 'SQL Server',
      'Azure', 'Docker', 'Kubernetes', 'Microservices', 'OAuth2/OpenID', 'SCIM', 'Redis'
    ],
    projects: [
      { name: 'CyberArk IAM Platform', desc: 'Identity and Access Management: SSO, MFA, SCIM, PAM integrations, microservices.', tech: ['C#', 'ASP.NET Core', 'React', 'Azure'] },
      { name: 'LMS (UWorld)', desc: 'Learning platform for students: tests, role-based access, multimedia content.', tech: ['Angular', '.NET Core', 'AKS'] },
      { name: 'ESO (Blue Yonder)', desc: 'Supply chain store operations: order/item/food management.', tech: ['C#', 'SQL Server', 'Caching'] }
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
