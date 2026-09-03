type greetUser = (message: string) => void;

const callingFunction = (input: greetUser): void => {   
console.log("Preparing to greet the user...");
setTimeout(() => {
    input("Hello, user! (from callback function)");    
}
, 2000);
}

const greetUser = (message: string): void => {
    console.log(message);
};

callingFunction(greetUser);
