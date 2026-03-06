import {Component, OnInit, output} from '@angular/core';
import {CarritoService} from "../../core/services/com/carrito.service";

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.scss',
})
export class Carrito implements OnInit {

  arrayDelCarrito: [] = [];
  closeCarrito = output();

  constructor(private carritoService: CarritoService) {

  }

  ngOnInit() {
    this.carritoService.action$.subscribe(array => {
      this.arrayDelCarrito = [];
    })
  }


}
