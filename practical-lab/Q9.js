// Fetch user 4 from the API
fetch("https://jsonplaceholder.typicode.com/users/4")
  .then((response) => {
    if (!response.ok) {
      throw new Error("HTTP error! Status: " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    // Display the user's company name and website
    console.log("Company Name:", data.company.name);
    console.log("Website:", data.website);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });
