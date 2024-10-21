// Page scroll function
const adjustScreen = (event) => {
  // event.preventDefault();
  if (event.target.href !== window.location.href) {
    sessionStorage.setItem('scrollAfterLoad', 'true');
  }

  setTimeout(() => {
    window.scrollBy(
      {
        top: -76,
        behavior: 'smooth'
      }
    ), 5})
}

// Check on page load whether to scroll
window.addEventListener('load', ()=> {
  if (sessionStorage.getItem('scrollAfterLoad') === 'true') {
    window.scrollBy({
      top: -76,
      behavior: 'smooth'
    });
    sessionStorage.removeItem('scrollAfterLoad'); // Clean up
  }
});


// EMAIL FORM INPUTS VALIDATION FUNCTION
const emailValidation = (emailId, errorMessageId, event) => {
  const emailInput = document.getElementById(emailId);
  const errorMessage = document.getElementById(errorMessageId);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailInput.value)) {
    event.preventDefault();
    emailInput.classList.add("error");
    errorMessage.style.display = "inline";
  } else {
    emailInput.classList.remove("error");
    errorMessage.style.display = "none";
  }

  document.getElementById(emailId).oninput = () => {
    errorMessage.style.display = "none";
  };
};


// const testimonies = document.querySelector(".testimonials-track").children;

// document.addEventListener("DOMContentLoaded", () => {
//   let testimonialsCount = 0;
//   let endTestimonialsCount = +testimonialsCount + 3;
//   let slideIndicators = Array.from(document.querySelectorAll(".t-indicators div"));
//   let testimonialSliderIndicators = document.getElementById("t-indicators");
  
//   // Manages the rendering of the Testimonials section
//   const testimonialsProtocol = () => {

//     // testimonialsTrack.innerHTML = "";
//     testimonialSliderIndicators.innerHTML = "";
//     let indicatorCount = 1;

//     // Returns 10 if the number of available testimonials is greater than 10, otherwise just return the number of available testimonials.
//     const requiredNum = () => {
//       let num = Array.from(testimonies).length;
//       if (Array.from(testimonies).length > 10){
//         num = 10;
//       } 
//       return num;
//     }

//     if (endTestimonialsCount > requiredNum()) {
//       endTestimonialsCount = requiredNum();
//     }

//     // creates between 0 and 10 indicator elemnts depending on the value returned by requiredNum function above.
//     for (let seq = 0; seq < requiredNum(); seq++){
//       const testimonialSliderIndicator = document.createElement("div");
//       const testimonialSliderIndicatorText = document.createElement("p");
//       testimonialSliderIndicatorText.textContent = indicatorCount;
//       testimonialSliderIndicator.className = "t-indicator";
//       testimonialSliderIndicator.classList.add('flex', 'items-center', 'justify-center', 'sm:w-[15px]', 'sm:h-[15px]', 'w-[9px]', 'h-[9px]', 'rounded-[50%]', 'cursor-pointer', 'bg-gray-500');
//       testimonialSliderIndicatorText.classList.add('hidden');
//       testimonialSliderIndicator.id = `t-indicator-${indicatorCount-1}`;
  

//       testimonialSliderIndicator.appendChild(testimonialSliderIndicatorText);
//       testimonialSliderIndicators.appendChild(testimonialSliderIndicator);
//       indicatorCount ++;
//     }

//     // Renders the most recent testimonials (number depends on the value returned by requiredNum).
//     Array.from(testimonies).forEach((testimonial) => {
//       testimonial.style.display = "none";

//     })

//     const targetTestimonies = Array.from(testimonies).slice(0, requiredNum()).slice(testimonialsCount, endTestimonialsCount);
//     targetTestimonies.forEach((testimonial) => {
//       testimonial.style.display = "flex";
//     })

//     testimonialSliderIndicators = document.getElementById("t-indicators");
//     slideIndicators = Array.from(document.querySelectorAll(".t-indicators div"));
//     slideIndicators.forEach(indicator => {
//       indicator.classList.remove('bg-black');
//     })

//     let indicatorIndex = testimonialsCount;
//     if (testimonialsCount >= Array.from(testimonies).length){
//       indicatorIndex = Array.from(testimonies).length - 1;
//     }
//     const testimnlChildren = testimonialSliderIndicators.children;
//     testimnlChildren[indicatorIndex].classList.remove('bg-gray-500');
//     testimnlChildren[indicatorIndex].classList.add('bg-black');

//   }

//   document.addEventListener("click",  (event) => {
//     let indicatorIndexes = document.querySelectorAll(".t-indicators div");
//     indicatorIndexes.forEach(index => {
//       if (index.contains(event.target)){
//         indicatorIndexes.forEach(indexed => {
//           indexed.classList.remove('bg-black');
//         })
//         const indexId = index.id;
//         const slicedIndex = indexId.split("t-indicator-");
//         testimonialsCount = slicedIndex[slicedIndex.length-1];
//         endTestimonialsCount = +testimonialsCount + 3;
//         console.log(testimonialsCount);
//         testimonialsProtocol();
//       }
//     })
//   })

//   // testimonialsProtocol();

//   const testimonialCarouselSlider = () => {
//     testimonialsProtocol();
//     if (testimonialsCount <= Array.from(testimonies).length - 1){
//       testimonialsCount ++;
//       endTestimonialsCount = testimonialsCount + 3;
//     } else{
//       testimonialsCount = 0;
//       endTestimonialsCount = testimonialsCount + 3;
//       testimonialCarouselSlider();
//     }
//   }

//   testimonialCarouselSlider();

//   setInterval(testimonialCarouselSlider, 20000);
// });

// Manages FAQ Toggles
document.addEventListener("click", (event) => {
  const faq = document.querySelectorAll(".question");

  console.log('faq');
  for (let num = 0; num < faq.length; num++) {
    if (faq[num].contains(event.target)) {
      let targetAns = document.querySelector("#answer" + num);
      let plusMinusSign = document.querySelector("#sign" + num);
      if (targetAns.classList.contains("block")) {
        console.log(targetAns.classList);
        targetAns.classList.remove('block');
        targetAns.classList.add('hidden');
        plusMinusSign.innerHTML = "+";
      } else {
        targetAns.classList.remove('hidden');
        targetAns.classList.add('block');
        plusMinusSign.innerHTML = "-";
        plusMinusSign.classList.add("bolder-sign");
      }
    }
  }
});
