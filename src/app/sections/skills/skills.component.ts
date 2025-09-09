import { Component } from '@angular/core';

type SkillCard = {
  key: string;        // for color theme
  letter: string;     // badge letter
  title: string;
  items: string[];
};

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
})
export class SkillsComponent {
  subtitle =
    'A comprehensive toolkit built over years of experience, constantly evolving with the latest technologies and best practices.';

  cardsRow1: SkillCard[] = [
    {
      key: 'blue',
      letter: 'B',
      title: 'Backend & Systems',
      items: ['Java', 'Spring Boot', 'Python', 'Microservices', 'PL/SQL', 'Kafka'],
    },
    {
      key: 'green',
      letter: 'A',
      title: 'AI / ML',
      items: ['LLMs', 'LangChain', 'PyTorch', 'RAG', 'OpenAI', 'Cohere'],
    },
    {
      key: 'purple',
      letter: 'F',
      title: 'Frontend',
      items: ['Angular', 'React', 'JavaScript', 'TypeScript', 'jQuery'],
    },
  ];

  cardsRow2: SkillCard[] = [
    {
      key: 'orange',
      letter: 'C',
      title: 'Cloud & DevOps',
      items: ['Oracle Cloud', 'AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    },
    {
      key: 'red',
      letter: 'D',
      title: 'Databases',
      items: ['MongoDB', 'NoSQL', 'Oracle Database'],
    },
    {
      key: 'teal',
      letter: 'T',
      title: 'Tools & Others',
      items: ['Git', 'NGINX', 'Unit Testing', 'RabbitMQ'],
    },
  ];
}
