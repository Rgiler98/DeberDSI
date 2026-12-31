import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Rescate, CasoRescate } from '../../services/rescate';

@Component({
  selector: 'app-listado-rescates',
  imports: [DatePipe, RouterLink],
  templateUrl: './listado-rescates.html',
  styleUrl: './listado-rescates.css'
})
export class ListadoRescates implements OnInit {
  private servicio = inject(Rescate);

  casos = signal<CasoRescate[]>([]);
  cargando = signal(true);
  mensaje = signal('');
  error = signal('');
  eliminando = signal<number | null>(null);

  ngOnInit(): void {
    this.cargarCasos();
  }

  cargarCasos(): void {
    this.cargando.set(true);
    this.error.set('');

    this.servicio.listar().subscribe({
      next: datos => {
        this.casos.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los rescates.');
        this.cargando.set(false);
      }
    });
  }

  eliminar(caso: CasoRescate): void {
    if (this.eliminando() !== null) return;

    if (!confirm('¿Deseas eliminar el rescate de ' + caso.titulo + '?')) {
      return;
    }

    this.mensaje.set('');
    this.error.set('');
    this.eliminando.set(caso.id);

    this.servicio.eliminar(caso.id).subscribe({
      next: () => {
        this.casos.update(datos =>
          datos.filter(registro => registro.id !== caso.id)
        );
        this.mensaje.set('Rescate eliminado correctamente.');
        this.eliminando.set(null);
      },
      error: () => {
        this.error.set('No fue posible eliminar el rescate.');
        this.eliminando.set(null);
      }
    });
  }
}
