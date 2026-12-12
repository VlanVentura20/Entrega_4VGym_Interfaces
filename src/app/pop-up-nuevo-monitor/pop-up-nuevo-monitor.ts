import { Component, OnInit, input, output, signal } from '@angular/core';
import { MonitorModel } from '../models/MonitorsModel';
import { MonitorService } from '../services/monitor-service';

@Component({
  imports: [],
  selector: 'app-pop-up-nuevo-monitor',
  styleUrl: './pop-up-nuevo-monitor.scss',
  templateUrl: './pop-up-nuevo-monitor.html',
})
export class PopUpNuevoMonitor implements OnInit {

  monitor = input<MonitorModel | null>(null);

  cerrar = output<void>();
  guardado = output<void>();

  nombre = signal('');
  email = signal('');
  telefono = signal('');
  foto = signal('');

  error = signal('');

  constructor(private monitorService: MonitorService) { }

  ngOnInit(): void {
    if (this.monitor()) {
      this.nombre.set(this.monitor()!.name);
      this.email.set(this.monitor()!.email);
      this.telefono.set(this.monitor()!.phone);
      this.foto.set(this.monitor()!.photo);
    }
  }

  aceptar(): void {
    this.error.set('');

    if (!this.nombre().trim() || !this.email().trim() || !this.telefono().trim()) {
      this.error.set('Rellena todos los campos obligatorios.');
      return;
    }

    const datosMonitor = {
      name: this.nombre(),
      email: this.email(),
      phone: this.telefono(),
      photo: this.foto()
    };

    if (this.monitor()) {

      const monitorActualizado = new MonitorModel(
        this.monitor()!.id,
        datosMonitor.name,
        datosMonitor.email,
        datosMonitor.phone,
        datosMonitor.photo
      );

      this.monitorService.updateMonitor(this.monitor()!.id, monitorActualizado).subscribe({
        next: () => {
          this.guardado.emit();
        },
        error: () => {
          this.error.set('No se ha podido actualizar el monitor.');
        }
      });

    } else {

      this.monitorService.createMonitor(datosMonitor).subscribe({
        next: () => {
          this.guardado.emit();
        },
        error: () => {
          this.error.set('No se ha podido crear el monitor.');
        }
      });

    }
  }
}