module.exports = class Person
{
    age = 26
    //location = 'Germany'
    get location()
    {
        return 'Germany';
    }

    constructor(firstName, lastName)
    {
        this.firstName = firstName
        this.lastName = lastName
    }

    //method
    fullName()
    {
        console.log(this.firstName+this.lastName)
    }



}

/*let person = new Person('Aman','Singh')
let person1 = new Person('Vishal','Singh')
console.log(person.age)
console.log(person.location)
person.fullName();
person1.fullName();*/