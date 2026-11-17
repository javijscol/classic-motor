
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
        path: 'itinerarios',
        component: Itinerarios
    },
    {
        path: 'Registro',
        component: Registro
    },
    {
        path: 'guia-de-estilos',
        component: GuiaDeEstilos
    },
    {
        path: '**',
        redirectTo: ''
    }
];