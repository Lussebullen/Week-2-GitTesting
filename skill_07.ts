type downloadFunction = (message: string) => void;

const fetchData = (cb: downloadFunction, url: string) => {
console.log(`Fetching data from ${url}, please wait...`);
setTimeout(() => {
    let result = `Data fetched from ${url}: { "data": "sample data" }`;
    cb(result);
}, 2000);
}

const displayData = (result: string) => {
    console.log(result);
}

fetchData(displayData, "https://api.example.com/data");