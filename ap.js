let inp = prompt("Enter a string:");
let vov = 0;
let vowels = "aeiouAEIOU";

for (let char of inp) {
  if (vowels.includes(char)) {
    vov++;
  }
}

console.log("Vowels:", vov);
