console.log("Hello World!"); 
let a = 10;
console.log(a);
console.log(typeof(a));

let b = 99.4;
let c= "Aman";
let d = false;

console.log(typeof(b));
console.log(typeof(c));
console.log(typeof(d));

var marks = [90,95,98,99,97];
var sum = marks.reduce((sum,mark)=>sum+mark,0);
console.log('Sum is: '+sum);

let filter = marks.filter(mark => mark % 2 == 0);
console.log(filter);

let mapArray = marks.map(mark => mark * 3);
console.log('Mapped array: '+mapArray);

var scores = [10,9,12,8, 3, 1];
console.log(scores.sort((a,b)=>a-b));
console.log(scores.sort((a,b)=>b-a));


function add(a,b)
{
    return a+b;
}
let sum2 = add(99,99);
console.log("Sum is: "+sum2);

let sum3 = (c,d) => c+d;
console.log(sum3(100,9));


var name1 = "Aman";
if(1 == 1)
{
    var name1 = "Vishal";
}
console.log('Name is: '+name1);

let name2 = "Aman";
if(1==1)
{
    let name2 = "Vishal";
}
console.log('Name 2 is: '+name2);


let day = 'Wednesday ';
console.log('Day length: '+day.length);
console.log(day.slice(0,6));
console.log(day[2]); 
let splitDay = day.split('s');
console.log(splitDay[1]);
console.log(splitDay[1].length);
console.log(splitDay[1].trim().length);


let date = '23';
let nextDate = '30';
let diff = parseInt(nextDate) - parseInt(date);
console.log('Difference is: '+diff);


let day2 = 'Teusday';
console.log(day2.indexOf('day'));

let f = 'aman';
console.log(f.indexOf('a',1));

let value = 'today is monday start day';
let count = 0;
let val = value.indexOf('day');
while(val !== -1)
{
   count++;
   val = value.indexOf('day',val+1);
}
console.log('Count is: '+count);

