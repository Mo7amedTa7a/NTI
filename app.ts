import { BaseRequest, LeaveRequest, StoreData } from "./models.js";


const nameInput = document.getElementById('nameInputField') as HTMLInputElement;
const daysInput = document.getElementById('daysInputField') as HTMLInputElement;
const submitButton = document.getElementById('submitButton') as HTMLButtonElement;
const approveButton = document.getElementById('approveButton') as HTMLButtonElement;
const outputDiv = document.getElementById('outputDiv') as HTMLDivElement;


const requestStore = new StoreData<BaseRequest>();


submitButton.addEventListener('click', () => {

    const name = nameInput.value;
    const days = Number(daysInput.value);

    const newReq = new LeaveRequest(name, days, "Vacation");

    requestStore.add(newReq);

    saveinfo();
    displayCookies();
});


approveButton.addEventListener('click', () => {

    approveRequest();

});



function setCookie(key: string, value: string, expire: string) {

    document.cookie =
        `${key}=${encodeURIComponent(value)}; expires=${expire}`;
}



function saveinfo() {

    let date: Date | string = new Date();

    date.setMonth(date.getMonth() + 3);

    date = date.toUTCString();

    let val = nameInput.value;
    let days = daysInput.value;

    setCookie("username", val, date);
    setCookie("Days", days, date);
    setCookie("status", "PENDING", date);
}



function getAllCookies() {

    let cookies: any = {};

    let splitcookies = document.cookie
        ? document.cookie.split(";")
        : [];

    for (let i = 0; i < splitcookies.length; i++) {

        let parts = splitcookies[i].split("=");

        let key = parts[0].trim();

        let value = parts.slice(1).join("=");

        cookies[key] = value;
    }

    return cookies;
}



function approveRequest() {

    const requests = requestStore.getAll();

    if (requests.length === 0) {
        return;
    }

    const status = requests[requests.length - 1].approve();

    let date: Date | string = new Date();

    date.setMonth(date.getMonth() + 3);

    date = date.toUTCString();

    setCookie("status", status, date);

    displayCookies();
}



function displayCookies() {

    let cookie = getAllCookies();

    let name = decodeURIComponent(cookie["username"]);
    let days = decodeURIComponent(cookie["Days"]);
    let status = decodeURIComponent(cookie["status"]);

    let div = document.createElement("div");

    let text = document.createElement("p");

    text.textContent =
        `Welcome ${name}, your requested days are ${days}, Status: ${status}`;

    div.appendChild(text);

    outputDiv.appendChild(div);
}