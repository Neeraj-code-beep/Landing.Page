// Get all the background divs
var backgrounds = document.querySelectorAll('.background');
// get the slider and the images
const slider = document.querySelector('.slider-images');
const images = Array.from(slider.children);

// Set initial index
let imageIndex = 0;

// Update the slider
function updateSlider() {
  // Remove the active, previous, next, nd inactive classes from all images
  images.forEach((image) => {
    image.classList.remove('active', 'previous', 'next', 'inactive');
  });

  // Add the appropriate classes based on the current index
  images[imageIndex].classList.add('active');
  if (imageIndex - 1 >= 0) {
    images[imageIndex - 1].classList.add('previous');
  } else {
    images[images.length - 1].classList.add('previous');
  }

  // add the next cls to the img afte the currnt one
  if (imageIndex + 1 < images.length) {
    images[imageIndex + 1].classList.add('next');
  } else {
    images[0].classList.add('next');
  }

  //  add the inactive clss to the other images
  images.forEach((image, index) => {
    if (
      index !== imageIndex &&
      index !== (imageIndex - 1 + images.length) % images.length &&
      index !== (imageIndex + 1) % images.length
    ) {
      image.classList.add('inactive');
    }
  });

  //  set the opacity of all bckgrnd divs to 0
  backgrounds.forEach((background) => {
    background.style.opacity = 0;
  });

  // if the currnt img is active, set the opacity of corresponding bg div to 1
  if (images[imageIndex].classList.contains('active')) {
    backgrounds[imageIndex].style.opacity = 1;
  }

  // update the image index
  imageIndex = (imageIndex + 1) % images.length;
}

// Initial call to set up the slider
updateSlider();
// update the slider every 3 seconds
setInterval(updateSlider, 3000);
images[1].classList.add('next');
images[2].classList.add('inactive');
images[3].classList.add('inactive');
images[4].classList.add('inactive');
images[0].classList.add('active');
