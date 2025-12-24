function filteredByAge(users, minAge) {
    return users.filter(user => user.age >= minAge);
}

// Example usage:
const users = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 17 },
    { name: 'Charlie', age: 30 }
];

const adults = filteredByAge(users, 18);
const adults2 = filteredByAge(users, 18);
const adults3 = filteredByAge(users, 18);
const adults4 = filteredByAge(users, 18);
console.log(adults);
console.log(adults2);
console.log(adults3);
console.log(adults4);