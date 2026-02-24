// Given two strings, determine: are they anagrams?
// Anagrams = same letters, same counts, different order

// Need to check that every letter in word also exists in potentialAnagram

// Loop through each letter of word and check if it exists in potentialAnagram
// As soon as a letter isn't listed, break the loop and isAnagram returns false
// Original: nested loop but it was checking the same letters continually
// New version: make second word an array, when a letter is matched, remove it (letter used once)

function anagramCheckerLoop(word, potentialAnagram) {
    // If the words aren't the same count, it's not an anagram - early exit
    if (word.length !== potentialAnagram.length) {
        return false;
    }

    // Make array of second word, remove letters when matched, each letter used once
    let individualLetters = [...potentialAnagram];

    // Loop through each letter in word
    for (let i = 0; i < word.length; i++) {

        let matchFound = false; 

        // For each letter in word, check if that letter matches any of the letters in potentialAnagram
        for (let j = 0; j < individualLetters.length; j++) {
            // If the letters match, remove that letter from array
            if (word[i] === individualLetters[j]) {
                individualLetters.splice(j, 1); // start index, delete count
                matchFound = true;
                break; // Found match for letter, break inner loop
            }
        }

        // If no match found for this letter, not an anagram
        if (!matchFound) {
            return false;
        }
    }
    // All letters matched
    return true;
}

console.log(anagramCheckerLoop('hello', 'olleh'))
console.log(anagramCheckerLoop('hello', 'helly'))

// Hashmap 
// Originally: stored first word in hashmap, iterated through second word and checked if letter was stored (didn't count)
// Iterate through one word and check if it exists in the other word (direct lookup)

function anagramCheckerMap(word, potentialAnagram) {
     if (word.length !== potentialAnagram.length) {
        return false; // isAnagram is already set to false 
    }

    const counts = new Map()

    // Count letters in first word, so we don't double-use same letters
    for (const char of word) {
        // Add char and get counts then add 1, or 0
        counts.set(char, (counts.get(char) || 0) + 1)
    }

    // Process second word and check if match
    for (const char of potentialAnagram) {
        // If the char not in map, not an anagram
        if (!counts.has(char)) {
            return false;
        }

        // We arrive here when the letter matches
        // Decrement count -1: should then equal 0 if it matches exactly
        const newCount = counts.get(char) -1;
        counts.set(char, newCount);

        // If count becomes negative, we've used too many of that letter
        if (newCount < 0) {
            return false;
        }
    }
    // If we get here all counts are 0, it's an anagram
    return true; 
}

console.log(anagramCheckerMap('hello', 'olleh'))
console.log(anagramCheckerMap('hello', 'helly'))