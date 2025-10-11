// const multiply = require('../src/appOperations');
const appOperations = require("../src/appOperations");
// const test = require('jest');

test("multiply two numbers", () => {
  expect(appOperations.multiply(5, 0)).toBe(0);
});

test("add two numbers", () => {
  expect(appOperations.addition(5, 0)).toBe(5);
});

test("subtract two numbers", () => {
  expect(appOperations.substract(0, 5)).toBe(-5);
});

test("divide two numbers", () => {
  expect(appOperations.division(10, 5)).toBe(2);
});
