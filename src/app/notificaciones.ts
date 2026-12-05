import { Injectable } from '@angular/core';
import { INotificacion } from './interfaces/INotificacion';

@Injectable({
  providedIn: 'root',
})
export class Notificaciones {
  titulo: string = 'Servicio de Notificaciones';
  notificaciones: INotificacion[] = [];

  agregarNotificacion(notificacion: INotificacion) {
    this.notificaciones.push(notificacion);
  }

  limpiarNotificaciones() {
    this.notificaciones = [];
  }
}
