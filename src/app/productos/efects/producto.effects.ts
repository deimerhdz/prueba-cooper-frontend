import { inject, Injectable } from '@angular/core';
import { Actions, ofType, createEffect } from '@ngrx/effects';
import { Observable, of } from 'rxjs';
import { mergeMap, map, catchError } from 'rxjs/operators';
import * as ProductoActions from '../actions/producto.action';
import { ProductoService } from '../service/producto.service';
import { Action } from '@ngrx/store';

@Injectable({
  providedIn: 'root',
})
export class ProductoEffects {
  private action$: Actions = inject(Actions);
  private productoService: ProductoService = inject(ProductoService);

  loadProductos$: Observable<Action> = createEffect(() =>
    this.action$.pipe(
      ofType(ProductoActions.loadProductos),
      mergeMap(() =>
        this.productoService.listarProductos().pipe(
          map((productos) =>
            ProductoActions.loadProductosSuccess({ productos })
          ),
          catchError(() => of({ type: '[Producto] Load' }))
        )
      )
    )
  );
  // Update Customer
  addProducto$: Observable<Action> = createEffect(() =>
    this.action$.pipe(
      ofType(ProductoActions.addProducto),
      mergeMap((action) =>
        this.productoService.registartProductos(action.producto).pipe(
          map((producto) => ProductoActions.addProductoSuccess({ producto })),
          catchError(() => of({ type: '[Producto] Add' }))
        )
      )
    )
  );
  update$ = createEffect(() =>
    this.action$.pipe(
      ofType(ProductoActions.updateProducto),
      mergeMap((action) =>
        this.productoService
          .actuaizarProductos(action.producto.id, action.producto)
          .pipe(
            map((producto) =>
              ProductoActions.updateProductoSuccess({ producto })
            ),
            catchError(() => of({ type: '[Producto] Update' }))
          )
      )
    )
  );

  delete$ = createEffect(() =>
    this.action$.pipe(
      ofType(ProductoActions.deleteProducto),
      mergeMap((action) =>
        this.productoService.eliminarProductos(action.id).pipe(
          map((id) => ProductoActions.deleteProductoSuccess({ id })),
          catchError(() => of({ type: '[Producto] Delete' }))
        )
      )
    )
  );
}
