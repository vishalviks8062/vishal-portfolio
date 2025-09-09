import { Component } from '@angular/core';

type ExpItem = {
  title: string;
  company: string;
  companyUrl?: string;
  period: string;
  summary: string;
};

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
})
export class ExperienceComponent {
  // You can adjust titles later; I matched your mock for now.
  items: ExpItem[] = [
    {
      title: 'Senior Software Engineer (IC3)',
      company: 'Oracle',
      companyUrl: 'https://www.oracle.com/',
      period: '09/2024 – Current',
      summary:
        'Designed and delivered Autonomous Database Select AI, enabling natural language queries. Architected scalable microservices-based retrieval pipeline on Docker & Kubernetes, integrating Kafka for real-time auditing and contributing to $1.1B in quarterly revenue.',
    },
    {
      title: 'Software Engineer (IC2)',
      company: 'Oracle',
      companyUrl: 'https://www.oracle.com/',
      period: '06/2022 – 08/2024',
      summary:
        'Built and deployed AI-powered RAG platform (ADB-S Assistant) saving 40+ engineering hours weekly. Developed automation frameworks and regression management platform, boosting test efficiency by 40%.',
    },
    {
      title: 'Software Engineer, Intern',
      company: 'Autonise.ai',
      companyUrl: 'https://autonise.ai/',
      period: '05/2021 – 07/2021',
      summary:
        'Built Quick Draw Recognizer, a CNN-based web app using Angular. Deployed on AWS EC2 with NGINX, enabling real-time global access and reliable performance.',
    },
  ];
}
