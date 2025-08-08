const themeToogle = document.querySelector(".themeToggle");
const promptInput = document.querySelector(".promptInput");
const promptButton = document.querySelector(".promptButton");
const checkButton = document.querySelector(".checkButton"); 
const loveLetter = document.getElementById("loveLetter");
const sendBtn = document.getElementById("sendBtn");
const letterStorage = document.getElementById("letterStorage");

let storedLetters = JSON.parse(localStorage.getItem("loveLetters")) || [];
console.log(storedLetters)

const messages = [ 
  `My dearest NAME, your smile is my favorite language.`,
  `NAME, If kisses were TikToks, I would be posting you 24/7 for the algorithm.`,
  `To NAME, the syntax to my soul and the semicolon to my sanity.`,
  `NAME, You are like my favorite playlist — no skips, all vibes.`,
  `NAME, You are like Wi-Fi… because I am feeling a strong connection and I never want to log off.`,
  `NAME, not to be dramatic but if you do not text me back i will simply stop existing.`,
  `whenever you smile my brain blue screens. like error: too cute to process`,
  `I think you are my plot twist. like i thought i knew where my story was going but then boom NAME.`,
  `if i was in squid game, i would lose on purpose so you could win. unless it is the candy game, then we are fighting.`,
  `NAME, idc what spotify wrapped says, you were my real #1 this year`
];

let savedName = ""; 

promptButton.addEventListener("click", () => {
  const currentValue = promptInput.value.trim();
  const name = currentValue || "Love";
  if (!savedName) {
    savedName = name;
  }
  const prompt = messages[Math.floor(Math.random() * messages.length)];
  const personalized = prompt.replace(/NAME/g, savedName);
  promptInput.value = personalized;
  promptInput.focus();
});

const saveLoveLetter = (content) => {
  const letters = JSON.parse(localStorage.getItem("loveLetters")) || [];
  const now = new Date();
  const timestamp = now.toLocaleString();
  letters.push({
    content: content,
    date: timestamp
  });
  localStorage.setItem("loveLetters", JSON.stringify(letters));
  console.log(localStorage.getItem("loveLetters"));
};

console.log(localStorage.getItem("loveLetters"));


checkButton.addEventListener("click", () => {
  const message = promptInput.value.trim();
  if (message.length > 0) {
    saveLoveLetter(message);
    promptInput.value = "";
    const envelope = document.getElementById("envelope");
    envelope.style.display = "block";
    envelope.classList.remove("fly");
    envelope.offsetHeight;
    envelope.classList.add("fly");
    setTimeout(() => {
      envelope.style.display = "none";
    }, 2000);
  }
});


(()=>{
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches; 


    const isDarkTheme = savedTheme === "dark" || (!savedTheme && systemPrefersDark);
    document.body.classList. toggle("darkTheme", isDarkTheme);
    themeToogle.querySelector("i").className = isDarkTheme ? "fa-solid fa-sun" : "fa-solid fa-moon";
})();
const toogleTheme = () =>{
console.log("here")
 const isDarkTheme = document.body.classList. toggle("darkTheme");
 localStorage.setItem("theme", isDarkTheme ? "dark" : "light");

 themeToogle.querySelector("i").className = isDarkTheme ? "fa-solid fa-sun" : "fa-solid fa-moon";
}
themeToogle.addEventListener("click", toogleTheme)
        const { jsPDF } = window.jspdf;
        document.getElementById("downloadBtn").addEventListener("click", function () {
            const doc = new jsPDF();
               const letterText = document.getElementById("loveLetter").innerText.trim();
            doc.text(letterText, 10, 10); 
            doc.save("love_letter.pdf");
        });

