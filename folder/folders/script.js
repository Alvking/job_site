fetch("https://bible-api.com/john 3:16")
    .then(res =>  {
       if(!res == ok){
        console.log("could not fetch the resource");

       }

      
      return res.json();
    }
    )
    .then(data => console.log(data));
