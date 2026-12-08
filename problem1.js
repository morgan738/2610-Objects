//create a function that will take an array a parameter
//the function will count the numbers in the array as even or odd
//the output will be an object of the number of evens and odds in the array

function getStats(arr) {
  const result = {
    even: 0,
    odd: 0,
  };

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.even++;
    } else {
      result.odd++;
    }
  }
  return result;
}

/* const testArr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const stats = getStats(testArr);
console.log(stats); */

const testArr = [];
for (let i = 0; i < 1000; i++) {
  testArr.push(Math.round(Math.random() * 100));
}
console.log(getStats(testArr));
