fetch("https://bible-api.com/john 3:16")
    .then(res => res.json())
    .then(data => {
        console.log(data);

        let newsDiv = document.getElementById("devnews");
        let title = document.querySelector(".book");

        title.innerHTML = data.reference;
        newsDiv.innerHTML = data.text;
        // start rotation on the .book element so the animation is visible
        if(title){
          title.classList.add('rotating');
        }

    })
    .catch(error => console.log(error));
function myFunction(x) {
  if (x.checked === true) {
    document.querySelector(".verse").style.backfaceVisibility = "visible";
  } else {
    document.querySelector(".verse").style.backfaceVisibility = "hidden";
  }
}