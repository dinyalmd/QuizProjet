import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-result',
  templateUrl: './result.page.html',
  styleUrls: ['./result.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, IonContent, IonButton],
})
export class ResultPage implements OnInit {
  score = 0;
  total = 0;
  pourcentage = 0;
  message = '';
  emoji = '';

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as { score: number; total: number };
    if (state) {
      this.score = state.score;
      this.total = state.total;
    }
  }

  ngOnInit() {
    this.pourcentage = Math.round((this.score / this.total) * 100);

    if (this.pourcentage >= 80) {
      this.message = 'Excellent ! Tu es un champion !';
      this.emoji = '🏆';
    } else if (this.pourcentage >= 50) {
      this.message = 'Bien joué ! Continue comme ça !';
      this.emoji = '⭐';
    } else {
      this.message = 'Courage, tu peux progresser !';
      this.emoji = '📚';
    }
  }
}