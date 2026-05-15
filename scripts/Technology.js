import { setTechnology } from './TransientState.js'

const handleTechnologyChoice = (event) => {
    if (event.target.id === "technology") {
        setTechnology(parseInt(event.target.value))
    }
}

export const Technology = async () => {
    const response = await fetch("https://localhost:7011/technologies");
    const technologies = await response.json()

    let technologyOptionsHTML = `<select id="technology">
        <option value="0">Select a technology package</option>`

    technologies.forEach((technology) => {
        technologyOptionsHTML += `<option value="${technology.id}">${technology.package}</option>`
    })

    technologyOptionsHTML += `</select>`

    document.addEventListener("change", handleTechnologyChoice)

    return technologyOptionsHTML
}