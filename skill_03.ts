//I modified the assignment a bit so that we can output not only the result
//but also the two numbers that were added together. 
// This is done by passing the two numbers as parameters to the callback function.
type callbackFunction = (nr1: number, nr2: number, result: number) => void;

const addTwoNumbers = (cb: callbackFunction, nr1: number, nr2: number) => {
    console.log("Calculating the sum of two numbers...this takes time, please wait...");
    const result = nr1 + nr2;
        setTimeout(() => {
            cb(nr1, nr2, result);
        }, 2000);
}

const callbackFunction = (nr1: number, nr2: number, result: number) => {
    console.log(`${nr1} + ${nr2} = ${result}`);
}

addTwoNumbers(callbackFunction, 6, 14);