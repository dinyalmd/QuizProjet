import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent,
         IonProgressBar, IonButton, IonBadge,
         IonList, IonItem, IonLabel } from '@ionic/angular/standalone';
import { QuizService, Question } from '../services/quiz';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, IonHeader, IonToolbar, IonTitle,
            IonContent, IonProgressBar, IonButton, IonBadge,
            IonList, IonItem, IonLabel],
})
export class QuizPage implements OnInit {
  questions: Question[] = [];
  index = 0;
  score = 0;
  selected: number | null = null;
  repondu = false;

  constructor(private quizService: QuizService, private router: Router) {}

  ngOnInit() {
    this.questions = this.quizService.getQuestions();
  }

  get question(): Question {
    return this.questions[this.index];
  }

  get progression(): number {
    return this.index / this.questions.length;
  }

  choisir(i: number) {
    if (this.repondu) return;
    this.selected = i;
    this.repondu = true;
    if (i === this.question.reponse) {
      this.score++;
    }
  }

  getCouleur(i: number): string {
    if (!this.repondu) return '';
    if (i === this.question.reponse) return 'success';
    if (i === this.selected) return 'danger';
    return '';
  }

  suivant() {
    this.index++;
    this.selected = null;
    this.repondu = false;
    if (this.index >= this.questions.length) {
      this.router.navigate(['/result'], {
        state: { score: this.score, total: this.questions.length }
      });
    }
  }
}