// Given a list of numbers and a target number
// Return index of two numbers that add up to the target

// Example: 
    // Array: [2, 7, 11, 15]
    // Target: 9
    // Output: 2 and 7 (2 + 7 = 9)

// Iterate through the array, adding current number to every other possible number to see if it reaches target
// Issue: Don't want to continually add the same pairs we have already tried 

function twoSumLoop(numList, target) {
    // Need to return two numbers - add to an array
    for (let i = 0; i < numList.length; i++) {
        for (let j = i + 1; j < numList.length; j++) {
            if (numList[i] + numList[j] === target) {
                return [i, j];
            }
        }
    }
}

console.log(twoSumLoop([2, 7, 11, 15], 9))



// Use a hash map to store the combinations of the numbers
// E.g. we take 2 away from target, check any of the other numbers stored in map fit

function twoSumHashmap(numList, target) {
    // Store the numbers in a hashmap
    const numbers = new Map();

    // Iterate through each number in the numList
    for (let i = 0; i < numList.length; i++) {
        // Make the key the num in numList (value at the current index)
        let key = numList[i]
        // Remove the current number from the target so we know the num we need to find
        let remainder = target - numList[i];
        // Check if the remainder is equal to any keys (nums) in the hashmap
        // Originally used has but this returns true/false
        if (numbers.has(remainder)) {
            // Return the index remainder and current
            return [numbers.get(remainder), i]
        }
        // If it doesn't have it, store that number and its index in the hashmap
        numbers.set(key, i)
    }
}

console.log(twoSumHashmap([2, 7, 11, 15], 9))



// Two pointers
// Only works if array is sorted as it needs to go from biggest to smallest
// Check if the biggest and smallest value add up to the target, and keep moving inwards
// Issue: couldn't sort list easily - sort() works on strings not nums
// Issue: rearranging list but need to keep original index

function twoSumPointer(numList, target) {    
    // Create object with values and their original index
    const numsWithIndex = numList.map((value, index) => ({
        value, 
        index
    }));

    // Sort numerically by value 
    numsWithIndex.sort((a, b) => a.value - b.value);
    
    // Assign pointers for first and last value
    let left = 0; // First value
    let right = numList.length -1; // Last value

    while (left < right) { // Makes sure counters in right place
        let addedNums = numsWithIndex[left].value + numsWithIndex[right].value;

        if (addedNums === target) {
        return [numsWithIndex[left].index, numsWithIndex[right].index];
        }
        // If the number is less than the target, move left right
        // If the number is more than target, move the right left
        if (addedNums < target) {
            left++; // Get bigger number
        } else {
            right--; // Get smaller number
        }
    }
    return null; // If no pair found
}

console.log(twoSumPointer([2, 7, 11, 15], 9))
