import {Routes} from '@angular/router';
import {authGuard} from "./core/guards/auth/auth-guard";

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import("./layouts/main-layout/main-layout").then(c => c.MainLayout),
        children: [
            {
                path: "",
                loadComponent: () => import("./features/pagina-principal/pagina-principal").then(c => c.PaginaPrincipal),
            }
        ]
    },

    {
        path: "app",
        loadComponent: () => import("./layouts/app-layout/app-layout").then(c => c.AppLayout),
        canActivate: [authGuard],
        children: [
            {
                path: "",
                loadComponent: () => import("./features/app/panel-control/panel-control").then(c => c.PanelControl),
            }
        ]
    },

    {path: '**', redirectTo: 'page-not-found', pathMatch: 'full'},

    {
        path: 'page-not-found',
        loadComponent: () => import("./features/not-found/not-found-404/not-found-404").then(c => c.NotFound404)
    }
];
