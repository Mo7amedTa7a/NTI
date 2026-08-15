export enum RequestType {
    leave = 1,
    permission = 2
}

export enum RequestStatus {
    pending = "PENDING",
    approved = "APPROVED",
    rejected = "REJECTED"
}

export type Employee = {
    id: number;
    name: string;
}

export interface IRequest {
    id: number;
    status: RequestStatus;
    getDetails(): string;
}