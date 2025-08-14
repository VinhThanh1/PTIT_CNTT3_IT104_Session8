function partialUpdate<T>(obj: T, updates: Partial<T>): T {
    return { ...obj, ...updates };
}


const student = { id: 101, name: "Minh", score: 85 };
const updatedStudent = partialUpdate(student, { score: 90 });

console.log(updatedStudent);

