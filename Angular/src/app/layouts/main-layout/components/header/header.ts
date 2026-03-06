import {Component, inject, OnInit, output, signal} from '@angular/core';
import {Moneda} from "../moneda/moneda";
import {Login} from "../login/login";
import {AuthCookieService} from "../../../../core/services/cookies/auth-cookie.service";
import {SessionStorageService} from "../../../../core/services/sessions/session-storage.service";
import {RouterLink} from "@angular/router";
import {ClickOutside} from "../../../../shared/directives/click-outside";
import {ContadorService} from "../../../../core/services/contador/contador.service";

@Component({
    selector: 'app-header',
    imports: [
        Moneda,
        Login,
        RouterLink,
        ClickOutside
    ],
    templateUrl: './header.html',
    styleUrl: './header.scss',
    standalone: true
})
export class Header {

    private cookieService = inject(AuthCookieService);
    private sessionService = inject(SessionStorageService);

    isLoggedIn = signal<boolean>(false);
    nombreDeUsuario = signal<string | null>(null);

    openMoneda = signal<boolean>(false);
    openLogin = signal<boolean>(false);
    cartOutput = output();

    openInfoMenu = signal<boolean>(false);

    contadorN = signal<number>(0);

    constructor(
        private contadorService: ContadorService,
    ) {
        this.ponerDatos();
        this.contadorService.contadorB$.subscribe(contador => {
            this.contadorN.set(contador);
        })
    }

    private ponerDatos() {
        if (this.cookieService.get('tienda_online_token')) {
            this.isLoggedIn.set(true);
            let datos = this.sessionService.get('tienda_online_datos');
            if (datos) {
                this.nombreDeUsuario.set(datos.nombre);
            }
        }
    }

    toggleMoneda() {
        this.openMoneda.update(state => !state)
    }

    toggleLogin() {
        // this.openLogin.set(!this.openLogin());
        this.openLogin.update(state => !state);
        console.log(`El estado de openLogin es: ${this.openLogin()}`)
    }

    toggleInfoMenu() {
        this.openInfoMenu.update(state => !state);
    }

    cerrarSesion() {
        if (this.cookieService.get('tienda_online_token')) {
            this.cookieService.remove('tienda_online_token');
            this.isLoggedIn.set(false);
            let datos = this.sessionService.get('tienda_online_datos');
            if (datos) {
                this.sessionService.removeAll();
            }
        }
    }


}
