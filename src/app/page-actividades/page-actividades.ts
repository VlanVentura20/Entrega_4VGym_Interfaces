import { Component, signal } from '@angular/core';
import { CardActividad } from '../card-actividad/card-actividad';
import { MatCalendar } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';

@Component({
    imports: [CardActividad, MatCalendar, MatCardModule],
    selector: 'app-actividades',
    templateUrl: './page-actividades.html',
    styleUrl: './page-actividades.scss'
})
export class PageActividades {

    fechaSeleccionada = signal<Date | null>(new Date());

    cambiarDia(cantidad: number) {
        const fecha = new Date(this.fechaSeleccionada()!);

        fecha.setDate(fecha.getDate() + cantidad);

        this.fechaSeleccionada.set(fecha);
    }

    diaSeleccionado(): string {
        return this.fechaSeleccionada()!.toLocaleDateString('es-ES', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }
}