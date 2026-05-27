// user-card.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export class UserCardComponent {
  
  // TODO 1: Create an @Input to receive user data from parent
  // What type should it be?
  @Input() userData!: User; 
  
  // TODO 2: Create an @Output for when Edit button is clicked
  // Should emit the user's ID (number)
  @Output() userIdEvent = new EventEmitter<number>();
  
  // TODO 3: Create an @Output for when Delete button is clicked  
  // Should emit an object: {userId: number, userName: string}
  @Output() userDeletedEvent = new EventEmitter<{userId: number, userName: string}>();
  
  onEditClick() {
    // TODO 4: Emit the edit event with user ID
    this.userIdEvent.emit(this.userData.id);
  }
  
  onDeleteClick() {
    // TODO 5: Emit the delete event with user ID and name
    this.userDeletedEvent.emit({userId: this.userData.id, userName: this.userData.name});
  }
}