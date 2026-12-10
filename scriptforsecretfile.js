const password = "1879696aA";

document.documentElement.style.visibility = "hidden";

function checkPassword() {
  const enteredPassword = prompt("Введите пароль для доступа:");

  if (enteredPassword !== password) {
    alert("Неверный пароль!");
    window.location.replace("index.html");
    return;
  }

  document.documentElement.style.visibility = "visible";
}

checkPassword();
