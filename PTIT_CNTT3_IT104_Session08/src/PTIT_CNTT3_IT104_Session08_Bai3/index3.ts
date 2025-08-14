function flipArray<T>(items: T[]): T[] {
    let result: T[] = [];
    for (let i = items.length - 1; i >= 0; i--) {
        result.push(items[i]);
    }
    return result;
}
const number = [10, 20, 30, 40];
console.log(flipArray(number)); 

