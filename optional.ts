function generateError(msg?: string) {
    throw new Error(msg);
}

generateError();

type User2 = {
    name:String;
    age: number;
    role?: 'admin' | 'guest';
}

let leo2: User2 = { age: 12, name: 'Léo' };

let input = null;

console.log(input);
console.log(input ?? 'coucou');
