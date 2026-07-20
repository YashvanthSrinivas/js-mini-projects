function calculatePrice(price, tax=5){
    let finalPrice = price + (price*tax/100);
    return finalPrice;
}
function showFinalPrice(){
    //Read price
    let price = Number(document.getElementById("price").value);
    //Tead Tax
    let taxInput = document.getElementById("tax").value;

    //Validation
    if(price<=0 || isNaN(price)){
        document.getElementById("result").innerHTML = "Please enter a valid product price.";

        return;
    }

    let total;
    //If tax field is empty, call function without second parameter
    if(taxInput ===""){
        total = calculatePrice(price);
    }
    else {
        total = calculatePrice(price, Number(taxInput));
    }

    //Display result
    document.getElementById("result").innerHTML = 
        `
        Product Price : ₹${price}<br>
        Final Price : ₹${total.toFixed(2)}
        `
}