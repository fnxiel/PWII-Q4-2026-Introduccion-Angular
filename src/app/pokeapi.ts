import  {HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPokemons } from './interfaces/IPokemons';

@Injectable({
  providedIn: 'root',
})
export class Pokeapi {
  private urlBase = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  listPokemons() {
    return this.http.get<IPokemons>(`${this.urlBase}/pokemon`);
  }

}
