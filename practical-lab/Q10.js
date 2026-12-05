// Fetch user 1 from the API (change URL to an invalid one to test .catch())
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => {
    if (!response.ok) {
      throw new Error("HTTP error! Status: " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    console.log("User:", data.name);
  })
  .catch((error) => {
    // Handle errors and display an error message
    console.log("Error occurred:", error.message);
  });
