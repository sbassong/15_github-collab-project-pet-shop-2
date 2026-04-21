// Add your filename to the petImage list!
// Format: "studentName_petName.jpg"
const petImages = [
  // add your pet file(s) name below this line with a comma at the end:
  "alison_ninja.JPG",
  "James_Dani-Dog.jpg",
  "shruti_gigi.jpg",
  "mollie_raster.jpg",
  "rees_bjorn.jpg",
  "sam_black-cat.jpg",
  "tracy_my-minions.jpg",
  "chris_baby-girl.jpeg",
  "scotty_cookie.jpg",
  "aldemar_goldy.jpeg",
  "chris_bandit.jpeg",
  "sam_lady-cat.jpg",
  "ana_sakura.jpg",
  "Ashley_james-the-dream.jpg",
  "Nathan_Munch.jpg",
];

/*
  PLEASE DO NOT MODIFY THE CODE BELOW
*/

// Modal constants
const modal = document.getElementById("pet-modal");
const modalImg = document.getElementById("modal-img");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

const gallery = document.getElementById("gallery");

///step 2///// obj to store votes
const voteData = {}; ////////////
/////////////////////////////////

// This method loops through an array/list to look at each item inside
petImages.forEach((fileName) => {
  // A. Initialize the vote count for this specific file
  ///step 2 ////////////////////////////////////////
  //the param fileName is now the key in the object
  voteData[fileName] = 0; //////

  // we replace any -, remove the file extension, then split the owner and pet name
  const fileNameTrimmedSpace = fileName.split("-").join(" ");
  const nameData = fileNameTrimmedSpace.split(".")[0];
  const [owner, pet] = nameData.split("_");

  if (owner && pet) {
    // Some DOM manipulation to create new pet card elements
    const card = document.createElement("div");
    card.className = "pet-card";

    //  B. IMPORTANT: Add the "ID Badge" (the data-attribute)
    // Add a data attribute so we can find this card later
    ///helps step 3 and 4
    card.setAttribute("data-filename", fileName); /////

    card.innerHTML = `
            <img src="./assets/${fileName}" alt="${pet}" class="pet-image" />
            <div class="pet-info">
                <p class="pet-name">${pet.charAt(0).toUpperCase() + pet.slice(1)}</p>
                <p class="owner-name">Owner: ${owner.charAt(0).toUpperCase() + owner.slice(1)}</p>
    
                <div class="vote-section">
                    <span class="vote-count">0 Likes</span>
                    <button class="like-btn">❤️</button>
                </div>
            </div>
        `;
    gallery.appendChild(card); // put the pet card inside the gallery element
  }
});

// // Listen for clicks on the gallery
gallery.addEventListener("click", (e) => {
  // Check if the clicked element (or its parent) is a pet-card
  const card = e.target.closest(".pet-card");

  // if (e.target.classList.contains("pet-image")) {
  //   const img = card.querySelector("img");
  //   const petName = card.querySelector(".pet-name").innerText;

  //   modal.style.display = "block";
  //   modalImg.src = img.src;
  //   captionText.innerHTML = `${petName}`;
  // }

  showPetModal(e, card)
  likePet(e, card)
});

// close modal on x icon or outside image click
modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target === closeBtn) {
    modal.style.display = "none";
  }
});


function findWinner() {
  let maxVotes = 0;
  let winners = []; // first find the highest vote count

  for (const file in voteData) {
    if (voteData[file] > maxVotes) {
      maxVotes = voteData[file];
    }
  } // then collect all files that match that count

  for (const file in voteData) {
    if (voteData[file] === maxVotes && voteData[file] > 0) {
      winners.push(file);
    }
  } // highlight all winners

  document.querySelectorAll(".pet-card").forEach(function (card) {
    card.classList.remove("gold-medal");
    if (winners.includes(card.getAttribute("data-filename"))) {
      card.classList.add("gold-medal");
    }
  });
}


function showPetModal(e, card) {
    if (e.target.className.includes("pet-image")) {
      const img = card.querySelector("img");
      const petName = card.querySelector(".pet-name").innerText;

      modal.style.display = "block";
      modalImg.src = img.src;
      captionText.innerHTML = `${petName}`;
    }
}

function likePet(e, card) {
  // If they clicked the Heart Button
  if (e.target.classList.contains("like-btn")) {
      const fileName = card.getAttribute("data-filename");
      //updates the object data
      voteData[fileName]++;
      //udates the UI
      card.querySelector(".vote-count").innerText =
        `${voteData[fileName]} Likes`;
      //runs the function above to check for winner
      findWinner();
      // return; // Stop here so we don't open the modal
    }
}