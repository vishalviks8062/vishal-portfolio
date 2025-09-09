import { Component } from '@angular/core';

type Tone = 'amber' | 'green' | 'blue' | 'purple' | 'teal';

interface AchItem {
  title: string;
  subtitle: string;
  tone: Tone;
}

@Component({
  selector: 'app-achievements',
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.scss'],
})
export class AchievementsComponent {
  items: AchItem[] = [
    {
      title: 'Oracle Excellence Award',
      subtitle: 'For contributions to internal platform development',
      tone: 'amber',
    },
    {
      title: 'Top 5% in IIT Coding Challenge',
      subtitle: 'IIT Guwahati Departmental Competition',
      tone: 'green',
    },
    {
      title: 'All India Rank 47',
      subtitle: 'Fiitjee Talent Reward Exam (2017)',
      tone: 'blue',
    },
    // ✅ new items you asked for:
    {
      title: 'Cleared JEE (IIT-JEE)',
      subtitle: 'Earned the tag of IITian',
      tone: 'purple',
    },
    {
      title: '1st Position in Physics',
      subtitle: 'VAIGYANIKA-2015 (All-India science competition)',
      tone: 'teal',
    },
  ];
}
