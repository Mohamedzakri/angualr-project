import { User } from "./user-card-component";

// user-dashboard.component.ts
export class UserDashboardComponent {
  
  users: User[] = [
    {id: 1, name: 'Alice', email: 'alice@example.com', role: 'admin'},
    {id: 2, name: 'Bob', email: 'bob@example.com', role: 'user'}
  ];
  
  // TODO 6: Create method to handle edit event
  // What should the parameter type be?
  handleEdit(userId: number) {
    console.log('Editing user:', userId);
  }
  
  // TODO 7: Create method to handle delete event
  // What should the parameter type be?
  handleDelete(user: User) {
    console.log('Deleting user:', user.name, 'with ID:', user.id);
  }
}