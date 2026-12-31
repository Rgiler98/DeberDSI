import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface DatosRescate {
  titulo: string;
  descripcion: string;
  categoria: string;
  urgencia: string;
  estado: string;
  raza?: string | null;
  ubicacion?: string | null;
  responsable?: string | null;
}

export interface CasoRescate extends DatosRescate {
  id: number;
  fecha_rescate?: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class Rescate {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  listar() {
    return this.http.get<CasoRescate[]>(this.apiUrl);
  }

  buscar(id: number) {
    return this.http.get<CasoRescate>(`${this.apiUrl}/${id}`);
  }

  crear(datos: DatosRescate) {
    return this.http.post<CasoRescate>(this.apiUrl, datos);
  }

  actualizar(id: number, datos: DatosRescate) {
    return this.http.put<CasoRescate>(`${this.apiUrl}/${id}`, datos);
  }

  eliminar(id: number) {
    return this.http.delete<{ mensaje: string }>(`${this.apiUrl}/${id}`);
  }
}

