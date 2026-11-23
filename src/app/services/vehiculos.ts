import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Vehiculo {
  id: number;
  marca: string;
  modelo: string;
  anio: number;
  categoria: string;
  potencia: string;
  imagen: string;
  alt: string;
  destacado: boolean;
  historial: string;
  inscritoPorUsuario?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class VehiculosService {
  private http = inject(HttpClient);
  private readonly claveStorage = 'classic_motor_inscritos';

  private listaVehiculos = signal<Vehiculo[]>([]);
  filtroBusqueda = signal<string>('');
  filtroCategoria = signal<string>('Todas');

  totalVehiculos = computed(() => this.listaVehiculos().length);

  vehiculosDestacados = computed(() =>
    this.listaVehiculos()
      .filter((v) => v.destacado)
      .slice(0, 4)
  );

  categoriasDisponibles = computed(() => {
    const unicas = new Set(this.listaVehiculos().map((v) => v.categoria));
    return ['Todas', ...Array.from(unicas)];
  });

  vehiculosFiltrados = computed(() => {
    const texto = this.filtroBusqueda().toLowerCase().trim();
    const categoria = this.filtroCategoria();

    return this.listaVehiculos().filter((v) => {
      const coincideTexto =
        v.marca.toLowerCase().includes(texto) ||
        v.modelo.toLowerCase().includes(texto) ||
        v.anio.toString().includes(texto);

      const coincideCategoria =
        categoria === 'Todas' || v.categoria === categoria;

      return coincideTexto && coincideCategoria;
    });
  });

  constructor() {
    this.cargarVehiculos();
  }

  private cargarVehiculos(): void {
    this.http.get<Vehiculo[]>('data/vehiculos.json').subscribe({
      next: (datosJson) => {
        const guardados = this.obtenerInscritosGuardados();
        this.listaVehiculos.set([...guardados, ...datosJson]);
      },
      error: (err) => console.error('Error al cargar vehiculos.json:', err),
    });
  }

  eliminarVehiculo(id: number): void {
    this.listaVehiculos.update((lista) => lista.filter((v) => v.id !== id));

    const guardados = this.obtenerInscritosGuardados().filter(
      (v) => v.id !== id
    );
    localStorage.setItem(this.claveStorage, JSON.stringify(guardados));
  }

  agregarVehiculo(nuevo: Omit<Vehiculo, 'id'>): Vehiculo {
    const actual = this.listaVehiculos();
    const siguienteId =
      actual.length > 0 ? Math.max(...actual.map((v) => v.id)) + 1 : 1;

    const vehiculoCreado: Vehiculo = {
      ...nuevo,
      id: siguienteId,
      inscritoPorUsuario: true,
    };

    // Actualizamos el Signal reactivamente (aparece al instante en el catálogo)
    this.listaVehiculos.update((lista) => [vehiculoCreado, ...lista]);

    // Guardamos los inscritos en localStorage para que no se pierdan al recargar
    const guardados = this.obtenerInscritosGuardados();
    localStorage.setItem(
      this.claveStorage,
      JSON.stringify([vehiculoCreado, ...guardados])
    );

    return vehiculoCreado;
  }

  limpiarFiltros(): void {
    this.filtroBusqueda.set('');
    this.filtroCategoria.set('Todas');
  }

  private obtenerInscritosGuardados(): Vehiculo[] {
    try {
      const raw = localStorage.getItem(this.claveStorage);
      if (!raw) return [];
      const lista = JSON.parse(raw) as Vehiculo[];
      return lista.map((v) => ({ ...v, inscritoPorUsuario: true }));
    } catch {
      return [];
    }
  }
}