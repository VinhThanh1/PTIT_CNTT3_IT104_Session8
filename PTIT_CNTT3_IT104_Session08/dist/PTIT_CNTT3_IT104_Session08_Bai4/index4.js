function mergeObjects(objA, objB) {
    return Object.assign(Object.assign({}, objA), objB);
}
const person = { name: "Linh", age: 25 };
const job = { title: "Developer", salary: 2000 };
const merged = mergeObjects(person, job);
console.log(merged);
