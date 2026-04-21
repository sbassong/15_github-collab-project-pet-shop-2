/* FEATURE: PET OF THE DAY & VOTING
  Goal: Add a "Like" button and highlight the pet with the most votes.
*/

// 1. ADD UI ELEMENTS:
// In the petImages loop, add a <span class="vote-count">0</span> and a <button class="like-btn">❤️</button>.

// 2. VOTE DATA (Arrays):
// Create an array or object to store vote counts for every pet in the petImages list.

// 3. THE "TOP PET" LOGIC (Loops & Conditionals):
// Write a function `findWinner()` that loops through your vote data.
// Use a conditional (if currentPetVotes > maxVotes) to find the filename with the highest number.

// 4. INTERACTIVE HIGHLIGHTING:
// Once the winner is found, use document.querySelectorAll('.pet-card') to find the matching card.
// Apply a special CSS class '.gold-medal' to that card.

// 5. ANIMATIONS:
// Use a CSS transform: scale(1.1) and a box-shadow pulse animation for the '.gold-medal' class
// to make the "Pet of the Day" stand out visually.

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

      const modal = document.getElementById("pet-modal");
      const modalImg = document.getElementById("modal-img");
///step 5 ///////////////////////////////////////////////
// Event Delegation for Likes & Modal
// gallery.addEventListener("click", (e) => {
//   const card = e.target.closest(".pet-card");
//   // if (!card) return;

//   const fileName = card.getAttribute("data-filename");

//   // If they clicked the Heart Button
//   if (e.target.classList.contains("like-btn")) {
//     //updates the object data
//     voteData[fileName]++;
//     //udates the UI
//     card.querySelector(".vote-count").innerText = `${voteData[fileName]} Likes`;
//     //runs the function above to check for winner
//     findWinner();
//     // return; // Stop here so we don't open the modal
//   }

//     if (e.target.classList.contains("pet-image")) {

//       const img = card.querySelector("img");
//       const petName = card.querySelector(".pet-name").innerText;

//       modal.style.display = "block";
//       modalImg.src = img.src;
//       captionText.innerHTML = `${petName}`;
//     }
// });


