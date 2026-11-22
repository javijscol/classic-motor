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
}

@Injectable({
    providedIn: 'root',
})

export class VehiculosService{
    private http = inject(HttpClient);

    private listaVehiculos = signal<Vehiculo[]>([]);
    filtroBusqueda = signal<string>('');
    filtroCategoria = signal<string>('Todas');

    totalVehiculos = computed(() => this.listaVehiculos().length);

    categoriasDisponibles = computed(() => {
    const unicas = new Set(this.listaVehiculos().map((v) => v.categoria));
    return ['Todas', ...Array.from(unicas)];
    });

    limpiarFiltros(): void {
    this.filtroBusqueda.set('');
    this.filtroCategoria.set('Todas');
    }

    vehiculosDestacados = computed(() =>
        this.listaVehiculos()
            .filter((v) => v.destacado)
            .slice(0, 4)
    );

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
        this.http.get<Vehiculo[]>('/data/vehiculos.json').subscribe({
        next: (datos) => this.listaVehiculos.set(datos),
        error: (err) => console.error('Error al cargar vehiculos.json:', err),
        });
    }
}
