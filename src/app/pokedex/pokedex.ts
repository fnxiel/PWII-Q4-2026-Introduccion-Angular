import { Component, OnInit, signal } from '@angular/core';
import { Pokeapi } from '../pokeapi';
import { IPokemons } from '../interfaces/IPokemons';

@Component({
  selector: 'app-pokedex',
  imports: [],
  templateUrl: './pokedex.html',
  styleUrl: './pokedex.css',
})
export class Pokedex implements OnInit {
  listadoPokemons = signal<IPokemons | undefined>(undefined);

  constructor(public pokeapi: Pokeapi) { }

  ngOnInit(): void {
    this.pokeapi.listPokemons().subscribe((data: IPokemons) => {
      this.listadoPokemons.set(data);
    });
  }

}
