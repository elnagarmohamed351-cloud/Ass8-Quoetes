var myquotes = document.getElementById("quotes");
var QuoteList = [
  {
    name: "--Elbert Hubbard",
    comment: "Do not take life too seriously. You will not get out alive.",
  },
  {
    name: "--Frank Sinatra",
    comment: "The best revenge is massive success.",
  },
  {
    name: "--Nelson Mandela",
    comment:
      "Resentment is like drinking poison and waiting for your enemies to die.",
  },
  {
    name: "--Wayne Gretzy",
    comment: "You miss 100% of the shots you don't take.",
  },
];
localStorage.setItem("users", JSON.stringify(QuoteList));

function changeQuote() {
  var user = {
    comment: "",
    name: "",
  };
  QuoteList.push(user);

  QuoteList = JSON.parse(localStorage.getItem("users"));

  displayQuote();

}

function displayQuote(){

    var cartona = "";
    for(var i = 0; i < QuoteList.length; i++){
        cartona = `
            <p>"${QuoteList[i].comment}"</p>
            <p>${QuoteList[i].name}</p>
        `;
    }
    myquotes.innerHTML = cartona;
    // console.log(cartona);
}