import { Component, input, output } from '@angular/core';
import { ActivityModel } from '../models/ActivityModel';

@Component({
    imports: [],
    selector: 'app-card-actividad',
    styleUrl: './card-actividad.scss',
    templateUrl: './card-actividad.html',
})
export class CardActividad {

    actividad = input<ActivityModel | null>(null);

    borrar = output<number>();
    editar = output<ActivityModel>();
    nuevo = output<void>();

    borrarActividad(): void {
        if (this.actividad()) {
            this.borrar.emit(this.actividad()!.id);
        }
    }

    editarActividad(): void {
        if (this.actividad()) {
            this.editar.emit(this.actividad()!);
        }
    }

    nuevaActividad(): void {
        this.nuevo.emit();
    }
}