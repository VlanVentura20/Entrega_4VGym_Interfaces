import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MonitorModel } from '../models/MonitorsModel';

@Injectable({
    providedIn: 'root'
})
export class MonitorService {

    private apiUrl = 'http://localhost:3000/monitors';

    constructor(private http: HttpClient) {}

    getMonitors(): Observable<MonitorModel[]> {
        return this.http.get<MonitorModel[]>(this.apiUrl);
    }

    createMonitor(monitor: Omit<MonitorModel, 'id'>): Observable<MonitorModel> {
        return this.http.post<MonitorModel>(this.apiUrl, monitor);
    }

    updateMonitor(id: number, monitor: MonitorModel): Observable<MonitorModel> {
        return this.http.put<MonitorModel>(`${this.apiUrl}/${id}`, monitor);
    }

    deleteMonitor(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}