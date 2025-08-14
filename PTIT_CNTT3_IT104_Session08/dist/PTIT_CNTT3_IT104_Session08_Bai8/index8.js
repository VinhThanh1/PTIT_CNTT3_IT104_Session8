function partialUpdate(obj, updates) {
    return Object.assign(Object.assign({}, obj), updates);
}
const student = { id: 101, name: "Minh", score: 85 };
const updatedStudent = partialUpdate(student, { score: 90 });
console.log(updatedStudent);
