import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Vehiculo, VehiculosService } from '../../services/vehiculos';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.scss',
})
export class Registro {
  private fb = inject(FormBuilder);
  private vehiculosService = inject(VehiculosService);

  vehiculoRegistrado = signal<Vehiculo | null>(null);

  categorias = [
    'Gran Turismo',
    'Deportivo',
    'Berlina Clásica',
    'Compacto Deportivo',
    'Todoterreno Clásico',
  ];

  formulario = this.fb.nonNullable.group({
    propietario: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    marca: ['', [Validators.required, Validators.minLength(2)]],
    modelo: ['', [Validators.required, Validators.minLength(2)]],
    anio: [
      1975,
      [Validators.required, Validators.min(1920), Validators.max(1996)],
    ],
    categoria: ['Deportivo', [Validators.required]],
    potencia: ['', [Validators.required]],
    imagen: ['imagenes/porsche-911.jpg'],
    historial: ['', [Validators.required, Validators.minLength(15)]],
    aceptaNormas: [false, [Validators.requiredTrue]],
  });

  tieneError(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }

  enviarInscripcion(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();
    const rutaImagen = datos.imagen.trim() || 'imagenes/porsche-911.jpg';

    const creado = this.vehiculosService.agregarVehiculo({
      marca: datos.marca.trim(),
      modelo: datos.modelo.trim(),
      anio: Number(datos.anio),
      categoria: datos.categoria,
      potencia: datos.potencia.trim(),
      imagen: rutaImagen,
      alt: `${datos.marca.trim()} ${datos.modelo.trim()} de ${datos.anio}`,
      destacado: false,
      historial: datos.historial.trim(),
    });

    this.vehiculoRegistrado.set(creado);
    this.formulario.reset({
      propietario: '',
      email: '',
      marca: '',
      modelo: '',
      anio: 1975,
      categoria: 'Deportivo',
      potencia: '',
      imagen: 'imagenes/porsche-911.jpg',
      historial: '',
      aceptaNormas: false,
    });
  }

  registrarOtro(): void {
    this.vehiculoRegistrado.set(null);
  }
}