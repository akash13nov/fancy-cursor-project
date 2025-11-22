const container = document.querySelector(".container");
const cursor = document.querySelector(".cursor");

container.addEventListener("mousemove", function (ele) {
  cursor.style.left = ele.x + "px";
  cursor.style.top = ele.y + "px";
});
