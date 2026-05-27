import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable, Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'app-gate3-components',
    imports: [FormsModule, CommonModule],
    templateUrl: './task-form.html',
    styleUrl: './task-form.css',
})
export class Gate3Component implements OnInit, OnDestroy {
    @Input() userId!: number;
    @Output() cardDismissedEvent = new EventEmitter<number>();
    private destroy$ = new Subject<void>();
    public userResponse!: UserResponse
    public loading: string = 'Loading...';
    public note: string = '';
    public cardDismissedButton: string = 'Card dismissed';

    ngOnInit() {
        const dummy$ = new Observable<UserResponse>(
            ris => {
                fetch(`https://dummyjson.com/users/${this.userId}`)
                    .then(json => json.json())
                    .then(data => {
                        ris.next(data);//{ firstName: data.firstName, lastName: data.lastName, email: data.email }
                        ris.complete()
                    })
            }
        ).pipe(
            takeUntil(this.destroy$)
        ).subscribe(res => {
            this.userResponse = {
                id: res.id,
                firstName: res.firstName,
                lastName: res.lastName,
                email: res.email
            }

            //this.userResponse = { ...res } // deep dive
            res != null ? this.loading = 'fetched' : this.loading = 'Loading...';
            console.log('res is: ', res, 'is loaded: ', this.loading)
        }
        )
    }

    cardDismissedAction() {
        this.cardDismissedEvent.emit(this.userResponse.id)
    }

    ngOnDestroy() {
        this.destroy$.next()
        this.destroy$.complete()
    }

}
interface UserResponse {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}