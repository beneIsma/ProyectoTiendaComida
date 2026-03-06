import {Injectable} from '@angular/core';
import {environment} from "../../../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
    providedIn: 'root',
})
export class ProductosService {

    private URL = environment.apiURL;

    constructor(
        private http: HttpClient,
    ) {
    }

    getProductos(): Observable<any> {
        return this.http.get<any>(`${this.URL}/todos-productos/`);
    }

    getCategorias(): Observable<any> {
        return this.http.get<any>(`${this.URL}/categorias/`)
    }

    // Necesita autenticación
    getMisProductos(): Observable<any> {
        return this.http.get<any>(`${this.URL}/mis-productos/`)
    }

    createProducto(formData: FormData): Observable<any> {
        return this.http.put<any>(`${this.URL}/crear-producto/`, formData)
    }

}
