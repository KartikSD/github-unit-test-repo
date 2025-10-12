function multiply(num1, num2) {
  const numA = parseInt(num1);
  const numB = parseInt(num2);
  return numA * numB;
}

function addition(num1, num2) {
  const numA = parseInt(num1);
  const numB = parseInt(num2);
  return numA + numB;
}

function substract(num1, num2) {
  const numA = parseInt(num1);
  const numB = parseInt(num2);
  return numA - numB;
}

function division(num1, num2) {
  const numA = parseInt(num1);
  const numB = parseInt(num2);
  return numA/numB;
}


module.exports = {
  multiply,
  addition,
  substract,
  division
};

// # need to add a secret for secret scanning testing
// Token revoked
