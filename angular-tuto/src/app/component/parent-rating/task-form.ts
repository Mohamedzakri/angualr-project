import { Component } from '@angular/core';

@Component({
  selector: 'app-task-form',
  imports: [],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  public currentRating = 3;
  updateRating(newRating: number) {
    this.currentRating = newRating;
  }
}
