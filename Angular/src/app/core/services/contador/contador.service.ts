import {Injectable} from '@angular/core';
import {BehaviorSubject} from "rxjs";

@Injectable({
    providedIn: 'root',
})
export class ContadorService {

    contador = new BehaviorSubject<number>(0)
    contadorB$ = this.contador.asObservable()

    constructor() {
        const d = sessionStorage.getItem('contador');
        if (d) {
            this.contador.next(JSON.parse(d) as number);
        }
        else {
            sessionStorage.setItem('contador', JSON.stringify(0));
        }
    }

    incrementar() {
        this.contador.next(this.contador.value + 1);
        this.setItemSessionStorage()
    }

    decrementar() {
        this.contador.next(this.contador.value - 1);
        this.setItemSessionStorage()
    }

    private setItemSessionStorage() {
        sessionStorage.setItem('contador', JSON.stringify(this.contador.value));
    }

}
