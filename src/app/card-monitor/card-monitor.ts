import { Component, input, output } from '@angular/core';
import { MonitorModel } from '../models/MonitorsModel';

@Component({
  imports: [],
  selector: 'app-card-monitor',
  styleUrl: './card-monitor.scss',
  templateUrl: './card-monitor.html',
})
export class CardMonitor {

  monitor = input.required<MonitorModel>();

  editar = output<MonitorModel>();
  eliminar = output<number>();

  editarMonitor(): void {
    this.editar.emit(this.monitor());
  }

  eliminarMonitor(): void {
    this.eliminar.emit(this.monitor().id);
  }
}