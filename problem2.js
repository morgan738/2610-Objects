//function that will take a string as a parameter
//function will count the letter in this string
//output an object the number of letters in this string
/*
"hello"
{
    h:1,
    e:1,
    l:2,
    o:1
}
*/

function getStats(str) {
  const result = {};
  for (let i = 0; i < str.length; i++) {
    const ltr = str[i];
    if (result[ltr] === undefined) {
      result[ltr] = 1;
    } else {
      result[ltr]++;
    }
  }
  return result;
}

//console.log(getStats("this is a sentence."));
const stats = getStats("this is a sentence.");

for (const key in stats) {
  console.log(key);
  console.log(stats[key]);
}
