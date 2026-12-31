import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Rescate, CasoRescate } from '../../services/rescate';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private servicio = inject(Rescate);

  casos = signal<CasoRescate[]>([]);
  cargando = signal(true);
  error = signal('');

  total = computed(() => this.casos().length);

  urgentes = computed(() =>
    this.casos().filter(caso => caso.urgencia === 'Alta').length
  );

  adoptados = computed(() =>
    this.casos().filter(caso => caso.estado === 'Adoptado').length
  );

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando.set(true);
    this.error.set('');

    this.servicio.listar().subscribe({
      next: datos => {
        this.casos.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo conectar con el servidor.');
        this.cargando.set(false);
      }
    });
  }
}
