export { mergeSort };

function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const mid = Math.floor(arr.length / 2);
  const leftHalf = mergeSort(arr.slice(0, mid));
  const rightHalf = mergeSort(arr.slice(mid));

  let sortedArr = [];
  let i = 0;
  let j = 0;

  while (i < leftHalf.length && j < rightHalf.length) {
    if (leftHalf[i] <= rightHalf[j]) {
      sortedArr.push(leftHalf[i]);
      i++;
    } else {
      sortedArr.push(rightHalf[j]);
      j++;
    }
  }

  while (i < leftHalf.length) {
    sortedArr.push(leftHalf[i]);
    i++;
  }

  while (j < rightHalf.length) {
    sortedArr.push(rightHalf[j]);
    j++;
  }

  return sortedArr;
}
