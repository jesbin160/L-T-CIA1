// Fetch user 3 from the API
fetch("https://jsonplaceholder.typicode.com/users/3")
  .then((response) => {
    if (!response.ok) {
      throw new Error("HTTP error! Status: " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    // Display the user's phone number
    console.log("Phone:", data.phone);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });
