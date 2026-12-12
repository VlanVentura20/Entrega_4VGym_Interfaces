import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ActivityTypeModel } from '../models/ActivityTypeModel';

@Injectable({
    providedIn: 'root'
})
export class ActivityTypeService {

    private apiUrl = 'http://localhost:3000/activity-types';

    constructor(private http: HttpClient) {}

    getActivityTypes(): Observable<ActivityTypeModel[]> {
        return this.http.get<any[]>(this.apiUrl).pipe(
            map(types => types.map(type =>
                new ActivityTypeModel(
                    type.id,
                    type.name,
                    type['number-monitors']
                )
            ))
        );
    }
}