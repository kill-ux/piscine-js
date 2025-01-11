export const createCircle = () => {
  document.addEventListener("click", (event) => {
    const div = document.createElement("div");
    document.querySelector(".move")?.classList.remove("move");
    div.classList.add("circle", "move");
    const boxRect = document.querySelector(".box").getBoundingClientRect();
    const isEntery =
      Math.ceil(boxRect.top) < event.clientY - 25 &&
      Math.ceil(boxRect.left) < event.clientX - 25 &&
      Math.floor(boxRect.bottom) > event.clientY + 25 &&
      Math.floor(boxRect.right) > event.clientX + 25;
    div.style.top = `${event.clientY - 25}px`;
    div.style.left = `${event.clientX - 25}px`;
    if (isEntery) {
      div.style.background = "var(--purple)";
    } else {
      div.style.background = "white";
    }
    document.body.append(div);
  });
};

export const moveCircle = () => {
  document.addEventListener("mousemove", (mouse) => {
    let isInside = false;
    const circle = document.querySelector(".move");
    if (circle) {
      const boxRect = document.querySelector(".box").getBoundingClientRect();
      const circleRect = circle.getBoundingClientRect();
      circle.style.top = `${mouse.clientY - 25}px`;
      circle.style.left = `${mouse.clientX - 25}px`;
      const isEntery =
        Math.ceil(boxRect.top) < circleRect.top &&
        Math.ceil(boxRect.left) < circleRect.left &&
        Math.floor(boxRect.bottom) > circleRect.bottom &&
        Math.floor(boxRect.right) > circleRect.right;
      if (isEntery) {
        isInside = true;
        circle.style.background = "var(--purple)";
      }
      if (isInside) {
        circle.style.top = `${Math.max(
          Math.ceil(boxRect.top + 1),
          Math.min(Math.floor(boxRect.bottom - 51), mouse.clientY - 25)
        )}px`;
        circle.style.left = `${Math.max(
          Math.ceil(boxRect.left + 1),
          Math.min(Math.floor(boxRect.right - 51), mouse.clientX - 25)
        )}px`;
      }
    }
  });
};

export const setBox = () => {
  const box = document.createElement("div");
  box.className = "box";
  document.body.append(box);
};
