type callbackFunction = (input: string) => void;

const orderStatusFunction = (cb: callbackFunction, pizzaName: string) => {
    //simulate a delay in getting the order status
    console.log(`You just ordered a ${pizzaName}...this takes time, please wait...`);
    setTimeout(() => {
        const result = `Order status for ${pizzaName}: Ready for pickup!`;
        cb(result);
    }, 3000);
}

const bakeThisPizza = (result: string) => {
    console.log(result);
}

orderStatusFunction(bakeThisPizza, "Quatro Formaggio");