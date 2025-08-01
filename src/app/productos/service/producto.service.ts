import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../models/producto.model';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private url = environment.api_url;
  private http = inject(HttpClient);
  listarProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.url + '/productos');
  }

  registartProductos(producto: Partial<Producto>): Observable<Producto> {
    return this.http.post<Producto>(this.url + '/productos', producto);
  }

  actuaizarProductos(
    id: string,
    producto: Partial<Producto>
  ): Observable<Producto> {
    return this.http.patch<Producto>(this.url + '/productos/' + id, producto);
  }

  eliminarProductos(id: string): Observable<any> {
    return this.http.delete<Producto>(this.url + '/productos/' + id);
  }
}
