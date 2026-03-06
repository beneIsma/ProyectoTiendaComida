import {Injectable} from '@angular/core';
import {CookieService} from "ngx-cookie-service";

@Injectable({
    providedIn: 'root',
})
export class AuthCookieService {

    constructor(
        private cookieService: CookieService
    ) {
    }

    // crear/modificar la cookie
    set(key: string, value: string, days: number = 5) {
        this.cookieService.set(
            key,
            value,
            days,
            "/", // Todas las páginas de mi web pueden acceder a esta cookie
            undefined,
            false, // ¿Solo permitimos HTTPS?
            "Strict"
        );
    }

    // obtener cookie
    get(key: string) {
        return this.cookieService.get(key) // Solo retorna el VALUE
    }

    // borrar cookie
    remove(key: string) {
        this.cookieService.delete(key)
    }

    // Comprobar que existe cookie
    exists(key: string): boolean {
        return this.cookieService.check(key)
    }

    //Borrar todas las cookies
    removeAll(): void {
        this.cookieService.deleteAll();
    }

}
