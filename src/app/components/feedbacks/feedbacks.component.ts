import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Feedback = {
  from: string; 
  title: string;   
  text: string;     
};

@Component({
  selector: 'app-feedbacks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feedbacks.component.html',
  styleUrls: ['./feedbacks.component.scss'],
})
export class FeedbacksComponent {
  feedbacks: Feedback[] = [
    {
      from: 'ANA Silva - Gestora na Tech Solutions',
      title: 'Colaboração',
      text: 'dhyahuhduahudhuhdu',
    },
    {
      from: 'Tech Lead',
      title: 'Evolução técnica',
      text: 'syashyauhyahydyad',
    },
  ];
}
