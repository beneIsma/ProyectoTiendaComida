import {Component, output} from '@angular/core';
import {BaseModal} from "../../../../shared/components/modals/base-modal/base-modal";

@Component({
    selector: 'app-moneda',
    imports: [
        BaseModal
    ],
    templateUrl: './moneda.html',
    styleUrl: './moneda.scss',
    standalone: true
})
export class Moneda {

    openMonedaDesdeHeader = output();

    constructor() {}

    closeModal() {
        this.openMonedaDesdeHeader.emit()
    }

    seleccionarMoneda() {
        alert("Moneda seleccionada")
    }

}
