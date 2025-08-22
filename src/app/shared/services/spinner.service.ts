import { Injectable } from "@angular/core";
import { Subject } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class SpinnerService {
    // this is a observable 
    isLoading$ = new Subject<boolean>(); 

    //show spinner 
    show(): void {
        this.isLoading$.next(true);
    }    

    //hide spinner 
    hide(): void {
        this.isLoading$.next(false);
    }

}

// function providedIn(providedIn: any) {
//     throw new Error("Function not implemented.");
// }
