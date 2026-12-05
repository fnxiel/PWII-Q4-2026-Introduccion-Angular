import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { INavegacionVertical } from './interfaces/INavegacionVertical';
import { ListadoNotificaciones } from './listado-notificaciones/listado-notificaciones';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink,  ListadoNotificaciones],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('introduccion-angular');
  protected readonly descripcion = signal('Este es un proyecto de introducción a Angular');

  detalle: string = 'Mas informacion sobre el proyecto';

  
}
