import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PokemonserviceService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:3000/api.pokemon';

  //state management using signal
  pokemonList = signal<any[]>([]);

  fetchPokemon() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => this.pokemonList.set(data))
  }

  savePokemon(data: any){
    return this.http.post(this.apiUrl, data);
  }
}
