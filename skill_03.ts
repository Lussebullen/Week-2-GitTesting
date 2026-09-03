type callbackFunction = (nr1: number, nr2: number, result: number) => void;

const mathFunction = (cb: callbackFunction, nr1: number, nr2: number) => {
    console.log("Calculating the sum of two numbers...this takes time, please wait...");
    const result = nr1 + nr2;
        setTimeout(() => {
            cb(nr1, nr2, result);
        }, 2000);
}

const callbackFunction = (nr1: number, nr2: number, result: number) => {
    console.log(`${nr1} + ${nr2} = ${result}`);
}

mathFunction(callbackFunction, 6, 14);