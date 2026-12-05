// Fetch all users from the API
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    if (!response.ok) {
      throw new Error("HTTP error! Status: " + response.status);
    }
    return response.json();
  })
  .then((users) => {
    // Use forEach() to display each user's name
    users.forEach((user) => {
      console.log(user.name);
    });
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });
