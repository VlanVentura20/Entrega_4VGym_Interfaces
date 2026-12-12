import { Component, signal, OnInit } from '@angular/core';
import { CardActividad } from '../card-actividad/card-actividad';
import { MatCalendar } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';
import { ActivityService } from '../services/activity-service';
import { ActivityModel } from '../models/ActivityModel';
import { PopUpNuevaActividad } from '../pop-up-nueva-actividad/pop-up-nueva-actividad';

@Component({
    imports: [CardActividad, MatCalendar, MatCardModule, PopUpNuevaActividad],
    selector: 'app-actividades',
    templateUrl: './page-actividades.html',
    styleUrl: './page-actividades.scss'
})
export class PageActividades implements OnInit {

    fechaSeleccionada = signal<Date | null>(new Date());
    actividades = signal<ActivityModel[]>([]);

    constructor(private activityService: ActivityService) { }

    ngOnInit(): void {
        this.cargarActividades();
    }

    cargarActividades(): void {
        const fecha = this.fechaSeleccionada()!;

        const dia = String(fecha.getDate()).padStart(2, '0');
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const anio = fecha.getFullYear();

        const fechaFormateada = `${dia}-${mes}-${anio}`;

        this.activityService.getActivities(fechaFormateada).subscribe(data => {
            this.actividades.set(data);
        });
    }

    seleccionarFecha(fecha: Date | null): void {
        this.fechaSeleccionada.set(fecha);

        if (fecha) {
            this.cargarActividades();
        }
    }

    cambiarDia(cantidad: number): void {
        const fecha = new Date(this.fechaSeleccionada()!);

        fecha.setDate(fecha.getDate() + cantidad);

        this.fechaSeleccionada.set(fecha);
        this.cargarActividades();
    }

    diaSeleccionado(): string {
        return this.fechaSeleccionada()!.toLocaleDateString('es-ES', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    getActividad(hora: string): ActivityModel | null {
        const actividad = this.actividades().find(actividad => {
            const fecha = new Date(actividad.date_start);

            const horaActividad = `${String(fecha.getHours()).padStart(2, '0')}:${String(fecha.getMinutes()).padStart(2, '0')}`;

            return horaActividad === hora;
        });

        if (actividad) {
            return actividad;
        }

        return null;
    }

    mostrarPopup = signal(false);
    actividadSeleccionada = signal<ActivityModel | null>(null);

    borrarActividad(id: number): void {
        this.activityService.deleteActivity(id).subscribe(() => {
            this.actividades.update(actividades =>
                actividades.filter(actividad => actividad.id !== id)
            );
        });
    }

    editarActividad(actividad: ActivityModel): void {
        this.actividadSeleccionada.set(actividad);
        this.mostrarPopup.set(true);
    }

    nuevaActividad(): void {
        this.actividadSeleccionada.set(null);
        this.mostrarPopup.set(true);
    }

    cerrarPopup(): void {
        this.mostrarPopup.set(false);
        this.actividadSeleccionada.set(null);
    }
}