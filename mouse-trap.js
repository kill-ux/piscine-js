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
    const circle =
      document.querySelectorAll(".circle")[
        document.querySelectorAll(".circle").length - 1
      ];
    if (circle) {
      if (circle.classList.contains("move")) {
        const boxRect = document.querySelector(".box").getBoundingClientRect();
        circle.style.top = `${mouse.clientY - 25}px`;
        circle.style.left = `${mouse.clientX - 25}px`;
        if (
          mouse.clientY + 25 < Math.floor(boxRect.bottom) &&
          mouse.clientY - 25 > Math.ceil(boxRect.top) &&
          mouse.clientX + 25 < Math.floor(boxRect.right) &&
          mouse.clientX - 25 > Math.ceil(boxRect.left)
        ) {
          circle.style.background = "var(--purple)";
          circle.classList.remove("move");
        }
      } else {
        const boxInfo = document.querySelector(".box").getBoundingClientRect();
        const lastCircleInfo = circle.getBoundingClientRect();
        let newTop = mouse.clientY - 25;
        let newLeft = mouse.clientX - 25;

        if (newLeft < Math.ceil(boxInfo.left) + 1) {
          newLeft = Math.ceil(boxInfo.left) + 1;
        } else if (
          newLeft + lastCircleInfo.width >
          Math.floor(boxInfo.right) - 1
        ) {
          newLeft = Math.floor(boxInfo.right) - 1 - lastCircleInfo.width;
        }

        if (newTop < Math.ceil(boxInfo.top) + 1) {
          newTop = Math.ceil(boxInfo.top) + 1;
        } else if (
          newTop + lastCircleInfo.height >
          Math.floor(boxInfo.bottom) - 1
        ) {
          newTop = Math.floor(boxInfo.bottom) - 1 - lastCircleInfo.height;
        }

        circle.style.top = newTop + "px";
        circle.style.left = newLeft + "px";
        // if (isInside) {
        //   circle.style.top = `${Math.max(
        //     Math.ceil(boxRect.top + 1),
        //     Math.min(Math.floor(boxRect.bottom - 51), mouse.clientY - 25)
        //   )}px`;
        //   circle.style.left = `${Math.max(
        //     Math.ceil(boxRect.left + 1),
        //     Math.min(Math.floor(boxRect.right - 51), mouse.clientX - 25)
        //   )}px`;
        // }
      }
    }
  });
};

export const setBox = () => {
  const box = document.createElement("div");
  box.className = "box";
  document.body.append(box);
};
