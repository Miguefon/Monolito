import { Routes } from '@angular/router';
import { AppSideLoginComponent } from './presentation/pages/authentication/side-login.component';
import { VerComentariosComponent } from './presentation/pages/comentarios/ver-comentarios/ver-comentarios.component';
import { CrearComentariosComponent } from './presentation/pages/comentarios/crear-comentarios/crear-comentarios.component';
import { MenuVecinoComponent } from './presentation/pages/menu/menuVecino.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'authentication/login',
        pathMatch: 'full'
    },
    {
        path: 'authentication/login',
        component: AppSideLoginComponent
    },
    {
        path: 'comentarios',
        component: VerComentariosComponent
    },
    {
        path: 'comentarios/crear',
        component: CrearComentariosComponent
    },
    {
        path: 'menu/vecino',        // ✅ movido ANTES del **
        component: MenuVecinoComponent
    },
    {
        path: '**',                 // ✅ siempre al final
        redirectTo: 'authentication/login'
    }
];