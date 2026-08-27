var expenses = [6250, 17275, 17286, 625, 4768]
var arrLength = expenses.length
let total = 0
let highest = expenses[0]
let lowest = expenses[0]
for(let i = 0; i<5; i++)
{
    total += expenses[i]
    if(expenses[i] > highest)
    {
        highest = expenses[i]
    }

    if(expenses[i] < lowest)
    {
        lowest = expenses[i]
    }
}
console.log(total)
console.log('Highest: '+highest)
console.log('Lowest: '+lowest)