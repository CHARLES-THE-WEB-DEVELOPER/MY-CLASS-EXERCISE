// Step 1 & 2: Define function and calculate Fahrenheit
const celsiusToFahrenheit = (celsius) => {
  // Formula: (C × 9/5) + 32
  const fahrenheit = (celsius * 9 / 5) + 32;
  
  // Step 3: Return the calculated value 
  return fahrenheit;
};

// Step 4: Call function and store result
const fahrenheitTemp = celsiusToFahrenheit(25);

// Step 5: Print the result
console.log(fahrenheitTemp); 