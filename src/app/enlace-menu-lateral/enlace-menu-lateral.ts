import { Component, Input } from '@angular/core';
import { IEnlaceMenuLateral } from '../interfaces/IEnlaceMenuLateral';

@Component({
  selector: 'app-enlace-menu-lateral',
  imports: [],
  templateUrl: './enlace-menu-lateral.html',
  styleUrl: './enlace-menu-lateral.css',
})
export class EnlaceMenuLateral implements IEnlaceMenuLateral {
  @Input() icono: string = 'angular';
  @Input() nombre: string = 'Introducción a Angular';
  @Input() url: string = './introduccion-angular';

  // constructor(icono: string, nombre: string, url: string) {
  //   this.icono = icono;
  //   this.nombre = nombre;
  //   this.url = url;
  // }

}
