const Person = require('./OOPClass')
class Pet extends Person
{

    constructor(firstName,lastName)
    {
        super(firstName,lastName)
    }
}
let pet =new Pet('Kenny','Gif')
pet.fullName();