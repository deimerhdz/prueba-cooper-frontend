import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Producto } from '../../models/producto.model';
import { Store } from '@ngrx/store';

import * as ProductoActions from '../../actions/producto.action';
import * as Selector from '../../selector/producto.selector';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-productos',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css',
})
export default class ProductosComponent implements OnInit {
  products$: Observable<Producto[]> = of([]);

  esEditar = false;
  constructor(private store: Store) {
    this.products$ = this.store.select(Selector.todosLosProductos);
  }

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.store.dispatch(ProductoActions.loadProductos());
  }

  eliminar(id: string) {
    this.store.dispatch(ProductoActions.deleteProducto({ id }));
  }
  editar(id: string) {
    this.store.dispatch(ProductoActions.deleteProducto({ id }));
  }

  agregar() {}
}
