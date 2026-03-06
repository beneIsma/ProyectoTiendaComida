import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";

@Injectable({
    providedIn: 'root',
})
export class CarritoService {

    private nombreProducto: BehaviorSubject<[]> = new BehaviorSubject<[]>([])
    action$: Observable<[]> = this.nombreProducto.asObservable();

    verNombreProducto() {
        // Leo localStorage
        // Cojo el array
        this.nombreProducto.next([]); // Envío el array con datos del localStorage
    }

}
