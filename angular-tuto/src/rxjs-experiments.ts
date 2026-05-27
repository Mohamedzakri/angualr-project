import { empty, fromEvent, mapTo, merge, Observable, startWith, switchMap } from 'rxjs';

const numbers$ = new Observable<number>(subscriber => {
    console.log('Observable executed');
    subscriber.next(1);
    subscriber.next(2);
    subscriber.next(3);
    subscriber.complete();
});

console.log('Before subscribe');
numbers$.subscribe(value => console.log('Received:', value));
console.log('After subscribe');

console.log('--- Subscribing twice ---');
numbers$.subscribe(value => console.log('Sub1 received:', value));
numbers$.subscribe(value => console.log('Sub2 received:', value));

import { interval } from 'rxjs';

console.log('--- Unsubscribe experiment ---');
const subscription = interval(500).subscribe(value => 
    console.log('Interval value:', value)
);

setTimeout(() => {
    subscription.unsubscribe();
    console.log('Unsubscribed');
}, 2499);
const pauseButton = document.getElementById('pause');
const resumeButton = document.getElementById('resume');
const interval$ = interval(1000).pipe(mapTo(-1));
/*
const pause$ = fromEvent(pauseButton, 'click').pipe(mapTo(false));
//const resume$ = fromEvent(resumeButton, 'click').pipe(mapTo(true));

merge(pause$, resume$).pipe(
    startWith(true),
    switchMap(() => interval$)
)
    */