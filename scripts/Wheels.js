import { setWheel } from './TransientState.js'

const handleWheelChoice = (event) => {
    if (event.target.id === "wheel") {
        setWheel(parseInt(event.target.value))
    }
}

export const Wheels = async () => {
    const response = await fetch("https://localhost:7011/wheels");
    const wheels = await response.json()

    let wheelOptionsHTML = `<select id="wheel">
        <option value="0">Select a wheel style</option>`

    wheels.forEach((wheel) => {
        wheelOptionsHTML += `<option value="${wheel.id}">${wheel.style}</option>`
    })

    wheelOptionsHTML += `</select>`

    document.addEventListener("change", handleWheelChoice)

    return wheelOptionsHTML
}