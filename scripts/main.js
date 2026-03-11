import { Paint } from './Paint.js'
import { Interior } from './Interior.js'
import { Technology } from './Technology.js'
import { Wheels } from './Wheels.js'
import { OrderButton } from './OrderButton.js'
import { Orders } from './Orders.js'

const container = document.querySelector("#container")

const render = async () => {
    const paintHTML = await Paint()
    const interiorHTML = await Interior()
    const technologyHTML = await Technology()
    const wheelsHTML = await Wheels()
    const orderButtonHTML = OrderButton()
    const ordersHTML = await Orders()

    const composedHTML = `
        <h1>Cars 'R Us: Personal Car Builder</h1>

        <article class="choices">
            <section class="choices__paints options">
                <h2>Paints</h2>
                ${paintHTML}
            </section>

            <section class="choices__interiors options">
                <h2>Interior</h2>
                ${interiorHTML}
            </section>

            <section class="choices__wheels options">
                <h2>Wheels</h2>
                ${wheelsHTML}
            </section>

            <section class="choices__technologies options">
                <h2>Technologies</h2>
                ${technologyHTML}
            </section>
        </article>

        <article class="order">
            ${orderButtonHTML}
        </article>

        <article class="customOrders">
            <h2>Custom Car Orders</h2>
            ${ordersHTML}
        </article>
    `

    container.innerHTML = composedHTML
}

render()

document.addEventListener("stateChanged", event => {
    console.log("State of data has changed. Regenerating HTML...")
    render()
})