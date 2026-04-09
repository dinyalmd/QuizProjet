import { Injectable } from '@angular/core';

export interface Question {
  texte: string;
  options: string[];
  reponse: number;
}

@Injectable({ providedIn: 'root' })
export class QuizService {

  questions: Question[] = [
    { texte: "Quelle est la capitale de la France ?",
      options: ["Lyon", "Marseille", "Paris", "Bordeaux"], reponse: 2 },
    { texte: "Combien de continents y a-t-il sur Terre ?",
      options: ["5", "6", "7", "8"], reponse: 2 },
    { texte: "Quel est le plus grand océan du monde ?",
      options: ["Atlantique", "Indien", "Arctique", "Pacifique"], reponse: 3 },
    { texte: "Qui a peint la Joconde ?",
      options: ["Michel-Ange", "Léonard de Vinci", "Raphaël", "Picasso"], reponse: 1 },
    { texte: "En quelle année a commencé la Première Guerre mondiale ?",
      options: ["1904", "1914", "1918", "1939"], reponse: 1 },
    { texte: "Quel organe pompe le sang dans notre corps ?",
      options: ["Le foie", "Les poumons", "Le cœur", "Les reins"], reponse: 2 },
    { texte: "Quelle planète est la plus proche du Soleil ?",
      options: ["Vénus", "Mars", "Terre", "Mercure"], reponse: 3 },
    { texte: "Dans quel pays se trouve la Grande Muraille ?",
      options: ["Japon", "Inde", "Chine", "Corée"], reponse: 2 },
  ];

  getQuestions(): Question[] {
    return this.questions;
  }

  getTotal(): number {
    return this.questions.length;
  }
}