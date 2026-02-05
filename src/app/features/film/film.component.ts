import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from "@angular/core";
import { FilmInterface } from "../../interfaces/film.interface";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'app-film',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './film.component.html',
    styleUrl: './film.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class FilmComponent {
    @Input() film?: FilmInterface;
    @Output() emitFilmId = new EventEmitter<number>();

    constructor() {}

    emitFilm() {
        this.emitFilmId.emit(this.film?.id);
    }
}