
let lastIndex = -1;
function generateQuote(){

Quotes=["“The best revenge is massive success.”",
        "“Be yourself; everyone else is already taken”",
        "“I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”",
    "“A room without books is like a body without a soul.”",
"“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”"
    ];
Author=["― Frank Sinatra","― Oscar Wilde","― Marilyn Monroe","― Marcus Tullius Cicero", "― Bernard M. Baruch"]

let index = Math.floor(Math.random() * Quotes.length);

if(index==lastIndex){
// لو index = 0 → (0 + 1) % 3 = 1   واحد على 3 يساوي زيرو والباقي واحد عشان ال3 اكبر من الواحد

// لو index = 1 → (1 + 1) % 3 = 2 =====>  اتنين على 3 هيدينا زيرو والباقي 2

// لو index = 2 (آخر عنصر مثلا) → (2 + 1) % 0 = 3 % 3 = 3  

   index = (index + 1) % Quotes.length;
}

  document.getElementById("quoteOutput").innerHTML = Quotes[index];
  document.getElementById("authorOutput").innerHTML = Author[index];

  // تحديث آخر اندكس
  lastIndex = index;

}









