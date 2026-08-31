enum PizzaSize {
    Small = "Small",
    Medium = "Medium",
    Large = "Large"
}

const orderPizza = (size: PizzaSize) => {
  console.log(`You ordered a ${size} pizza.`);
};

orderPizza(PizzaSize.Small);
orderPizza(PizzaSize.Medium);
orderPizza(PizzaSize.Large);
