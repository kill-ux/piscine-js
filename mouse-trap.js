
export const createCircle = () => {
    document.addEventListener("click", (event) => {
        const lastCircle = document.querySelector(".move")
        if (lastCircle !== null) {
            lastCircle.classList.remove("move")
        }
        const circle = document.createElement("div")
        circle.classList = ["circle move"]
        const boxInfo = document.querySelector(".box").getBoundingClientRect()
        if (((event.clientY + 25) < Math.ceil(boxInfo.bottom - 1) && (event.clientY - 25) > Math.ceil(boxInfo.top + 1)) && ((event.clientX + 25) < Math.ceil(boxInfo.right - 1) && (event.clientX - 25) > Math.ceil(boxInfo.left + 1))) {
            circle.style.background = "var(--purple)"
        } else {
            circle.style.background = "white"

        }
        circle.style.left = event.clientX - 25 + "px"
        circle.style.top = event.clientY - 25 + "px"
        circle.style.pointerEvents = "none";
        document.body.append(circle)
    })

}
export const moveCircle = () => {
    document.addEventListener("mousemove", (event) => {
        const lastCircle = document.querySelectorAll(".circle")[document.querySelectorAll(".circle").length - 1]
        if (lastCircle != null) {
            if (lastCircle.classList.contains("move")) {
                lastCircle.style.left = event.clientX - 25 + "px"
                lastCircle.style.top = event.clientY - 25 + "px"
            } else {
                const boxInfo = document.querySelector(".box").getBoundingClientRect()
                const lastCircleInfo = lastCircle.getBoundingClientRect();
                let newTop = event.clientY - 25;
                let newLeft = event.clientX - 25;

                if (newLeft < boxInfo.left + 1) {
                    newLeft = boxInfo.left + 1;
                } else if (newLeft + lastCircleInfo.width > boxInfo.right - 1) {
                    newLeft = boxInfo.right - 1 - lastCircleInfo.width;
                }

                if (newTop < boxInfo.top + 1) {
                    newTop = boxInfo.top + 1;
                } else if (newTop + lastCircleInfo.height > boxInfo.bottom - 1) {
                    newTop = boxInfo.bottom - 1 - lastCircleInfo.height;
                }

                lastCircle.style.top = newTop + "px";
                lastCircle.style.left = newLeft + "px";
            }
        }
    })

}

export const setBox = () => {
    const box = document.createElement("div")
    box.className = "box"

    document.body.append(box)
    const boxInfo = document.querySelector(".box").getBoundingClientRect()

    box.addEventListener("mousemove", (event) => {
        let lastCircle = document.querySelector(".move")
        if (lastCircle != null) {
            const lastCircleInfo = lastCircle.getBoundingClientRect();
            console.log(lastCircleInfo.right, Math.ceil(boxInfo.right - 1))
            if ((lastCircleInfo.bottom < Math.ceil(boxInfo.bottom - 1) && lastCircleInfo.top > Math.ceil(boxInfo.top + 1)) && (lastCircleInfo.right < Math.ceil(boxInfo.right - 1) && lastCircleInfo.left > Math.ceil(boxInfo.left + 1))) {
                lastCircle.style.background = "var(--purple)"
                lastCircle.classList.remove("move")
            }

        }

    });

}
