
let isInside = false;
export const createCircle = () => {
    document.addEventListener("click", (e) => {
        let div = document.createElement("div")
        div.style.left = e.clientX - 25 + "px"
        div.style.top = e.clientY - 25 + "px"
        div.classList.add("circle", "move")
        // div.style.pointerEvents = "none"
        //
        let boxRect = document.getElementsByClassName("box")[0].getBoundingClientRect()
        console.log(e.clientX - 50, boxRect.right)
        const isEntering =
            e.clientX - 25 > boxRect.left &&
            e.clientY - 25 > boxRect.top &&
            e.clientX - 50 < boxRect.right &&
            e.clientY - 50 < boxRect.bottom;
        if (isEntering) {
            div.style.backgroundColor = "var(--purple)"
        } else {
            div.style.backgroundColor = "white"
        }
        //
        document.body.append(div)
        isInside = false
    })
}

export const moveCircle = () => {
    document.addEventListener("mousemove", (e) => {
        const circles = document.querySelectorAll(".circle")
        if (circles.length > 0) {
            let lastcircle = circles[circles.length - 1]
            if (lastcircle.classList.contains("move")) {
                lastcircle.style.left = e.clientX - 25 + "px"
                lastcircle.style.top = e.clientY - 25 + "px"
            }
        }
    })
}


export const setBox = () => {
    const box = document.createElement("div");
    box.className = "box";
    document.body.append(box);
    document.addEventListener("mousemove", (e) => {
        const boxRect = box.getBoundingClientRect();
        const circles = document.querySelectorAll(".circle");
        if (circles.length > 0) {
            const lastCircle = circles[circles.length - 1];
            const circleRect = lastCircle.getBoundingClientRect();
            const isEntering =
                circleRect.bottom < boxRect.bottom &&
                circleRect.right < boxRect.right &&
                circleRect.left > boxRect.left &&
                circleRect.top > boxRect.top;
            if (isEntering) {
                isInside = true;
                lastCircle.style.backgroundColor = "var(--purple)";
            } else {
                lastCircle.style.backgroundColor = isInside ? "var(--purple)" : "white";
            }
            if (isInside && isEntering) {
                lastCircle.classList.add("move");
            }
            if (isInside && !isEntering) {
                lastCircle.classList.remove("move");
                lastCircle.style.left = `${Math.max(
                    boxRect.left,
                    Math.min(boxRect.right - 50, e.clientX - 25)
                )}px`;
                lastCircle.style.top = `${Math.max(
                    boxRect.top,
                    Math.min(boxRect.bottom - 50, e.clientY - 25)
                )}px`;
            }
        }
    })
}

