function countWords(sentence) {
    if (!sentence) return 0;
    return sentence.trim().split(/\s+/).length;
}

// Example
console.log(countWords("Hello world this is JS")); // 5