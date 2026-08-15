export var RequestType;
(function (RequestType) {
    RequestType[RequestType["leave"] = 1] = "leave";
    RequestType[RequestType["permission"] = 2] = "permission";
})(RequestType || (RequestType = {}));
export var RequestStatus;
(function (RequestStatus) {
    RequestStatus["pending"] = "PENDING";
    RequestStatus["approved"] = "APPROVED";
    RequestStatus["rejected"] = "REJECTED";
})(RequestStatus || (RequestStatus = {}));
