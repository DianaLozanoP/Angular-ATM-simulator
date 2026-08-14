import { Component, inject } from '@angular/core';
import {NgIf} from '@angular/common';
import {Router} from '@angular/router';


@Component({
  selector: 'app-access-page',
  standalone: true,
  imports: [NgIf],
  templateUrl: './access-page.component.html',
  styleUrl: './access-page.component.css'
})

export class AccessPageComponent {
  pin :string = '';
  correctPin: 'idle' | 'correct' | 'incorrect' = 'idle';
  attemptsLeft: number = 3;

  private router = inject(Router); 

  onPinChange(value: string) {
    this.pin = value;
    console.log('PIN changed:', this.pin);
  }
  onEnterPin() {
    if (this.pin === '1234') {
      this.correctPin = 'correct';
      console.log('Correct PIN entered');
      this.router.navigate(['/main-menu']);
    } else {
      this.correctPin = 'incorrect';
      this.attemptsLeft--;
      console.log('Incorrect PIN entered. Attempts left:', this.attemptsLeft);
    }
  }

}
