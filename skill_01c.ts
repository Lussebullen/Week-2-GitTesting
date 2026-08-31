type Result = true | false;

const printResult = (result: Result) => {
  result? console.log(`True`) : console.log(`False`);
};

printResult(true);
printResult(false);
