var productPrices = [51, 60, 49, 50, 45, 70, 80, 90]
console.log(productPrices)
var discountedPrices = productPrices.map(price => price - ((price/100)*10))
console.log(discountedPrices)
var affordableProducts = discountedPrices.filter(price => price < 50)
console.log(affordableProducts)
let total = affordableProducts.reduce((sum,price) => sum+price, 0)
console.log(total)