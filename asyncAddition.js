// Async function to add two numbers with validation
async function addNumbers(num1, num2) {
  return new Promise((resolve, reject) => {
    // Validate if both arguments are numbers
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
      reject(
        new Error(
          `Invalid arguments. Both arguments must be numbers. Received: ${typeof num1}, ${typeof num2}`
        )
      );
      return;
    }

    // Check if numbers are finite (not Infinity or NaN)
    if (!isFinite(num1) || !isFinite(num2)) {
      reject(new Error('Arguments must be finite numbers'));
      return;
    }

    // Perform addition
    const result = num1 + num2;
    resolve(result);
  });
}

// Test Case 1: Valid numbers
console.log('=== Test Case 1: Valid Numbers ===');
addNumbers(5, 10)
  .then((result) => {
    console.log(`Addition of 5 and 10 = ${result}`);
  })
  .catch((error) => {
    console.error(`Error: ${error.message}`);
  });



// Test Case 2: Invalid argument - string
console.log('\n=== Test Case 3: Invalid Argument (String) ===');
addNumbers('10', 20)
  .then((result) => {
    console.log(`Result = ${result}`);
  })
  .catch((error) => {
    console.error(`Error: ${error.message}`);
  });

  

// Test Case 3: Invalid argument - null
console.log('\n=== Test Case 4: Invalid Argument (Null) ===');
addNumbers(null, 15)
  .then((result) => {
    console.log(`Result = ${result}`);
  })
  .catch((error) => {
    console.error(`Error: ${error.message}`);
  });