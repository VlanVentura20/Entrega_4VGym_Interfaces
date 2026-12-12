import { Component, OnInit, signal, computed } from '@angular/core';
import { CardMonitor } from '../card-monitor/card-monitor';
import { PopUpNuevoMonitor } from '../pop-up-nuevo-monitor/pop-up-nuevo-monitor';
import { MonitorService } from '../services/monitor-service';
import { MonitorModel } from '../models/MonitorsModel';

@Component({
  imports: [CardMonitor, PopUpNuevoMonitor],
  selector: 'app-page-monitores',
  styleUrl: './page-monitores.scss',
  templateUrl: './page-monitores.html',
})
export class PageMonitores implements OnInit {

  monitores = signal<MonitorModel[]>([]);
  busqueda = signal('');
  posicion = signal(0);

  mostrarPopup = signal(false);
  monitorSeleccionado = signal<MonitorModel | null>(null);

  monitoresFiltrados = computed(() => {
    const texto = this.busqueda().toLowerCase().trim();

    return this.monitores().filter(monitor => {
      return monitor.name.toLowerCase().includes(texto);
    });
  });

  monitoresVisibles = computed(() => {
    return this.monitoresFiltrados().slice(
      this.posicion(),
      this.posicion() + 3
    );
  });

  constructor(private monitorService: MonitorService) { }

  ngOnInit(): void {
    this.cargarMonitores();
  }

  cargarMonitores(): void {
    this.monitorService.getMonitors().subscribe({
      next: (datos) => {
        this.monitores.set(datos);
        this.posicion.set(0);
      }
    });
  }

  buscar(event: Event): void {
    const texto = (event.target as HTMLInputElement).value;

    this.busqueda.set(texto);
    this.posicion.set(0);
  }

  anterior(): void {
    if (this.posicion() > 0) {
      this.posicion.update(posicion => posicion - 1);
    }
  }

  siguiente(): void {
    if (this.posicion() + 3 < this.monitoresFiltrados().length) {
      this.posicion.update(posicion => posicion + 1);
    }
  }

  crearMonitor(): void {
    this.monitorSeleccionado.set(null);
    this.mostrarPopup.set(true);
  }

  editarMonitor(monitor: MonitorModel): void {
    this.monitorSeleccionado.set(monitor);
    this.mostrarPopup.set(true);
  }

  eliminarMonitor(id: number): void {
    this.monitorService.deleteMonitor(id).subscribe({
      next: () => {
        this.monitores.update(monitores =>
          monitores.filter(monitor => monitor.id !== id)
        );

        if (this.posicion() > 0 && this.posicion() >= this.monitoresFiltrados().length) {
          this.posicion.update(posicion => posicion - 1);
        }
      }
    });
  }

  cerrarPopup(): void {
    this.mostrarPopup.set(false);
    this.monitorSeleccionado.set(null);
  }

  monitorGuardado(): void {
    this.cerrarPopup();
    this.cargarMonitores();
  }
}