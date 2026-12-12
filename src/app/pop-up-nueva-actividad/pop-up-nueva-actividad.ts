import { Component, OnInit, input, output, signal } from '@angular/core';
import { ActivityService, ActivityRequest } from '../services/activity-service';
import { MonitorService } from '../services/monitor-service';
import { ActivityTypeService } from '../services/activity-type-service';
import { MonitorModel } from '../models/MonitorsModel';
import { ActivityTypeModel } from '../models/ActivityTypeModel';
import { ActivityModel } from '../models/ActivityModel';

@Component({
  selector: 'app-pop-up-nueva-actividad',
  imports: [],
  templateUrl: './pop-up-nueva-actividad.html',
  styleUrl: './pop-up-nueva-actividad.scss',
})
export class PopUpNuevaActividad implements OnInit {

  fecha = input.required<Date>();
  horaInicio = input.required<string>();
  actividad = input<ActivityModel | null>(null);

  cerrar = output<void>();
  creado = output<void>();

  tiposActividad = signal<ActivityTypeModel[]>([]);
  monitores = signal<MonitorModel[]>([]);

  tipoActividadSeleccionado = signal<number | null>(null);
  monitoresSeleccionados = signal<(number | null)[]>([]);

  error = signal('');

  constructor(
    private activityService: ActivityService,
    private monitorService: MonitorService,
    private activityTypeService: ActivityTypeService
  ) { }

  ngOnInit(): void {

    this.activityTypeService.getActivityTypes().subscribe({
      next: (datos) => {
        this.tiposActividad.set(datos);
      },
      error: () => {
        this.error.set('No se han podido cargar los tipos de actividad.');
      }
    });

    this.monitorService.getMonitors().subscribe({
      next: (datos) => {
        this.monitores.set(datos);
      },
      error: () => {
        this.error.set('No se han podido cargar los monitores.');
      }
    });

    if (this.actividad()) {
      const actividad = this.actividad()!;

      this.tipoActividadSeleccionado.set(actividad.activity_type.id);

      const seleccionados = Array(actividad.activity_type.number_monitors).fill(null);

      actividad.monitors.forEach((monitor, indice) => {
        seleccionados[indice] = monitor.id;
      });

      this.monitoresSeleccionados.set(seleccionados);
    }
  }

  seleccionarTipoActividad(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);

    if (id > 0) {
      this.tipoActividadSeleccionado.set(id);
    } else {
      this.tipoActividadSeleccionado.set(null);
    }

    let cantidad = 0;

    const tipo = this.tiposActividad().find(t => t.id === id);

    if (tipo) {
      cantidad = tipo.number_monitors;
    }

    this.monitoresSeleccionados.set(Array(cantidad).fill(null));
  }

  seleccionarMonitor(event: Event, indice: number): void {
    const seleccionados = [...this.monitoresSeleccionados()];
    const id = Number((event.target as HTMLSelectElement).value);

    if (id > 0) {
      seleccionados[indice] = id;
    } else {
      seleccionados[indice] = null;
    }

    this.monitoresSeleccionados.set(seleccionados);
  }

  aceptar(): void {
    this.error.set('');

    if (!this.tipoActividadSeleccionado()) {
      this.error.set('Selecciona un tipo de actividad.');
      return;
    }

    if (this.monitoresSeleccionados().some(id => id === null)) {
      this.error.set('Selecciona todos los monitores.');
      return;
    }

    let inicio: Date;

    if (this.actividad()) {
      inicio = new Date(this.actividad()!.date_start);
    } else {
      inicio = new Date(this.fecha());

      const [horas, minutos] = this.horaInicio().split(':').map(Number);
      inicio.setHours(horas, minutos, 0, 0);
    }

    let fin: Date;

    if (this.actividad()) {
      fin = new Date(this.actividad()!.date_end);
    } else {
      fin = new Date(inicio);
      fin.setMinutes(fin.getMinutes() + 90);
    }

    const nuevaActividad: ActivityRequest = {
      activity_type_id: this.tipoActividadSeleccionado()!,
      monitors_id: this.monitoresSeleccionados() as number[],
      date_start: this.formatearFecha(inicio),
      date_end: this.formatearFecha(fin)
    };

    if (this.actividad()) {
      this.activityService.updateActivity(this.actividad()!.id, nuevaActividad).subscribe({
        next: () => {
          this.creado.emit();
        },
        error: () => {
          this.error.set('No se ha podido actualizar la actividad.');
        }
      });
    } else {
      this.activityService.createActivity(nuevaActividad).subscribe({
        next: () => {
          this.creado.emit();
        },
        error: () => {
          this.error.set('No se ha podido crear la actividad.');
        }
      });
    }
  }

  private formatearFecha(fecha: Date): string {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    const horas = String(fecha.getHours()).padStart(2, '0');
    const minutos = String(fecha.getMinutes()).padStart(2, '0');

    return `${anio}-${mes}-${dia}T${horas}:${minutos}:00`;
  }
}
