function makeCounter(start = 0) {
    let value = start;
    return {
        increment() {
            value += 1;
            return value;
        },
        decrement() {
            value -= 1;
            return value;
        },
        get() {
            return value;
        }
    }
}

const counterA = makeCounter(5);
console.log(counterA.increment()); // 6
console.log(counterA.increment()); // 7
console.log(counterA.decrement()); // 6
console.log(counterA.get());       // 6
const counterB = makeCounter();
console.log(counterB.get());       // 0
console.log(counterB.increment()); // 1

