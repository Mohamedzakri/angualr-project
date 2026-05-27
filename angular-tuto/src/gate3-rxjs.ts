import { debounce, delay, distinctUntilChanged, Observable, of, Subject, switchMap, tap, timer } from "rxjs";

let searchTerm$ = new Subject<string>();
let interval: boolean = true;

console.log("before pipe of searhterm")
searchTerm$.pipe(
    tap((st)=>console.log("1 st", st)),
    debounce(() => timer(800)),
    tap((st)=>console.log("2 st", st)),
    distinctUntilChanged(),
    tap((st)=>console.log("3 st", st)), // why a callback?
    switchMap((x) => ( search(x).pipe(delay(300)))),
    tap((st)=>console.log("4 st", st)),
).subscribe(ris => console.log('ris =>>>>', ris))

//searchTerm$.next('test 2001')
function search(params: string): Observable<string> {
    console.log('params ====> ', params)
    return of(params);
}


setTimeout(() => (searchTerm$.next('Cat')), 20)
setTimeout(() => (searchTerm$.next('Dog')), 40)
setTimeout(() => (searchTerm$.next('Cat')), 60)
//setTimeout(() => (searchTerm$.next('Mouse')), 8000)
/*

if (interval) {
    setInterval(() => {
        searchTerm$.next('C');
        searchTerm$.next('a');
        searchTerm$.next('t');
    }, 1000)
    interval = false
}

//searchTerm$.next('Cat')
*/
/*
console.log("before next 1")

console.log("After next 1")
console.log("before next 2")
searchTerm$.next('DOG')
console.log("After next 2")
console.log("before next 3")
searchTerm$.next('Mouse')
console.log("After next 3")

*/