
type callbackFunction = (input: string) => void;

const stringToUpperCase = (cb: callbackFunction, input: string) => {
    //transform the input string to uppercase
    const result = input.toUpperCase();

    cb(result);
}

const displayResult = (result: string) => {
    console.log(`In all caps, the string is: ${result}`);
}

stringToUpperCase(displayResult, "hello world");