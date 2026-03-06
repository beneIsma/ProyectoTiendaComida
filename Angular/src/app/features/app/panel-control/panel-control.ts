import {Component, OnInit, signal} from '@angular/core';
import {ProductosService} from "../../../core/services/productos/productos.service";
import {AlertasService} from "../../../core/utils/alertas.service";
import {AddProduct} from "./components/add-product/add-product";

type Producto = {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
  nombre_categoria: string;
  slug_producto: string;
  imagen: string;
}

@Component({
  selector: 'app-panel-control',
  imports: [
    AddProduct
  ],
  templateUrl: './panel-control.html',
  styleUrl: './panel-control.scss',
  standalone: true,
})
export class PanelControl implements OnInit {

  productos = signal<Producto[]>([])
  openModal = signal<boolean>(false);
  nombreProductoPadre = signal<string>("")

  ultimoValorSeleccionado = signal<string | null>(null)

  constructor(
      private productosService:
      ProductosService,
      private alertasService: AlertasService
  ) {}

  ngOnInit() {
  this.alertasService.showLoader("Cargando productos...")

    this.productosService.getMisProductos().subscribe({
      next: response => {
        this.productos.set(response.data);
      },
      error: error => {

      },
      complete: () => {
        this.alertasService.hide()
      }
    })
  }

  toggleModal(nombre: string | null = null) {

    this.openModal.update(state => !state);
    if (nombre) {
      this.nombreProductoPadre.set(nombre);
    }
    // this.openModal.set(!this.openModal())
  }

  cambiarNombre(valor: string) {
    this.ultimoValorSeleccionado.set(valor);
  }

}
