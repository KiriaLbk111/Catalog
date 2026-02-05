import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { FilmInterface } from "../interfaces/film.interface";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})
export class CatalogService {

    constructor(
        private http: HttpClient
    ) {}

    getFilms(search?: string): Observable<FilmInterface[]> {
        const url = search
        ? `http://localhost:3000/films?title_like=${encodeURIComponent(search)}`
        : 'http://localhost:3000/films';
        return this.http.get<FilmInterface[]>(url);
    }

    getFilmById(id: number): Observable<FilmInterface> {
        return this.http.get<FilmInterface>(`http://localhost:3000/films/${id}`);
    }
}