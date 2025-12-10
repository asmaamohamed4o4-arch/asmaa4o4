// AOS Initialization
- AOS.init({duration: 1000, once:true});
//menu toggle
function toggleMenu(){
document.getElementById('menu').classList.toggle('active');
}

//counte animation 
window.addEventListener("load", function() {
  function animateCounter(id, target, speed) {
    const el = document.getElementById(id);
    if (!el) {ش
      console.error("Missing element:", id);
      return;
    }
    let count = 0;
    const interval = setInterval(() => {
      if (count < target) {
        count++;
        el.textContent = count;
      } else {
        clearInterval(interval);
      }
    }, speed);
  }

  animateCounter("courseCount", 50, 100);
  animateCounter("studentCount", 210, 30);
});
  
// testimonial slider




