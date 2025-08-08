const lettersList = document.getElementById("lettersList");
const searchInput = document.getElementById("searchInput");
let letters = JSON.parse(localStorage.getItem("loveLetters")) || [];

function updateLetters() {
  localStorage.setItem("loveLetters", JSON.stringify(letters));
  lettersList.innerHTML = "";
  if (letters.length === 0) {
    lettersList.innerHTML = "<p>No love letters yet 💔</p>";
    return;
  }
  letters.forEach((letter, index) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("letter-entry");
    wrapper.innerHTML = `
        <div class="bottons">
        <br>
            <button class="tooltip edit-btn">
                <i class="fa-solid fa-pencil"></i>
                <span class="tooltip-text">Edit</span>
            </button>
            <button class="tooltip delete-btn">
                <i class="fa-solid fa-trash-can"></i>
                <span class="tooltip-text">Delete</span>
            </button>
            <button class="tooltip send-btn" data-index="0">
                <i class="fa-solid fa-paper-plane"></i>
                <span class="tooltip-text">Share</span>
            </button>
            <button class="tooltip downloadButton" id="downloadBtn">
                <i class="fa-solid fa-download"></i>
                <span class="tooltip-text">Download</span>
            </button>
        </div>
        <p id="loveLetter" class="diary">${letter.content}</p>
        <p class="conlent"><strong>${letter.date}</strong></p>
        <hr/>
    `;
    lettersList.appendChild(wrapper);
    wrapper.querySelector(".delete-btn").addEventListener("click", () => {
      letters.splice(index, 1);
      updateLetters();
    });
    wrapper.querySelector(".send-btn").addEventListener("click", () => {
    alert("Sharing is caring! Feature coming soon 😉");
    });
    wrapper.querySelector(".edit-btn").addEventListener("click", () => {
      const newContent = prompt("Edit your letter:", letter.content);
      console.log(newContent)
      if (newContent !== null && newContent.trim() !== "") {
        console.log(newContent)
        letters[index].content = newContent.trim();
        updateLetters();
      }
    });
  });

  const { jsPDF } = window.jspdf;
document.getElementById("downloadBtn").addEventListener("click", function () {
    const doc = new jsPDF();
    console.log(doc)
        const letterText = document.getElementById("loveLetter").innerText.trim();
        console.log(letterText);
    doc.text(letterText, 10, 10); 
    doc.save("your_love_letter.pdf");
});




}

updateLetters();


