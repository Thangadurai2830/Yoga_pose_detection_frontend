// Get elements from the DOM
const poseNameEl = document.getElementById('detected-pose-name');
const poseImageEl = document.querySelector('.pose-image');
const poseFeedbackEl = document.querySelector('.pose-feedback');

// Retrieve from sessionStorage
const poseName = sessionStorage.getItem("poseName");
const poseFeedback = sessionStorage.getItem("poseFeedback");
const poseImage = sessionStorage.getItem("poseImage");

// Set values if available
if (poseName && poseFeedback && poseImage) {
  poseNameEl.textContent = poseName;
  poseFeedbackEl.textContent = poseFeedback;
  poseImageEl.src = poseImage;
} else {
  // Default fallback
  poseNameEl.textContent = "Pose Not Found";
  poseFeedbackEl.textContent = "We couldn't detect your pose. Please try again.";
  poseImageEl.src = "assets/images/no-pose.png";
}
