let person = {
   firstName: 'Aman',
   lastName: 'Singh',
   age: 28,
   fullName: function()
   {
      console.log(this.firstName+this.lastName);
   }

}

console.log(person.lastName);
console.log(person['firstName']);
console.log(person['age']);
console.log(person);
person.firstName = 'Vishal';
console.log(person.firstName);
person.gender = 'Male';
console.log(person);
delete person.gender;
console.log(person);

console.log('age' in person);
console.log('gender' in person);

//print all values of javaScript object
for(key in person)
{
   console.log(person[key]);
}

//get fullName
console.log(person.fullName());