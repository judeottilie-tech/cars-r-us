import { setPaint } from './TransientState.js'

const handlePaintChoice = (event) => {
    if (event.target.id === "paint") {
        setPaint(parseInt(event.target.value))
    }
}

export const Paint = async () => {
    const response = await fetch("https://localhost:7011/paintcolors");
    const paints = await response.json()

    let paintOptionsHTML = `<select id="paint">
        <option value="0">Select a paint color</option>`

    paints.forEach((paint) => {
        paintOptionsHTML += `<option value="${paint.id}">${paint.color}</option>`
    })

    paintOptionsHTML += `</select>`

    document.addEventListener("change", handlePaintChoice)

    return paintOptionsHTML
}