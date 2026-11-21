import { Component, input } from '@angular/core';
import { Vehiculo } from '../../services/vehiculos';

@Component({
  selector: 'app-vehicle-card',
  standalone: true,
  imports: [],
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.scss',
})
export class VehicleCard {
  vehiculo= input.required<Vehiculo>();
}