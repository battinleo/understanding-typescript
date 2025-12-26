let age: any = 36; // Defeats the purpose of TS
age = '36';
age = false;
age = {};

let years: string | number = 36;
years = '36';
// years = {} // Error
