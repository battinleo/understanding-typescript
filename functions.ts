function logAndThrow(message: string): never {
    console.error(message);
    throw Error(message);
}

// logAndThrow('coucou');
// console.log('coucou2'); // Unreachable cause of never

function performJob(cb: Function) {
    // ...
    cb();
}

function performJob2(cb: (m: string) => void) { // More specific
    // ...
    cb('coucou');
}

type User = {
    name: string;
    age: number;
    greet: () => string;
}

const leo: User = {
    name: 'Léo',
    age: 32,
    greet() {
        return `Hello ${this.name}`
    },
}
