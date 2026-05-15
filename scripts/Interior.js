import { setInterior } from './TransientState.js'

const handleInteriorChoice = (event) => {
    if (event.target.id === "interior") {
        setInterior(parseInt(event.target.value))
    }
}

export const Interior = async () => {
    const response = await fetch("https://localhost:7011/interiors");
    const interiors = await response.json()

    let interiorOptionsHTML = `<select id="interior">
        <option value="0">Select an interior material</option>`

    interiors.forEach((interior) => {
        interiorOptionsHTML += `<option value="${interior.id}">${interior.material}</option>`
    })

    interiorOptionsHTML += `</select>`

    document.addEventListener("change", handleInteriorChoice)

    return interiorOptionsHTML
}