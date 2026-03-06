import {Component, output, signal} from '@angular/core';
import {BaseModal} from "../base-modal/base-modal";
import {ContadorService} from "../../../../core/services/contador/contador.service";

@Component({
  selector: 'app-contador-modal',
    imports: [
        BaseModal
    ],
  templateUrl: './contador-modal.html',
  styleUrl: './contador-modal.scss',
})
export class ContadorModal {

  cerrarContador = output();
  contadorN = signal<number>(0)

  constructor(private contadorService: ContadorService) {
    this.contadorService.contadorB$.subscribe(contador => {
      this.contadorN.set(contador);
    })
  }

  cerrarContadorFn() {
    this.cerrarContador.emit()
  }

  incrementar() {
    this.contadorService.incrementar()
  }

  decrementar() {
    this.contadorService.decrementar()
  }

}
