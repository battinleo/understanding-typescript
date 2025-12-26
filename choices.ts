enum Role {
    Admin,
    Editor,
    Guest,
}

let leoRole = Role.Editor;
let userRole: Role = 0;

// TS allows enum merging, which explains the check in IIFE (immediately invoke function expression)
enum Animal {
    // Cat = 1, // Dog starts at 2 then
    Cat = 0, // Doing this won't ensure that Fish is 2 later
    // Dog = 0, // Ovewrites Cat...
    Dog,
}

console.log(Animal[0]);



enum Animal {
    Fish = Object.keys(Animal).length / 2,
    // Tiger, // Error: ALL extended keys must have an initializer
}

console.log(Animal[0]);
console.log(Animal.Cat);
console.log(Animal);

// More popular alternative
let role: 'admin' | 'guest' = 'admin';
role = "guest";

let possibleRes: [1 | -1, 1 | -1] = [-1, 1];

type RoleType = 'admin' | 'editor' | 'guest';
let myRole: RoleType = 'editor';
function access(role: RoleType): void {
    console.log(role);
}
