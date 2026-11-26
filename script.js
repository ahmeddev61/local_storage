//Task 1: Save Data to Local Storage
const input = document.createElement("input");
input.placeholder = "enter your name";
const btn = document.createElement("button");
btn.textContent = "save name";
document.body.append(input, btn);
btn.addEventListener("click", () => {
  localStorage.setItem("username", input.value.trim());
});

// Task 2: Display Saved Data and update it
const para = document.createElement("p");
document.body.appendChild(para);
const savename = localStorage.getItem("username");
if (savename) {
  input.value = savename;
  para.textContent = savename;
}
btn.addEventListener("click", () => {
  const name = input.value.trim();
  if (!name) return;
  localStorage.setItem("username", name);

  para.textContent = name;
});

// Task 4: Remove Data
const btn2 = document.createElement("button");
btn2.textContent = "remove name";
document.body.appendChild(btn2);
btn2.addEventListener("click", () => {
  localStorage.removeItem("username");
});

// Task 5: Dark Mode Persistence
const darkmode = document.createElement("button");
darkmode.textContent = "darkmode";
document.body.appendChild(darkmode);
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}
darkmode.addEventListener("click", () => {
  const isdark = document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", isdark);
});

// Task 6: Clear All Storage
const removebtn = document.createElement("button");
removebtn.textContent = "remove all storage";
document.body.appendChild(removebtn);
removebtn.addEventListener("click", () => {
  localStorage.clear();
  para.textContent = "";
  input.value = "";
});
