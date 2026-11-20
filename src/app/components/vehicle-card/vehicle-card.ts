import { Component, input } from '@angular/core';
import { Vehiculo } from '../../services/vehiculos';

@Component({
  imports: [],
  standalone: true,
  selector: 'app-vehicle-card',
  styleUrl: './vehicle-card.scss',
  templateUrl: './vehicle-card.html',
})
export class VehicleCard {
  vehiculo= input.required<Vehiculo>();
}
