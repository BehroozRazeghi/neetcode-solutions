class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        // There is no built in function for TS.
        return nums.indexOf(target);
    }
}