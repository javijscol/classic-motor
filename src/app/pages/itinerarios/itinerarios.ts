import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface TramoItinerario {
  hora: string;
  titulo: string;
  ubicacion: string;
  distancia: string;
  descripcion: string;
  destacado?: boolean;
}

@Component({
  selector: 'app-itinerarios',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './itinerarios.html',
  styleUrl: './itinerarios.scss',
})

export class Itinerarios {
  tramos: TramoItinerario[] = [
    {
      hora: '08:30 h',
      titulo: 'Recepción y Exposición de Vehículos',
      ubicacion: 'Paseo del Prado / Plaza de Cibeles, Madrid',
      distancia: 'Punto 0 · Salida',
      descripcion:
        'Llegada escalonada de los automóviles inscritos, entrega de dorsales y placas oficiales del rally, y apertura al público para contemplar los vehículos.',
    },
    {
      hora: '09:30 h',
      titulo: 'Reunión Técnica de Pilotos y Copilotos',
      ubicacion: 'Carpa de Organización · Paseo del Prado',
      distancia: 'Breve sesión informativa',
      descripcion:
        'Entrega del libro de ruta (roadbook), repaso de las medias de velocidad de regularidad y comprobación de cronómetros antes de arrancar motores.',
    },
    {
      hora: '10:00 h',
      titulo: 'Inicio del Recorrido · Etapa Norte',
      ubicacion: 'Madrid – Colmenar Viejo – Puerto de Canencia',
      distancia: '68 km · Tramo cronometrado',
      descripcion:
        'Banderazo de salida del primer participante con intervalos de 30 segundos. Subida panorámica por carreteras secundarias de la Sierra de Guadarrama.',
      destacado: true,
    },
    {
      hora: '12:00 h',
      titulo: 'Parada de Reagrupamiento y Avituallamiento',
      ubicacion: 'Plaza Mayor de Rascafría',
      distancia: '68 km acumulados',
      descripcion:
        'Estacionamiento reservado en el casco histórico, descanso para los equipos y exposición abierta para vecinos y aficionados de la sierra.',
    },
    {
      hora: '13:15 h',
      titulo: 'Etapa de Regreso · Valle del Lozoya',
      ubicacion: 'Rascafría – Miraflores de la Sierra – El Pardo',
      distancia: '74 km · Regularidad clásica',
      descripcion:
        'Segundo sector de navegación con controles de paso secretos y paisajes de montaña en dirección sur hacia el Monte de El Pardo.',
      destacado: true,
    },
    {
      hora: '15:00 h',
      titulo: 'Llegada a Meta, Comida de Hermandad y Trofeos',
      ubicacion: 'Recinto Histórico · Madrid',
      distancia: '142 km totales',
      descripcion:
        'Recepción final de todos los vehículos, comida oficial para participantes y entrega de premios al vehículo mejor conservado y ganadores de regularidad.',
    },
  ];
}
