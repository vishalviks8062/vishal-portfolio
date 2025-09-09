import { Component } from '@angular/core';

interface ContactItem {
  label: 'Email' | 'Phone' | 'LinkedIn' | 'GitHub';
  value: string;
  icon: string;   // bootstrap icon class
  href?: string;  // link to open when clicked
  display?: string; // optional shorter text to show
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  currentYear = new Date().getFullYear();

  email = 'vishal.k.official8062@gmail.com';
  phone = '+91 8789676159';
  linkedin = 'https://www.linkedin.com/in/vishal-kumar-6b026b188/';
  github = 'https://github.com/vishalviks8062';

  items: ContactItem[] = [
    {
      label: 'Email',
      value: 'vishal.k.official8062@gmail.com',
      icon: 'bi-envelope',
      href: `mailto:vishal.k.official8062@gmail.com?subject=Hello%20Vishal%20—%20Opportunity&body=Hi%20Vishal,%0A%0A`,
    },
    {
      label: 'Phone',
      value: '+91 8789676159',
      icon: 'bi-telephone',
      href: 'tel:+918789676159',
    },
    {
      label: 'LinkedIn',
      value: 'https://www.linkedin.com/in/vishal-kumar-6b026b188/',
      display: '/in/vishal-kumar-6b026b188',
      icon: 'bi-linkedin',
      href: 'https://www.linkedin.com/in/vishal-kumar-6b026b188/',
    },
    {
      label: 'GitHub',
      value: 'https://github.com/vishalviks8062',
      display: 'github.com/vishalviks8062',
      icon: 'bi-github',
      href: 'https://github.com/vishalviks8062',
    },
  ];

  get mailTo(): string {
    return `mailto:${this.email}?subject=Hello%20Vishal%20—%20Opportunity&body=Hi%20Vishal,%0A%0A`;
  }
}
