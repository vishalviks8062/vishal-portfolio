import { Component } from '@angular/core';

type Badge = 'blue' | 'green' | 'purple' | 'orange';

interface ProjectLink {
  code?: string;       // GitHub or repo
  demo?: string;       // live demo
  youtube?: string;    // video demo
  external?: string;   // any external page
  oracle?: boolean;    // render an "Oracle Project" button (no link)
}

interface Project {
  title: string;
  desc: string;
  tags: string[];
  badgeText?: string;
  badgeTone?: Badge;
  links?: ProjectLink;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
})
export class ProjectsComponent {
  sectionTitle = 'Featured Projects';

  projects: Project[] = [
    {
      title: 'E-Commerce Microservices Platform',
      desc: `Built a full-stack e-commerce app with Flask microservices + Angular frontend, containerized on Docker for scalability. Implemented JWT-secured services with RabbitMQ for async communication.`,
      tags: ['Flask', 'Angular', 'Docker', 'RabbitMQ', 'JWT'],
      badgeText: '2024',
      badgeTone: 'blue',
      links: {
        // replace with the exact repo when ready
        code: 'https://github.com/vishalviks8062?tab=repositories',
        demo: '#'
      }
    },
    {
      title: 'IoT Solar Power Monitoring System',
      desc: `Designed IoT-enabled system using Arduino, NodeMCU, and sensors with Blynk app for real-time solar panel performance monitoring and automatic fault detection alerts.`,
      tags: ['Arduino', 'NodeMCU', 'IoT', 'Blynk', 'Wi-Fi'],
      badgeText: 'Featured',
      badgeTone: 'green',
      links: {
        youtube: 'https://www.youtube.com/watch?v=li5EzPpvxTk',
        code: 'https://github.com/vishalviks8062?tab=repositories'
      }
    },
    {
      title: 'Quick Draw Recognizer',
      desc: `CNN-based web application using Angular where users draw on canvas and the model predicts the image. Deployed on AWS EC2 with NGINX for global accessibility.`,
      tags: ['CNN', 'Angular', 'AWS EC2', 'NGINX', 'Machine Learning'],
      badgeText: 'ML',
      badgeTone: 'purple',
      links: {
        code: 'https://github.com/vishalviks8062?tab=repositories',
        demo: '#'
      }
    },
    {
      title: 'Autonomous Database Select AI',
      desc: `Developed natural-language-to-SQL conversion system at Oracle, enabling customers to query databases using natural language. Integrated multiple LLM providers with context-aware query generation.`,
      tags: ['LLMs', 'OpenAI', 'Microservices', 'Kubernetes', 'Kafka'],
      badgeText: 'Enterprise',
      badgeTone: 'orange',
      links: {
        oracle: true // keeps a neutral button (no link) like your mock
      }
    }
  ];
}
