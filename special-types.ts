let a: string | null;
a = null;

const get = (string: string): HTMLElement | null => null;

let inputEl = get('user-name') as HTMLInputElement | null; // Strict null check !

console.log(inputEl?.value);

let b;
console.log(b);
