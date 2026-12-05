// Fetch user 1 from the API
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => {
    if (!response.ok) {
      throw new Error("HTTP error! Status: " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    // Display the user's name
    console.log("Name:", data.name);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });
