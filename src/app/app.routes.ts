
import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Vehiculos } from './pages/vehiculos/vehiculos';
import { Itinerarios } from './pages/itinerarios/itinerarios';
import { Registro } from './pages/registro/registro';
import { GuiaDeEstilos } from './pages/guia-de-estilos/guia-de-estilos';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'vehiculos',
        component: Vehiculos
    },
    {
        path: 'itinerario',
        component: Itinerarios
    },
    {
        path: 'inscripcion',
        component: Registro
    },
    {
        path: 'guia-estilo',
        component: GuiaDeEstilos
    },
    {
        path: '**',
        redirectTo: ''
    }
];