import {Component, input, output} from '@angular/core';
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-base-modal',
  imports: [
    NgClass
  ],
  templateUrl: './base-modal.html',
  styleUrl: './base-modal.scss',
  standalone: true
})
export class BaseModal {

  titulo = input("Notificación")
  cerrarModal = output()
  tieneBoton = input<boolean>(false)
  confirm = output();
  tipoPantalla = input<"md" | "lg" | "full-screen">("md")

}
