fetch("https://bible-api.com/john 3:16", {
    method: "GET",
    headers: {
        "content-type": "application/json",
        "Authorization" : "7WQFtWjuSjmAnvGpbK0zl6aQegN3bqAH99ohrYyxQNX1BYzvRSsCM6iE"
    },
    body: JSON.stringify({
        "reference" : "title",
        "text" : "data"
    })
    
})
.then(res => res.json())
.then(data => {
    console.log(data);
})
.catch(error => console.log(error));