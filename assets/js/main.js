

document.querySelector("#lightBtn").onclick= function() {
  document.querySelector("body").classList.remove("dark");
  document.querySelector("body").classList.add("light");
  document.querySelector("h2").textContent = "The current mode is Light";
};

document.querySelector("#darkBtn").onclick = function() {
  document.querySelector("body").classList.remove("light");
  document.querySelector("body").classList.add("dark");
 document.querySelector("h2").textContent = "The current mode is Dark";
};

