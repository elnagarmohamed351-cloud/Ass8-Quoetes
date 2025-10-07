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

function displayQuote(){
var randomIndex = Math.floor(Math.random() * QuoteList.length);
var quote = QuoteList[randomIndex];

myquotes.innerHTML = `
    <p>"${quote.comment}"</p>
    <p>${quote.name}</p>
`;

}