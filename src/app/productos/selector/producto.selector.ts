import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from '../reducers/producto.reducer';

export const productoState = createFeatureSelector<ProductState>('products');

export const todosLosProductos = createSelector(
  productoState,
  (state) => state.productos
);
export const loading = createSelector(productoState, (state) => state.loading);
