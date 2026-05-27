import { Observable, shareReplay } from "rxjs";

const searchApi$ = new Observable(
    ris => {
        console.log('fetching catalogue products')
        fetch('https://dummyjson.com/products/1')
            .then(res => res.json())
            .then(data => { ris.next({brand: data.brand, title: data.title, sku: data.sku }); ris.complete() })
            .catch(
                err => {
                    ris.error(err);
                }
            )
    }
).pipe(
    shareReplay({ bufferSize: 1, refCount: false })
)

//const promise$ = new Promise()

searchApi$.subscribe( sub => console.log('1 products => ', sub))
searchApi$.subscribe( sub => console.log('2 products => ', sub))
searchApi$.subscribe( sub => console.log('3 products => ', sub))
searchApi$.subscribe( sub => console.log('4 products => ', sub))