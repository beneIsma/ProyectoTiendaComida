import {AfterViewInit, Directive, ElementRef, inject, input} from '@angular/core';

@Directive({
    selector: '[appAutoFocus]',
})
export class AutoFocus implements AfterViewInit {

    private elementRef = inject(ElementRef<HTMLElement>)
    enabled = input<boolean>(true)

    constructor() {
    }

    ngAfterViewInit(): void {
        if (!this.enabled()) {
            return;
        }
        queueMicrotask(() => {
            this.elementRef.nativeElement.focus()
        })
    }

}
