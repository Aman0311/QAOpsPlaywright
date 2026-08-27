Feature: End to end ecommerce

@Zara
Scenario: Place order and verify
   Given User logs in with "hela@gmail.com" and "Hela@0311"
   When User adds "ZARA COAT 3" to cart and moves to cart page
   When User gets the orderId for "ZARA COAT 3"
   When User checksout
   Then User validates the correct order "ZARA COAT 3" in order history

@Addidas
Scenario: Place order and verify
   Given User logs in with "hela@gmail.com" and "Hela@0311"
   When User adds "ADIDAS ORIGINAL" to cart and moves to cart page
   When User gets the orderId for "ADIDAS ORIGINAL"
   When User checksout
   Then User validates the correct order "ADIDAS ORIGINAL" in order history