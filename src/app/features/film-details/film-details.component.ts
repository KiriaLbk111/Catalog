import { ChangeDetectionStrategy, Component, computed, EventEmitter, Input, Output } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { catchError, of, switchMap } from "rxjs";
import { CatalogService } from "../../core/catalog.service";
import { animate, style, transition, trigger } from "@angular/animations";

@Component({
    selector: 'app-film-details',
    standalone: true,
    templateUrl: './film-details.component.html',
    styleUrl: './film-details.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilmDetailsComponent {
    @Input() filmId: number | null = null;
    @Output() closeFilm = new EventEmitter<number>();
    private filmIdSignal = computed(() => this.filmId);

    film = toSignal(
    toObservable(this.filmIdSignal).pipe(
      switchMap(id =>
        id != null
          ? this.filmService.getFilmById(id).pipe(
              catchError(() => of(null))
            )
          : of(null)
      )
    ),
    { initialValue: null }
    );

    isLoading = computed(() => this.filmId != null && this.film() === null);

    constructor(private filmService: CatalogService) {}

    close() {
        if(this.filmId !== null) {
            this.closeFilm.emit(this.filmId);
        }
    }
}