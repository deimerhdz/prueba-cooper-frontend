import { createReducer, on } from '@ngrx/store';
import * as ProductoActions from '../actions/producto.action';
import { Producto } from '../models/producto.model';

export const initialState: Producto[] = [];
export const todoReducer = createReducer(
  initialState,
  on(ProductoActions.addProducto, (state, { producto }) => [
    ...state,
    producto,
  ]),
  on(ProductoActions.updateProducto, (state, { producto }) =>
    state.map((p) => (p.id === producto.id ? { ...p, ...producto } : p))
  ),
  on(ProductoActions.deleteProducto, (state, { id }) =>
    state.filter((p) => p.id !== id)
  )
);
