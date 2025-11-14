import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnimalService {

  private apiUrl = 'https://api.example.com/animals'; // Asegúrate de que la URL sea correcta

  constructor(private http: HttpClient) {}

  // Método para registrar un nuevo animal
  newAnimal(animal: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/new`, animal);  // Asegúrate de que esta ruta sea correcta
  }

  // Método para obtener todos los animales
  getAllAnimalsData(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}
