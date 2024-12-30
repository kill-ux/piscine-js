
export const pick = () => {
    //hsl
    let hsl = document.createElement("div")
    hsl.className = "hsl"
    //hue
    let hue = document.createElement("div")
    hue.classList.add("text", "hue")
    //luminosity
    let luminosity = document.createElement("div")
    luminosity.classList.add("text", "luminosity")
    //
    let svg = document.createElementNS("http://www.w3.org/2000/svg","svg")
    let axisX = document.createElementNS("http://www.w3.org/2000/svg","line")
    axisX.setAttribute("y1","0")
    axisX.setAttribute("y2","100%")
    let axisY = document.createElementNS("http://www.w3.org/2000/svg","line")
    axisY.setAttribute("x1","0")
    axisY.setAttribute("x2","100%")
    svg.append(axisX,axisY)
    document.body.append(hsl, hue, luminosity,svg)

    document.body.addEventListener("mousemove", (event) => {
        axisX.setAttribute("x1",event.clientX)
        axisX.setAttribute("x2",event.clientX)
        axisY.setAttribute("y1",event.clientY)
        axisY.setAttribute("y2",event.clientY)
        let x = Math.round(event.clientX) <= 360 ? Math.round(event.clientX) : Math.round(event.clientX) % 360
        let y = Math.round(event.clientY) <= 100 ? Math.round(event.clientY) : Math.round(event.clientY) % 100
        hsl.textContent = `hsl(${x}, 50%, ${y}%)`
        hue.textContent = `hue\n${x}`
        luminosity.textContent = `${y}\nluminosity)`
        document.body.style.backgroundColor = `hsl(${x}, 50%, ${y}%)`
    })

    document.body.addEventListener("click", () => {
        navigator.clipboard.writeText(hsl.textContent);
    })
}