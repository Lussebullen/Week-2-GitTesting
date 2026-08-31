interface Car {
    brand: string;
    year: number;
}

const printCar = (car: Car) => {
    console.log(`Car brand: ${car.brand}, Year: ${car.year}`);
}

let myCar: Car = {
    brand: "Toyota",
    year: 2020
};

printCar(myCar);