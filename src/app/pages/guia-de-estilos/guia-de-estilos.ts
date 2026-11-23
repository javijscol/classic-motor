import { Component } from '@angular/core';
import { VehicleCard } from '../../components/vehicle-card/vehicle-card';
import { Vehiculo } from '../../services/vehiculos';

interface MuestraColor {
  nombre: string;
  variable: string;
  hex: string;
  uso: string;
  textoClaro?: boolean;
}

@Component({
  selector: 'app-guia-de-estilos',
  standalone: true,
  imports: [VehicleCard],
  templateUrl: './guia-de-estilos.html',
  styleUrl: './guia-de-estilos.scss',
})
export class GuiaDeEstilos {
  colores: MuestraColor[] = [
    {
      nombre: 'British Racing Green',
      variable: '$color-principal',
      hex: '#1B4332',
      uso: 'Cabeceras, títulos principales, botones primarios y bordes de énfasis.',
      textoClaro: true,
    },
    {
      nombre: 'Rojo Burdeos Clásico',
      variable: '$color-secundario',
      hex: '#7A1C24',
      uso: 'Etiquetas de categoría, alertas, acciones de borrado y estados hover.',
      textoClaro: true,
    },
    {
      nombre: 'Dorado / Cromo Cálido',
      variable: '$color-acento',
      hex: '#C59B27',
      uso: 'Filetes decorativos, subtítulos sobre verde y detalles de contraste.',
      textoClaro: false,
    },
    {
      nombre: 'Cuero Tostado',
      variable: '$color-cuero',
      hex: '#6F4E37',
      uso: 'Etiquetas técnicas, años de fabricación y metadatos secundarios.',
      textoClaro: true,
    },
    {
      nombre: 'Crema Papel / Marfil',
      variable: '$color-fondo',
      hex: '#FAF8F5',
      uso: 'Fondo general de la aplicación y campos de entrada.',
      textoClaro: false,
    },
    {
      nombre: 'Superficie Pergamino',
      variable: '$color-superficie',
      hex: '#F2EDE4',
      uso: 'Tarjetas, bloques de formulario y contenedores destacados.',
      textoClaro: false,
    },
  ];

  vehiculoMuestra: Vehiculo = {
    id: 999,
    marca: 'Jaguar',
    modelo: 'E-Type Series 1',
    anio: 1961,
    categoria: 'Gran Turismo',
    potencia: '265 CV',
    imagen: 'imagenes/porsche-911.jpg',
    alt: 'Muestra visual de tarjeta de vehículo clásico',
    destacado: true,
    historial:
      'Componente reutilizable de tarjeta con imagen superior, etiqueta de categoría, ficha rápida y bloque de historial.',
  };
}