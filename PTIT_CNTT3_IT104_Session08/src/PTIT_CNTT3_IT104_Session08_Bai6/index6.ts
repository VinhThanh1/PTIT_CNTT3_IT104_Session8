function findElement<T>(arr: T[], value: T): T | undefined {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return arr[i];
        }
    }
    return undefined;
}

const n = [1, 2, 3, 4, 5];
console.log(findElement(n, 3)); 
console.log(findElement(n, 10)); 