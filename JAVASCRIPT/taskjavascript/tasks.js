//write a function to count the number  of words in a sentence
function countWords(sentence) {
    if (!sentence) return 0;
    return sentence.trim().split(/\s+/).length;
}
console.log(countWords("Hello world this is JS")); 

//write a program to find the longest word in a given string 
function longestWord(str) {
    let words = str.split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}
console.log(longestWord("I love programming in javascript")); 

//write function to remove falsy values from  an array .
//false value:false,o,'',null, undefined.NaN
function removeFalsy(arr) {
    return arr.filter(Boolean);
}
console.log(removeFalsy([0, "hello", false, "", 25, null])); 

// write a program to find the second largest number in an array
function secondLargest(arr) {
    let unique = [...new Set(arr)];
    unique.sort((a, b) => b - a);
    return unique[1];
}
console.log(secondLargest([100, 200, 5, 8, 20])); 

//write a program to sort an array without using the built in sort() method
function sortArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // swap
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
console.log(sortArray([5, 3, 8, 1])); 