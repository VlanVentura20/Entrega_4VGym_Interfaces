import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivityModel } from '../models/ActivityModel';

@Injectable({
    providedIn: 'root'
})
export class ActivityTypeService {

    private apiUrl = 'http://localhost:3000/activities';

    constructor(private http: HttpClient) {}

    getActivities(date?: string): Observable<ActivityModel[]> {
        let url = this.apiUrl;

        if (date) {
            url += `?date=${date}`;
        }

        return this.http.get<ActivityModel[]>(url);
    }

    createActivity(activity: ActivityRequest): Observable<ActivityModel> {
        return this.http.post<ActivityModel>(this.apiUrl, activity);
    }

    updateActivity(id: number, activity: ActivityRequest): Observable<ActivityModel> {
        return this.http.put<ActivityModel>(`${this.apiUrl}/${id}`, activity);
    }

    deleteActivity(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}

export interface ActivityRequest {
    activity_type_id: number;
    monitors_id: number[];
    date_start: string;
    date_end: string;
}