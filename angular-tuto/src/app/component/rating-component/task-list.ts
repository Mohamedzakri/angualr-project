import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  @Input() currentRating!: number;
  @Output() ratingChanged = new EventEmitter<number>();

  onStarClick(star: number){
    this.ratingChanged.emit(star)
  }
}
