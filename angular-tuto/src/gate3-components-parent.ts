import { Component, OnInit } from '@angular/core';
import { Gate3Component } from './gate3-components';

@Component({
    selector: 'app-gate3-component-parent',
    imports: [Gate3Component],
    templateUrl: './app-gate3-component-parent.html',
    styleUrl: './app-gate3-component-parent.css',
})
export class Gate3ComponentParent implements OnInit {
    private userId: number = 0;
    ngOnInit(): void {
        console.log('')
    }
    handleCardDismissed(event: number) {
        console.log('event => ', event)
    }
}