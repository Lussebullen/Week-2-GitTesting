type greetUser = (message: string) => void;

const callingFunction = (cb: greetUser): void => {   
console.log("Preparing to greet the user...");
setTimeout(() => {
    cb("Hello, user! (from callback function)");    
}
, 2000);
}

const greetUser = (message: string): void => {
    console.log(message);
};

callingFunction(greetUser);
