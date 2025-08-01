import { createAction, props } from '@ngrx/store';
import { Producto } from '../models/producto.model';

export const addProducto = createAction('Add', props<{ Producto: Producto }>());
export const updateProducto = createAction(
  'Update',
  props<{ Producto: Producto }>()
);
export const deleteProducto = createAction('Delete', props<{ id: number }>());
