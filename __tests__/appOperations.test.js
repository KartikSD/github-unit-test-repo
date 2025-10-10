// const multiply = require('../src/appOperations');
const appOperations = require('../src/appOperations');
// const test = require('jest');

test("multiply two numbers",()=>{
    expect(appOperations.multiply(5,0)).toBe(0);
})


test("add two numbers",()=>{
    expect(appOperations.addition(5,0)).toBe(5);
})