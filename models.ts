import { IRequest, RequestStatus } from "./types.js";


export class BaseRequest implements IRequest {

    public id: number;
    public status: RequestStatus;
    protected employeeName: string;
    private _days: number;

    static Counter: number = 0;

    constructor( employeeName: string, days: number) {
        BaseRequest.Counter++;
        this.id = BaseRequest.Counter;
        this.status = RequestStatus.pending;
        this.employeeName = employeeName;
        this._days = days;
    }

    getDetails(): string {
        return `Request ID: ${this.id}, Employee Name: ${this.employeeName}, Days: ${this._days}, Status: ${this.status}`;
    }

    approve(): RequestStatus{
        return this.status = RequestStatus.approved;
    }

}

export class LeaveRequest extends BaseRequest {
    reason: string;
    constructor(employeeName: string, days: number, reason: string ="Not specified") {
        super(employeeName, days);
        this.reason = reason;
    }

    getDetails(): string {
        return `${super.getDetails()}, Reason: ${this.reason}`;
    }
}


export class StoreData <T> {
    private data: T[] = [];

    add(item: T): void {
        this.data.push(item);
    }

    getAll(): T[] {
        return this.data;
    }

    acceptLeaveRequest(id: number): void{
        
    }

}