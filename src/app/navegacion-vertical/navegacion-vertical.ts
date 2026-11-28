import { Component, Input } from '@angular/core';
import { INavegacionVertical } from '../interfaces/INavegacionVertical';
import { IGrupoEnlaces } from '../interfaces/IGrupoEnlaces';
import { GrupoEnlaces } from '../grupo-enlaces/grupo-enlaces';

@Component({
  selector: 'app-navegacion-vertical',
  imports: [GrupoEnlaces],
  templateUrl: './navegacion-vertical.html',
  styleUrl: './navegacion-vertical.css',
})
export class NavegacionVertical implements INavegacionVertical {
  @Input() grupos: IGrupoEnlaces[] = [];
  @Input() footerMenu: string = 'Todos los derechos reservados © 2026';
  @Input() accionMenu: string = 'Iniciar sesión';
}
