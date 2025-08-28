        
                      //-----------JavaScript Assignment chap 21 - 30----------//

                      
      //_______Strings: Measuring Length and Extracting Part_______//
                      

//--1. let str = "Hello, World!"; Write a code to measure the length of str and print it.--//

var arr= ["Hello", "World"]

    console.log(arr)

//--2. let str = "Hello, World!"; Write a code to extract and print the subtrating "World" from str-//

var arr= "Hello, World";
var result= arr.slice(7,12); 
console.log(result)

//--3. let sentence = "The cat is sleeping"; Write a code to check if "cat" exists in sentence and print true or false

 let sentencea = "The cat is sleeping"; 
 let Sentencea=sentencea.includes("cat")
 console.log(Sentencea)

// 4.--let sentence = "The cat is sleeping"; Write a code to find and print the starting index of "sleep" in sentence.

 let sentence = "The cat is sleeping";
  let Sentence=sentence.indexOf("sleep")
  console.log(Sentence)

//_______Strings: Finding a Character at a Location_______//

//---1. let text = "JavaScript"; Write a code to print the character at index 3 of text.---//

let atext = "JavaScript";
console.log(atext.charAt(3))
console.log(atext[3]);    

//--2. let text = "Programming"; Write a code to print the last character of text//

let text = "Programming";


let lastChar = text[text.length - 1];

console.log(lastChar);

  //_______Rounding Numbers_______//

  //--1. let num = 7.8; Write a code to round num to the nearest integer and print it.//

  let numa = 7.8;

let roundeda = Math.round(numa);

console.log(roundeda);

//--2. let num = 5.9; Write a code to use Math.floor() on num and print the result.//

  let numb = 5.9;

let roundedb = Math.floor(numb);

console.log(roundedb);

//--3. let num = 4.2; Write a code to use Math.ceil() on num and print the result

  let numc = 4.2;

let roundedc = Math.ceil(numc);

console.log(roundedc);


          //______Generating Random Numbers____//

//--1. Write a code to generate and print a random number between 0 and 1.

let randomNuma = Math.random();

console.log(randomNuma); 

//--2. Write a code to generate and print a random whole number between 1 and 10.//

let randomNum = Math.floor(Math.random() * 10) + 1;

console.log(randomNum);

//--3. Converting Strings to Integers and Decimals--//

let str1a = "100";
let str2a = "99.99";

// Convert string to integer
let intNuma = parseInt(str1a);
console.log(intNuma); 

// Convert string to decimal (floating number)
let floatNum = parseFloat(str2a);
console.log(floatNum); 

//---4.let strNum = "100"; Write a code to convert strNum to an integer and print it__//

let strNuma = "100";


let intNum = parseInt(strNuma);

console.log(intNum); 

//--5. let strFloat = "3.141"; Write a code to convert strFloat to a decimal number and print it.//

let strFloat = "3.141";

let decimalNum = parseFloat(strFloat);

console.log(decimalNum);

           //___Converting Strings to Numbers and Numbers to Strings__//

//--1.Converting Strings to Numbers and Numbers to Strings--//

let str1 = "123";
let str2 = "45.67";

// Convert string to integer
let num1 = parseInt(str1);
console.log(num1); 

// Convert string to decimal (float)
let num2 = parseFloat(str2);
console.log(num2); 

//--2. let strNum = "45.67"; Write a code to convert strNum to a number using Number() and print it.--//

let strNum = "45.67";

// Convert string to number using Number()
let numd = Number(strNum);

console.log(numd);


//--3. let num = 5.6789; Write a code to round num to 2 decimal places and print it--//.

let nume = 5.6789;

// Round to 2 decimal places
let roundedd = nume.toFixed(2);

console.log(roundedd);

//---4. let num = 3.1415926535; Write a code to limit num to 4 decimal places and print it.--//

let num =  3.1415926535;

// Round to 2 decimal places
let rounded = num.toFixed(4);

console.log(rounded);