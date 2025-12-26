let hobbies = ['Cooking', 'Sports'];
// hobbies.push(10); // Error

let animalAges = ['Cat', 3];
animalAges.push(...['Dog', 7]);
// animalAges.push(false); // Error

// let users: (string | number)[] = [0];
let users: Array<string | number> = [0]; // Generic type
users.push('Léo', 1);

// let possibleResults: number[];
let possibleResults: [number, number];
possibleResults = [1, -1];
// possibleResults = [5, 10, 12]; // Tuple notation => error

let user: {
    name: string;
    age: number;
    hobbies: string[];
    role: {
        description: string;
        id: number;
    }
} = {
    name: 'Max',
    age: 38,
    hobbies: ['Cooking'],
    role: {
        id: 6,
        description: 'tutor',
    },
};

let val: {} = 'some text'; // Any value that is not undefined or null
let data: Record<string, any>; // What the above line's author could've intuitively tried to achieve
// let data: Record<boolean, string>; // Error
