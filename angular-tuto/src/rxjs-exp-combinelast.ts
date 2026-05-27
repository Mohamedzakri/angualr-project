import { combineLatest, fromEvent, of, Subject } from 'rxjs';
import { startWith } from 'rxjs/operators';

const dropDown1$ = new Subject<string>();
const dropDown2$ = new Subject<string>();
const dropDown3$ = new Subject<string>();

interface DropDown1 {
    id: number;
    option: string;
    value: string;
}
const category$ = dropDown1$.pipe(startWith('search params'));
const priceRange$ = dropDown2$.pipe(startWith('result params'));

const combineStream$ = combineLatest([category$, priceRange$, dropDown3$]);

//const combineStream$ = combineLatest([dropDown1$.pipe(startWith('ł search params')), dropDown2$.pipe(startWith('ł result params'))]);

console.log('test befor sub')
combineStream$.subscribe(([option1, option2, option3]) => {
    console.log('Searching for results with filter option1:',option1, ' and result: ', option2, 'inventory total:',option3);
})

dropDown1$.next('Red cars')
dropDown2$.next('3 cars found!')