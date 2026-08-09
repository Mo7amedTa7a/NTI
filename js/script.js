function setCookie(name, value) {
  let data = new Date();
  data.setMonth(data.getMonth() + 1);
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${data.toUTCString()}}`;
}




function getCookie(cookieName) {
  const cookies = document.cookie.split("; ");

  for (let i = 0; i < cookies.length; i++) {
    const [name, value] = cookies[i].split("=");

    if (name === cookieName) {
      return decodeURIComponent(value);
    }
  }

  return null;
}

const name = getCookie("name");
const email = getCookie("email");

document.getElementById("userName").textContent = name;
document.getElementById("userEmail").textContent = email;



function saveData() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  setCookie("name", name);
  setCookie("email", email);
}
