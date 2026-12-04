const element = document.getElementByIdById("example-element");
const toggle = document.getElementById("toggle");
const add = document.getElementById("add");
const remove = document.getElementById("remove");

const toggleStyle = () => {
  element.classList.add("new-class");
};

const addStyle = () => {
  element.classList.add("new-class");
};
const removeStyle = () => {
  if (element.classList.comtains("new-class")) {
    element.classList.remove("new-class");
  }
};
toggle.addEventListener("click", toggleStyle);
add.addEventListener("click", addStyle);
remove.addEventListener("click", removeStyle);
