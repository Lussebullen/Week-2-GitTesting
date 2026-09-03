type callbackFunction = (message: string) => void;

const sayHelloLater = (cb: callbackFunction) => {
  console.log("I'm on my way, traffic is bad...");
  setTimeout(() => {
    cb("Hi, sorry for the delay, but I am here now!");
  }, 2000);
};


const sayHelloNow = (message: string) => {
  console.log(message);
}

sayHelloLater(sayHelloNow);