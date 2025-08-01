import { createAction, props } from '@ngrx/store';
import { Producto } from '../models/producto.model';
export const loadProductos = createAction('[Producto] Load');
export const loadProductosSuccess = createAction(
  '[Producto] Load Success',
  props<{ productos: Producto[] }>()
);
export const addProducto = createAction(
  '[Producto] Add',
  props<{ producto: Producto }>()
);
export const addProductoSuccess = createAction(
  '[Producto] Add Success',
  props<{ producto: Producto }>()
);
export const updateProducto = createAction(
  '[Producto] Update',
  props<{ producto: Producto }>()
);
export const updateProductoSuccess = createAction(
  '[Producto] Update Success',
  props<{ producto: Producto }>()
);
export const deleteProducto = createAction(
  '[Producto] Delete',
  props<{ id: string }>()
);
export const deleteProductoSuccess = createAction(
  '[Producto] Delete Success',
  props<{ id: string }>()
);
