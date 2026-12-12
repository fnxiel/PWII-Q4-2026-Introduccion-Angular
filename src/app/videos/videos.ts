import { Component, OnInit, signal } from '@angular/core';
import { Notificaciones } from '../notificaciones';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-videos',
  imports: [],
  templateUrl: './videos.html',
  styleUrl: './videos.css',
})
export class Videos implements OnInit {

  idVideo = signal<number | undefined>(undefined);

  videos: any[] = [
    { id: 1, titulo: 'Video 1', descripcion: 'Descripción del Video 1' },
    { id: 2, titulo: 'Video 2', descripcion: 'Descripción del Video 2' },
    { id: 3, titulo: 'Video 3', descripcion: 'Descripción del Video 3' },
  ];

  constructor(public servicioNotificaciones: Notificaciones,
    public activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    console.log(this.activatedRoute.queryParams.subscribe((params) => {
      const id = params['id'];
      this.idVideo.set(id);
      console.log('Id del video: ', id);
      const resultado = this.videos.filter((v) => v.id == id);
      console.log('Video encontrado: ', resultado);
    }));
  }

}
