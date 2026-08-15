import { RequestStatus } from "./types.js";
export class BaseRequest {
    id;
    status;
    employeeName;
    _days;
    static Counter = 0;
    constructor(employeeName, days) {
        BaseRequest.Counter++;
        this.id = BaseRequest.Counter;
        this.status = RequestStatus.pending;
        this.employeeName = employeeName;
        this._days = days;
    }
    getDetails() {
        return `Request ID: ${this.id}, Employee Name: ${this.employeeName}, Days: ${this._days}, Status: ${this.status}`;
    }
    approve() {
        return this.status = RequestStatus.approved;
    }
}
export class LeaveRequest extends BaseRequest {
    reason;
    constructor(employeeName, days, reason = "Not specified") {
        super(employeeName, days);
        this.reason = reason;
    }
    getDetails() {
        return `${super.getDetails()}, Reason: ${this.reason}`;
    }
}
export class StoreData {
    data = [];
    add(item) {
        this.data.push(item);
    }
    getAll() {
        return this.data;
    }
    acceptLeaveRequest(id) {
    }
}
