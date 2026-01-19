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
      from: 'Wendel Cutrim -  Desenvolvedor Full Stack',
      title: 'Colaboração',
      text: 'Você é uma pessoa muito inteligente, dedicada, aprende rápido, sempre está praticando e se atualizando sobre as tecnologias que você trabalha e tem um grande conhecimento dos processos do banco. ' +
        'Um ponto de melhoria seria você ter uma noção básica do backend e infra (caso não queira ser fullstack) pra você conseguir expandir mais o seu conhecimento sobre o E2E dos produtos e ter autonomia pra conseguir analisar os logs e identificar onde ocorreu a falha. ' +
        'Atualmente você consegue fazer essa análise do lado do front, mas se você expandir o seu conhecimento e conseguir entender o E2E, vai ser muito bom pra você profissionalmente, porque você vai ter autonomia sobre os produtos que você atua e, caso você não queira ser fullstack, você vai ter autoridade para identificar o erro e cobrar o backend para que eles atuem na correção do erro caso seja do lado deles ou infra.'
    },
    {
      from: 'Tech Lead',
      title: 'Evolução técnica',
      text: 'syashyauhyahydyad',
    },
  ];
}
