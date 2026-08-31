enum Colors {
    Red = "Red",
    Green = "Green",
    Blue = "Blue"
}

const showColor = (color: Colors) => {
    console.log(`The selected color is: ${color}`);
}

showColor(Colors.Red);
showColor(Colors.Green);
showColor(Colors.Blue);