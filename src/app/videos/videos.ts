import { Component } from '@angular/core';
import { Notificaciones } from '../notificaciones';

@Component({
  selector: 'app-videos',
  imports: [],
  templateUrl: './videos.html',
  styleUrl: './videos.css',
})
export class Videos {

  constructor(public servicioNotificaciones: Notificaciones) { }
}
