import { Component } from '@angular/core';

interface CertItem {
  title: string;
  provider: string;
  url: string;
}

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
})
export class EducationComponent {
  // Left card content
  degree = 'Bachelor of Technology';
  institute = 'Indian Institute of Technology, Guwahati';
  instituteUrl = 'https://www.iitg.ac.in/';
  period = 'July 2018 – June 2022';
  major = 'Electronics and Communication Engineering';
  minor = 'Computer Science Engineering';
  cgpa = '8.74/10.0';

  // IITG affiliated (chips)
  relevantCourses = [
    'Computer Networks',
    'Operating System',
    'Machine Learning and Pattern Recognition',
    'Computer Vision',
    'Data Structures and Algorithms',
    'Internet Of Things',
  ];

  // Scrollable certifications list
  certs: CertItem[] = [
    {
      title: 'Deep Learning with PyTorch: Image Segmentation',
      provider: 'Coursera',
      url: 'https://www.coursera.org/account/accomplishments/verify/K8ZKAUGNQJ77',
    },
    {
      title: 'Oracle Cloud Infrastructure',
      provider: 'Oracle',
      url: 'https://drive.google.com/file/d/1CDg6-08tBEEDttxSVBCdJwg3bEs1Zxhl/view',
    },
    {
      title: 'Applied Text Mining in Python',
      provider: 'Coursera',
      url: 'https://www.coursera.org/account/accomplishments/certificate/WNMD4X4GERJK',
    },
    {
      title: 'Applied Machine Learning in Python',
      provider: 'Coursera',
      url: 'https://www.coursera.org/account/accomplishments/certificate/BW3F2EAW8W32',
    },
    {
      title: 'Oracle Application Express',
      provider: 'Oracle',
      url: 'https://drive.google.com/file/d/1_L7mmTv3e_OOqtIMa-CFoBBp7eHGA7Zt/view',
    },
    {
      title: 'Oracle Database 19c: Administration',
      provider: 'Oracle',
      url: 'https://drive.google.com/file/d/1y7CXgaV2h9GmWU2WFiMe86UW8F2uNDbS/view',
    },
    {
      title: 'PL/SQL',
      provider: 'Oracle',
      url: 'https://drive.google.com/file/d/16sIgNK0zosIXVSXVGf5hOBwGtyWM65u3/view',
    },
    {
      title: 'Introduction to Data Science in Python',
      provider: 'Coursera',
      url: 'https://www.coursera.org/account/accomplishments/certificate/U6NHLRFKJHXS',
    },
    {
      title: 'PyTorch for Deep Learning with Python Bootcamp',
      provider: 'Udemy',
      url: 'https://www.udemy.com/certificate/UC-895acede-c66b-443e-9599-1c7664e2dd38/',
    },
  ];
}
