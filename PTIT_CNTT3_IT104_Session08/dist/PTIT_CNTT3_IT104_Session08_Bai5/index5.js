function findFirst(array, predicate) {
    for (let i = 0; i < array.length; i++) {
        if (predicate(array[i])) {
            return array[i];
        }
    }
    return undefined;
}
const numbers = [1, 3, 5, 8, 10];
const result = findFirst(numbers, (num) => num % 2 === 0);
console.log(result);
