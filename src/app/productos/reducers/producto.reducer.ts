import { createReducer, on } from '@ngrx/store';
import * as ProductoActions from '../actions/producto.action';
import { Producto } from '../models/producto.model';
export interface ProductState {
  productos: Producto[];
  loading: boolean;
}
export const initialState: ProductState = {
  productos: [],
  loading: false,
};
export const productReducer = createReducer(
  initialState,
  on(ProductoActions.loadProductos, (state) => ({ ...state, loading: true })),
  on(ProductoActions.loadProductosSuccess, (state, { productos }) => ({
    ...state,
    productos,
  })),
  on(ProductoActions.addProducto, (state, { producto }) => ({
    ...state,
    productos: [...state.productos, producto],
  })),
  on(ProductoActions.updateProducto, (state, { producto }) => ({
    ...state,
    productos: state.productos.map((p) =>
      p.id === producto.id ? { ...p, ...producto } : p
    ),
  })),
  on(ProductoActions.deleteProducto, (state, { id }) => ({
    ...state,
    products: state.productos.filter((p) => p.id !== id),
  }))
);
