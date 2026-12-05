import { Component, Input } from "@angular/core";
import { INotificacion } from "../interfaces/INotificacion";

@Component({
  selector: 'app-notificacion',
  imports: [],
  templateUrl: './notificacion.html',
  styleUrl: './notificacion.css',
})
export class Notificacion implements INotificacion {
  @Input() titulo: string = '';
  @Input() descripcion: string = '';
  @Input() tipo: "info" | "advertencia" | "error" | "exito" = 'info';
  
}
