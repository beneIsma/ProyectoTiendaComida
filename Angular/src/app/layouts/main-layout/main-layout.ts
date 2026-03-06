import {Component, input, output, signal} from '@angular/core';
import {Header} from "./components/header/header";
import {Footer} from "./components/footer/footer";
import {RouterOutlet} from "@angular/router";
import {Carrito} from "../../features/carrito/carrito";
import {ContadorModal} from "../../shared/components/modals/contador-modal/contador-modal";

@Component({
  selector: 'app-main-layout',
    imports: [
        Header,
        Footer,
        RouterOutlet,
        Carrito,
        ContadorModal
    ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
  standalone: true
})
export class MainLayout {

    openCart = signal<boolean>(false);
    openContador  = signal<boolean>(false);

    toggleCart() {
        this.openCart.update(state => !state);
    }

    toggleContador() {
        this.openContador.update(state => !state);
    }
}
