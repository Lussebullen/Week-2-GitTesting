type callbackFunction = (input: string) => void;

const messages: string[] = [
    "You just placed your order for a pizza...",
    "Your pizza is in the oven...",
    "Your pizza is ready for delivery"
];

const callingFunction = (cb: callbackFunction) => {
    //simulate a delay in getting the order status
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            cb(messages[i]);
        }, 2000 * (i + 1));
    }
}

const showMessage = (result: string) => {
    console.log(result);
}

callingFunction(showMessage);