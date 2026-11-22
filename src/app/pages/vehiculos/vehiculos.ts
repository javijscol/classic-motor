import { Component, inject } from '@angular/core';
import { VehiculosService } from '../../services/vehiculos';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';


@Component({
  selector: 'app-vehiculos',
  standalone: true,
  imports: [VehicleCard],
  templateUrl: './vehiculos.html',
  styleUrl: './vehiculos.scss',
})

export class Vehiculos {
  vehiculosService = inject(VehiculosService);

  actualizarBusqueda(evento: Event): void{
    const input = evento.target as HTMLInputElement;
    this.vehiculosService.filtroBusqueda.set(input.value);
  }
}
