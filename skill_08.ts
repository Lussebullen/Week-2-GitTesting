type callbackFunctionSuccess = (message: string) => void;
type callbackFunctionError = (message: string) => void;

const orderStatusFunction = (cbSuccess: callbackFunctionSuccess, cbError: callbackFunctionError, pizzaName: string) => {
    //simulate a delay in getting the order status
    console.log(`You just ordered a ${pizzaName}...this takes time, please wait...`);
    setTimeout(() => {
        const isOrderReady: boolean = Math.random() > 0.5;
        isOrderReady?  cbSuccess(`Your ${pizzaName} is ready for pickup!`) : cbError(`Sorry, we couldn't prepare your ${pizzaName} at this time. Out of ingredients`);
    }, 2000);
}

const displayMessage = (message: string) => {
    console.log(message);
}

orderStatusFunction(displayMessage, displayMessage, "Quatro Formaggio");