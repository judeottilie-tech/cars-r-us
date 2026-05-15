import { completeOrder } from "./TransientState.js";

export const Orders = async () => {
  const fetchResponse = await fetch("https://localhost:7011/orders");
  const orders = await fetchResponse.json();

  let ordersHTML = orders.map((order) => {
    const orderPrice = order.totalCost;

    const formattedPrice = orderPrice.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

    return `<div>Order #${order.id} cost ${formattedPrice}
                <input type="button" name="complete" id="${order.id}" value="Complete">
            </div>`;
  });

  document.addEventListener("click", (event) => {
    const { name, id } = event.target;
    if (name === "complete") {
      completeOrder(id);
    }
  });

  return ordersHTML.join("");
};
