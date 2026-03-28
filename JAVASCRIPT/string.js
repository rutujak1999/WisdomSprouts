//Q.1 Write a program to count the number of vowels in a given string 
let str1 = "Hello World";
let count = 0;

for (let i = 0; i < str1.length; i++) {
    let ch = str1[i].toLowerCase();

    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        count++;
    }
}

console.log("Number of vowels:", count);

//Q.2 Check if a string is a palindrome 
let str2 = "madam";
let reversed = "";

for (let i = str2.length - 1; i >= 0; i--) {
    reversed = reversed + str2[i];
}

if (str2 === reversed) {
    console.log("String is Palindrome");
} else {
    console.log("String is Not Palindrome");
}

//Q.3 Extract the first word of a sentence 
let sentence = "JavaScript is a powerful language";

let words = sentence.split(" ");
let firstWord = words[0];

console.log("First word:", firstWord);

//Q.4 Replace all space in a string with hyphens (-)
let str3 = "I love JavaScript programming";

let result = str3.replaceAll(" ", "-");

console.log(result);

//Q.5 Split a string into an array of words 
let str = "JavaScript is a powerful language";

let words1 = str.split(" ");

console.log(words1);

//Q.6 Convert the first letter of each word in string to uppercase 
let str4 = "javascript is a powerful language";

let words2 = str4.split(" ");

for (let i = 0; i < words.length; i++) {
    words2[i] = words2[i][0].toUpperCase() + words2[i].slice(1);
}

let result1 = words2.join(" ");

console.log(result1);

//Q.7 Reverse the character in a string manually (without built-in function)
let str5 = "JavaScript";
let reversed1 = "";

for (let i = str5.length - 1; i >= 0; i--) {
    reversed1 = reversed1 + str5[i];
}

console.log("Reversed String:", reversed1);

//Q.8 Count the number of occurrences of a specific character in a string 
let str6 = "javascript";
let ch = "a";
let count1 = 0;

for (let i = 0; i < str6.length; i++) {
    if (str6[i] === ch) {
        count1++;
    }
}

console.log("Number of occurrences:", count1);

//Q.9 Remove all non alphanumeric characters from a string 
let str7 = "Hello@123#World!";

let result2 = str7.replace(/[^a-zA-Z0-9]/g, "");

console.log(result2);

//Q.10 Check if a string starts and ends with the same character 
let str8 = "level";

if (str8[0] === str8[str8.length - 1]) {
    console.log("String starts and ends with the same character");
} else {
    console.log("String does not start and end with the same character");
}