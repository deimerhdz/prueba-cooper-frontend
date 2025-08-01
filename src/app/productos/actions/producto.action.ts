import { createAction, props } from '@ngrx/store';
import { Producto } from '../models/producto.model';

export const addProducto = createAction('Add', props<{ producto: Producto }>());
export const updateProducto = createAction(
  'Update',
  props<{ producto: Producto }>()
);
export const deleteProducto = createAction('Delete', props<{ id: string }>());
