import { ChangeDetectionStrategy, Component, computed, effect, signal } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { catchError, debounceTime, distinctUntilChanged, finalize, of, switchMap, tap } from "rxjs";
import { FilmInterface } from "../../interfaces/film.interface";
import { CatalogService } from "../../core/catalog.service";
import { FilmComponent } from "../film/film.component";
import { FilmDetailsComponent } from "../film-details/film-details.component";
import { FormsModule } from "@angular/forms";

@Component({
    selector: 'app-catalog-list',
    standalone: true,
    imports: [FilmComponent, FilmDetailsComponent, FormsModule],
    templateUrl: './catalog-list.component.html',
    styleUrl: './catalog-list.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CatalogListComponent {
    searchQuery = signal('');
    loading = signal(false);

    selectedFilm = signal<number | null>(null);
    isModalOpen = signal(false);

    filmsSignal = toSignal(
        toObservable(this.searchQuery).pipe(
            tap(() => this.loading.set(true)),
            debounceTime(2000),
            distinctUntilChanged(),
            switchMap(query =>
                this.catalogService.getFilms(query.trim() ? query : '')
                .pipe(
                    finalize(() => {
                        this.loading.set(false);
                    })
                )
            ),
            catchError(err => {
                console.error('Fetch error:', err);
                return of([]);
            })
        ),
        { initialValue: [] }
    );

    constructor(private catalogService: CatalogService) {}

    openMovie(filmId: number) {
        this.selectedFilm.set(filmId);
        this.isModalOpen.set(true);
    }

    closeFilmDetails(filmId: number) {
        this.isModalOpen.set(false);
    }
}