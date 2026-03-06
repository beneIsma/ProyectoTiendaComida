import {Directive, ElementRef, HostListener, inject, output} from '@angular/core';

@Directive({
  selector: '[appClickOutside]',
  standalone: true,
})
export class ClickOutside {

  private elementRef = inject(ElementRef<HTMLElement>);

  // Lo que va a hacer es si se presiona fuera del elemento va a emitir un cambio de estado
  // en el componente para que cambie de "true" a "false", es decir, de estado "mostrado" a "oculto"
  clickFuera = output()

  constructor() { }

  @HostListener("document:click", ['$event'])
  onDocumentClick(event: MouseEvent) { // Podéis poner el nombre que queráis, es todo es una función inventada
    const clickedInside = this.elementRef.nativeElement.contains(event.target as Node)

    if (!clickedInside) {
      this.clickFuera.emit()
    }
  }

}
