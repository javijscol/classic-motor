import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';

@Component({
  imports: [RouterLink, VehicleCard],
  standalone: true,
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})

export class Home {
  protected vehiculosService = inject(VehiculosService);
}
