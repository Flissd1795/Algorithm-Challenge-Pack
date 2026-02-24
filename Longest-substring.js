// Find the length of the longest substring without repeating characters
// Return number of longest substring
// Example:
// Input: "abcabcbb"
// Output: 3 (because "abc" is the longest without repeats)
// It must be continuous and have no repeating characters

// function longestSubstring(word) {
//     let substringCount = 0;
//     return substringCount;
// }


// Hasmap and Pointers
// Go through the word letter by letter using a right pointer (current character)
// Keep track of the start of the current substring with a left pointer
// Use a hashmap to store the last index where each character was seen
// Use Math.max to calculate largest substring 

function longestSubstring(word) {
    // Initialise map to store the letters 
    // Letter is key, index is value - duplicates have index overwritten
    // Positions outside the window don't matter anymore
    let map = new Map();
    // Set the left counter
    let left = 0;
    // Store the length of the substring 
    let maxLength = 0; 

    // Loop through word with the right counter
    for (let right = 0; right < word.length; right++) {
        // Character is value of what's at right index 
        const char = word[right];

        // Have we seen this letter before? (map.has(char))
        // Check if old letter is inside current window (map.get(char) >=)
        // If right index is in map and is more than left index
        if (map.has(char) && map.get(char) >= left) {
            // If yes it's a duplicate - move start of substring to after duplicate
            left = map.get(char) + 1;
        }
        // Update map - remember new position of this letter
        // Always store the latest index?
        map.set(char, right);

        // Current window length = right - left + 1 (+1 as calculating index)
        maxLength = Math.max(maxLength, right - left + 1);
    }
    // Returns biggest length seen so far - running max
    return maxLength;
}

console.log(longestSubstring('hello'))
console.log(longestSubstring('goodbye'))


// Math.max example

// Math.max(5, 3) returns 5
// Math.max(2, 10) returns 10




// Initial attempts 

// Hashmap version
// Go through each letter and add to hashmap
// If it exists in the hash map break loop
// This is counting the substrings 
// Issue: need to wipe counter at each duplicate?


// Sliding window (two pointers)
// Original: two pointers right next to each other, check if they're the same, if they're not keep expanding right
// This is only checking if the two next to each other are duplicates, need to have the word stored
// Issue: add all substrings to array and count the longest? return the length of nested array?