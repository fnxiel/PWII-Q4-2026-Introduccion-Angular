import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavegacionVertical } from './navegacion-vertical/navegacion-vertical';
import { INavegacionVertical } from './interfaces/INavegacionVertical';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavegacionVertical],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('introduccion-angular');
  protected readonly descripcion = signal('Este es un proyecto de introducción a Angular');

  detalle: string = 'Mas informacion sobre el proyecto';

  protected readonly enlacesMenuLateral: INavegacionVertical = {
    grupos: [{
      //'Enlaces de companias'
      id: 1,
      enlaces: [{
        icono: 'https://th.bing.com/th/id/OIP.qpbbotZNeZ8NHGoC5KzeuwHaHa?w=185&h=185&c=7&r=0&o=7&pid=1.7&rm=3',
        nombre: 'Youtube',
        url: 'https://youtube.com'
      },
      {
        icono: 'https://www.bing.com/th/id/OIP.HgH-NjiOdFOrkmwjsZCCfAHaHl?w=193&h=197&c=8&rs=1&qlt=90&o=6&pid=ImgAns&rm=2',
        nombre: 'Google',
        url: 'https://google.com'
      },
      {
        icono: 'https://www.bing.com/th/id/OIP.Gs4pHyp51cBDvEW0xyNbVgHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&pid=ImgAns&rm=2',
        nombre: 'Microsoft',
        url: 'https://microsoft.com'
      }]
    },
    {
      id: 2,
      titulo: 'Herramientas',
      enlaces: [{
        icono: 'https://th.bing.com/th/id/OIP.gvI-qoVKgyrsnycYK_AZIwHaHa?w=177&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
        nombre: 'Angular',
        url: 'https://angular.dev'
      },
      {
        icono: 'https://th.bing.com/th/id/OIP.eBnSJTFfIBedYR4lU_x16gHaGl?w=188&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
        nombre: 'React',
        url: 'https://reactjs.org'
      }
      ]
    },
    {
      id: 3,
      titulo: 'Aprender sobre angular',
      enlaces: [{
        icono: 'https://th.bing.com/th/id/OIP.gvI-qoVKgyrsnycYK_AZIwHaHa?w=177&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
        nombre: 'Como instalar angular',
        url: 'https://angular.dev/installation'
      },
     {
        icono: 'https://th.bing.com/th/id/OIP.gvI-qoVKgyrsnycYK_AZIwHaHa?w=177&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
        nombre: 'Componentes',
        url: 'https://angular.dev/guide/components'
      }
      ]
    }
    ],
    footerMenu: 'Todos los derechos reservados © 2026',
    accionMenu: 'Iniciar sesión'
  };

  agregarGrupoEnlace(){
    this.enlacesMenuLateral.grupos.push({
      id: this.enlacesMenuLateral.grupos.length + 1,
      titulo: "Nuevo grupo de enlaces",
      enlaces: [{
        icono: 'https://th.bing.com/th/id/OIP.gvI-qoVKgyrsnycYK_AZIwHaHa?w=177&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
        nombre: 'Nuevo enlace',
        url: './nuevo-enlace'
      }]
    })
  }

  agregarEnlaceGrupo(id: number){
    this.enlacesMenuLateral.grupos.find(grupo => grupo.id === id)?.enlaces.push({
      icono: 'https://th.bing.com/th/id/OIP.gvI-qoVKgyrsnycYK_AZIwHaHa?w=177&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
      nombre: `Nuevo enlace`,
      url: `./nuevo-enlace`
    })
  }
}
