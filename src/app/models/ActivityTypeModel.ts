export class ActivityTypeModel {
    id: number;
    name: string;
    number_monitors: number;

    constructor(id: number, name: string, number_monitors: number) {
        this.id = id;
        this.name = name;
        this.number_monitors = number_monitors;
    }
}