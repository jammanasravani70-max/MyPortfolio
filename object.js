let productDetails = {
    productName:"Laptop",
    productPrice:50000,
    productcolor:"pink",
    productRate:5,
};
console.log(productDetails.productName);
console.log(productDetails.productcolor);
console.log(productDetails["productrate"]);
for(let i in productDetails)
{
    console.log(i)
    console.log(productDetails[i]) 
}


