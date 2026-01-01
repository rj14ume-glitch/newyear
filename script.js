function openLetter(name, correctPassword) {
  let userPassword = prompt("Enter your password 💭");

  if (userPassword === correctPassword) {
    window.location.href = "letter-" + name + ".html";
  } else {
    alert("Wrong password 🥺");
  }
}
