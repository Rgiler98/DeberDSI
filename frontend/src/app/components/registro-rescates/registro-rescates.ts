import { Component, inject, signal, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Rescate } from '../../services/rescate';

@Component({
  selector: 'app-registro-rescates',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro-rescates.html',
  styleUrl: './registro-rescates.css'
})
export class RegistroRescates implements OnInit {
  private fb = inject(FormBuilder).nonNullable;
  private servicio = inject(Rescate);
  private ruta = inject(ActivatedRoute);

  id = signal<number | null>(null);
  mensaje = signal('');
  error = signal('');
  guardando = signal(false);
  cargando = signal(false);
  cargaFallida = signal(false);

  formulario = this.fb.group({
    titulo: ['', [Validators.required, Validators.maxLength(60), Validators.pattern(/\S/)]],
    categoria: ['', Validators.required],
    raza: ['', Validators.maxLength(100)],
    ubicacion: ['', [Validators.required, Validators.maxLength(100), Validators.pattern(/\S/)]],
    responsable: ['', Validators.maxLength(100)],
    urgencia: ['Media', Validators.required],
    estado: ['Rescatado', Validators.required],
    descripcion: ['', [Validators.required, Validators.maxLength(500), Validators.pattern(/\S/)]]
  });

  ngOnInit(): void {
    const parametro = this.ruta.snapshot.paramMap.get('id');

    if (parametro !== null) {
      const id = Number(parametro);

      if (!Number.isSafeInteger(id) || id <= 0) {
        this.error.set('Identificador no válido.');
        this.cargaFallida.set(true);
        return;
      }

      this.id.set(id);
      this.cargarCaso(id);
    }
  }

  cargarCaso(id: number): void {
    this.cargando.set(true);
    this.cargaFallida.set(false);
    this.error.set('');

    this.servicio.buscar(id).subscribe({
      next: caso => {
        this.formulario.reset({
          titulo: caso.titulo,
          categoria: caso.categoria,
          raza: caso.raza || '',
          ubicacion: caso.ubicacion || '',
          responsable: caso.responsable || '',
          urgencia: caso.urgencia,
          estado: caso.estado,
          descripcion: caso.descripcion
        });
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo encontrar el rescate.');
        this.cargando.set(false);
        this.cargaFallida.set(true);
      }
    });
  }

  guardar(): void {
    if (this.guardando() || this.cargando() || this.cargaFallida()) return;

    this.mensaje.set('');
    this.error.set('');

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.error.set('Complete correctamente los campos obligatorios.');
      return;
    }

    this.guardando.set(true);

    const valores = this.formulario.getRawValue();

    const datos = {
      ...valores,
      titulo: valores.titulo.trim(),
      descripcion: valores.descripcion.trim(),
      ubicacion: valores.ubicacion.trim(),
      raza: valores.raza.trim() || null,
      responsable: valores.responsable.trim() || null
    };

    const id = this.id();

    const peticion = id === null
      ? this.servicio.crear(datos)
      : this.servicio.actualizar(id, datos);

    peticion.subscribe({
      next: caso => {
        this.mensaje.set(
          id === null
            ? 'Rescate registrado correctamente. ID: ' + caso.id
            : 'Rescate actualizado correctamente. ID: ' + caso.id
        );

        if (id === null) {
          this.formulario.reset();
        }

        this.guardando.set(false);
      },
      error: () => {
        this.error.set('No fue posible guardar el rescate.');
        this.guardando.set(false);
      }
    });
  }

  limpiar(): void {
    this.mensaje.set('');
    this.error.set('');

    const id = this.id();

    if (id !== null) {
      this.cargarCaso(id);
    } else {
      this.formulario.reset();
    }
  }
}
