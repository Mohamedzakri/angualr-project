/*import { combineLatest, startWith, Subject, switchMap } from "rxjs";
import { ajax } from "rxjs/ajax";

const dropDownCategory$ = new Subject<string>();
const dropDownPrice$ = new Subject<string>();
const dropDownOrder$ = new Subject<string>();

const priceRanges = ['any', '0-50', '50-200', '200+'];
const categories = ['all', 'electronics', 'clothing'];
const orderBy = ['relevance', 'price-asc', 'price-desc'];

const ricerca$ = combineLatest([dropDownCategory$.pipe(startWith(categories[0])), dropDownPrice$.pipe(startWith(priceRanges[0])), dropDownOrder$.pipe(startWith(orderBy[0]))])

ricerca$.subscribe(([dd1, dd2, dd3]) => {
    console.log('SUBSCRIBER 1 — category:', dd1, 'price:', dd2, 'order:', dd3);
});

ricerca$.pipe(
    switchMap((x)=> ajax.getJSON('https://jsonplaceholder.typicode.com/todos/' + x)),
).subscribe((x) => {
    console.log('result:', x);
});

const ajaxResponse$ = ajax.getJSON('https://jsonplaceholder.typicode.com/todos/1');

ajaxResponse$.subscribe((ris) => {
    console.log('result is => ', ris)
});

ricerca$.subscribe
ricerca$.subscribe
ricerca$.subscribe
ricerca$.subscribe



/*
const ricerca$ = ajax.getJSON('https://jsonplaceholder.typicode.com/todos/1');

ricerca$.subscribe(data => console.log('SUBSCRIBER 1:', data));
ricerca$.subscribe(data => console.log('SUBSCRIBER 2:', data));


dropDownCategory$.next(categories[2]);
dropDownPrice$.next(priceRanges[1]);
dropDownOrder$.next(orderBy[2]);*/
/*
import { Observable } from 'rxjs';

const cold$ = new Observable<number>((subscriber) => {
    console.log('--- OBSERVABLE BODY EXECUTED ---');
    for(let x of [0, 1, 2, 3, 4, 5]){
        subscriber.next(Math.random() + x);
    }
    subscriber.complete();
});

cold$.subscribe(v => console.log('SUB 1:', v));



function fetchAllPages<T>(url: string): Observable<T> {
    return new Observable<T>((subscriber) => {
        let page = 1;
        let cancelled = false;

        async function fetchNext() {
            try {
                while (!cancelled) {
                    const res = await fetch(`${url}?page=${page}`);
                    const data = await res.json();

                    if (data.items.length === 0) break;

                    for (const item of data.items) {
                        subscriber.next(item);        // emit each item
                    }

                    if (!data.hasNextPage) break;
                    page++;
                }
                subscriber.complete();
            } catch (err) {
                subscriber.error(err);
            }
        }

        fetchNext();
        return () => { cancelled = true; };           // teardown on unsubscribe
    });
}

//cold$.subscribe(v => console.log('SUB 2:', v));


/*
const subject$ = new Subject<unknown>();
const result$ = ajax.getJSON('https://jsonplaceholder.typicode.com/todos/1');

subject$.subscribe(v => console.log('SUB 1:', v));
subject$.subscribe(v => console.log('SUB 2:', v));

result$.subscribe(ris => subject$.next(ris))




import { Subject, Observable, BehaviorSubject } from 'rxjs';

const cold$ = new Observable<number>(subscriber => {
    console.log('--- HTTP FIRED ---');
    subscriber.next(Math.random());
    subscriber.complete();
});

const subject$ = new Subject<number>();

subject$.subscribe(v => console.log('SUB 1:', v));
subject$.subscribe(v => console.log('SUB 2:', v));

cold$.subscribe(v => subject$.next(v));


import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { ajax } from "rxjs/ajax";
import { User } from "./app/component/task-item/user-card-component";

interface Todo {
    userId: string,
    name: string,
    age: string
}

const resultBS$ = new BehaviorSubject<Todo | null>(null);

const result$ = new Observable<Todo>(sub => {
    sub.next({ userId: '1234', name: 'mark', age: '16' })
    sub.complete();
});
resultBS$.subscribe(val => console.log('1 ris is => ', val))

result$.subscribe((val) => resultBS$.next(val));

resultBS$.subscribe(val => console.log('2 ris is => ', val))
resultBS$.subscribe(val => console.log('3 ris is => ', val))



import { Observable, Subject } from "rxjs";

const ris$ = new Subject<string>();

ris$.next(' 1 - jwjwjwjw');

ris$.subscribe(val => console.log('1 - ris is => ', val));
ris$.subscribe(val => console.log('2 - ris is => ', val));

ris$.next(' 2 - jwjwjwjw');


import { ReplaySubject } from 'rxjs';

const messages$ = new ReplaySubject<string>(3);

messages$.next('msg 1');
messages$.next('msg 2');
messages$.next('msg 3');
messages$.next('msg 4');
messages$.next('msg 5');

messages$.subscribe(v => console.log('LATE SUB:', v));


import { AsyncSubject, Subject } from 'rxjs';

const result$ = new AsyncSubject<string>();

result$.subscribe(v => console.log('SUB 1:', v));

result$.next('a');
result$.next('b');
result$.next('c');

result$.subscribe(v => console.log('SUB 2:', v));

//result$.complete();

result$.subscribe(v => console.log('SUB 3:', v));*/

import { Observable, shareReplay } from "rxjs";

/*
import { Observable, shareReplay } from "rxjs";


const source$ = new Observable<string>(
    sub => {
        console.log('just subbed');
        sub.next('sub 1');
        sub.complete()
    }
).pipe(
    shareReplay({ bufferSize: 1, refCount: true })
)

source$.subscribe(sub => console.log('1 sub value is => :', sub))

source$.subscribe(sub => console.log('2 sub value is => :', sub))
*/
const searchApi$ = new Observable(
    ris => {
        console.log('fetching catalogue products')
        fetch('https://dummyjson.com/products/1')
            .then(res => res.json())
            .then(data => { ris.next(data); ris.complete() })
            .catch(
                err => {
                    ris.error(err);
                }
            )
    }
).pipe(
    shareReplay({ bufferSize: 1, refCount: true })
)


searchApi$.subscribe( sub => console.log('1 products => ', sub))
//searchApi$.subscribe( sub => console.log('2 products => ', sub))
//searchApi$.subscribe( sub => console.log('3 products => ', sub))