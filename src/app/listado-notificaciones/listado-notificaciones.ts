import { Component, OnInit } from '@angular/core';
import { Notificaciones } from '../notificaciones';
import { Notificacion } from '../notificacion/notificacion';

@Component({
  selector: 'app-listado-notificaciones',
  imports: [Notificacion],
  templateUrl: './listado-notificaciones.html',
  styleUrl: './listado-notificaciones.css',
})
export class ListadoNotificaciones implements OnInit {

  constructor(public servicioNotificaciones: Notificaciones) { }

  ngOnInit(): void {

  }

}
