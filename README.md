# Algorithm-Challenge-Pack

Two pointers
- Using two indices to move through a structure (usually array/string)
- Instead of checking every combination, you move the pointers intelligently (performance improvement)
- E.g. pointers at opposite ends
- Used for: finding pairs in sorted array, checking palindromes, removing duplicates
- E.g. same direction - both start at beginning but one moves faster 
- Used for: finding subarrays, comparing two strings



Sliding window
- Instead of recalculating everything for every possible window, you: 
    - Expand the window (move right pointer)
    - Shrink the window (move left pointer)
    - Keep track of some value (sum, length characters etc.)
- Used for when problem involves continuous block (substring, subarray, range)
- E.g. longest substring, maximum sum of k elements, smallest subarray
- Specialised two-pointer technique 