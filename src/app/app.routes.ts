import { Routes } from '@angular/router';
import { PaginaPrincipal } from './pagina-principal/pagina-principal';
import { Videos } from './videos/videos';

export const routes: Routes = [{
    path: '',
    component: PaginaPrincipal,
},
{
    path: 'pagina-principal',
    component: PaginaPrincipal,
},
{
    path: 'videos',
    component: Videos,
}];
