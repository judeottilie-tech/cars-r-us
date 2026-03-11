const transientState = {
    paintId: 0,
    interiorId: 0,
    technologyId: 0,
    wheelId: 0
}

export const setPaint = (chosenPaintId) => {
    transientState.paintId = chosenPaintId
    console.log("Transient state updated:", transientState)
}

export const setInterior = (chosenInteriorId) => {
    transientState.interiorId = chosenInteriorId
    console.log("Transient state updated:", transientState)
}

export const setTechnology = (chosenTechnologyId) => {
    transientState.technologyId = chosenTechnologyId
    console.log("Transient state updated:", transientState)
}

export const setWheel = (chosenWheelId) => {
    transientState.wheelId = chosenWheelId
    console.log("Transient state updated:", transientState)
}

export const placeOrder = async () => {
    const postOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(transientState)
    }

    const response = await fetch("http://localhost:8088/orders", postOptions)

    // Reset transient state after order is placed
    transientState.paintId = 0
    transientState.interiorId = 0
    transientState.technologyId = 0
    transientState.wheelId = 0

    // Broadcast that state has changed
    const stateChanged = new CustomEvent("stateChanged")
    document.dispatchEvent(stateChanged)

    console.log("Order placed!")
}