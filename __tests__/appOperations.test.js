const multiply = require('../src/appOperations');
const appOperations = require('../src/appOperations');
// const test = require('jest');

test("multiply two numbers",()=>{
    expect(multiply(5,0)).toBe(0);
})