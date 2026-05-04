function pizzaOrder(name, size, quantitty){
    let price;
    if (size.toLowerCase() === "small")
    {
          price = 100;
    }
    else if (size.toLowerCase() === "medium")
    {
          price = 200;
    }
    else if (size.toLowerCase() === "large")
    {
          price = 300;
    }
    else 
    {
        console.log("Invalid Pizza Size");
        return;
    }
    let totalAmount = price * quantitty;
    console.log("Name", name);
    console.log("Size", size);
    console.log("Quantity", quantitty);
    console.log("Total Amount", totalAmount);
}
  pizzaOrder("Sowmiya", "Large", 4);