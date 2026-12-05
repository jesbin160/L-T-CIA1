// JSON string
let student = '{"name":"Ravi","age":24}';

// Convert JSON string into a JavaScript object
let studentObj = JSON.parse(student);

// Display the student's name
console.log("Name:", studentObj.name);
