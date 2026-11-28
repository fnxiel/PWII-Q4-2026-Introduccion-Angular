import { Component, Input } from '@angular/core';
import { IGrupoEnlaces } from '../interfaces/IGrupoEnlaces';
import { IEnlaceMenuLateral } from '../interfaces/IEnlaceMenuLateral';
import { EnlaceMenuLateral } from '../enlace-menu-lateral/enlace-menu-lateral';


@Component({
  selector: 'app-grupo-enlaces',
  imports: [EnlaceMenuLateral],
  templateUrl: './grupo-enlaces.html',
  styleUrl: './grupo-enlaces.css',
})
export class GrupoEnlaces implements IGrupoEnlaces {
  @Input() id: number = 0;
  @Input() titulo?: string | undefined;
  @Input() enlaces: IEnlaceMenuLateral[] = [];
}
