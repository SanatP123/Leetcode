// Minimum Average Difference
// You are given a 0-indexed integer array nums of length n.

// The average difference of the index i is the absolute difference between the average of the first i + 1 elements of nums and the average of the last n - i - 1 elements. Both averages should be rounded down to the nearest integer.

// Return the index with the minimum average difference. If there are multiple such indices, return the smallest one.

// Note:

// The absolute difference of two numbers is the absolute value of their difference.
// The average of n elements is the sum of the n elements divided (integer division) by n.
// The average of 0 elements is considered to be 0.

function minimumAverageDifference(nums: number[]): number {
    
    let presum : number[] = [];
    let postsum : number[] = [];
    const n = nums.length;
    let sum = 0;
    let ans = Infinity;
    let idx = 0;

    // presum[k] = sum of first k elements; presum[n] = total
    for (let i = 0; i < n; i++){
        presum.push(sum);
        sum += nums[i];
    }
    presum.push(sum);

    sum = 0;

    // postsum[j] = sum of the last j elements
    for (let i = n-1; i >= 0; i--){
        postsum.push(sum);
        sum += nums[i];
    }



    for (let i = 0; i < n; i++){
        let average_difference = 0;
        // avg of first i+1 elements
        let leftAvg = Math.floor(presum[i+1]/(i+1))
        // avg of last n-i-1
        let rightAvg = (n - i - 1) === 0 ? 0 : Math.floor(postsum[n-i-1] / (n - i - 1));

        average_difference = Math.abs(leftAvg - rightAvg);

        // keep smallest diff; < keeps earliest index on ties
        if (average_difference < ans){
            ans = average_difference;
            idx = i;
        }

    }
    return idx;
    
};


console.log(minimumAverageDifference([2,5,3,9,5,3])); // 3
console.log(minimumAverageDifference([0])); // 0
console.log(minimumAverageDifference([0,0,0,0,0])); // 0
console.log(minimumAverageDifference([4,2,0])); // 2