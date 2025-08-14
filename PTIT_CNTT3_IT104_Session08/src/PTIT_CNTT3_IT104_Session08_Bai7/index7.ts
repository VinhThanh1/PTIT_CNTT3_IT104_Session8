function flatten<T>(arr: T[][]): T[] {
    let result: T[] = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            result.push(arr[i][j]);
        }
    }
    return result;
} 

const cities = [["Hà Nội", "Đà Nẵng"], ["Hồ Chí Minh"], ["Cần Thơ", "Huế"]];
console.log(flatten(cities));

const scores = [[9, 8], [10, 7, 6], [5]];
console.log(flatten(scores));
// [9, 8, 10, 7, 6, 5]

