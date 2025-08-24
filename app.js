const throttleFunction = (func, delay) => {
  let prev = 0;
  return (...args) => {
    let now = new Date().getTime();
    if (now - prev > delay) {
      prev = now;
      return func(...args);
    }
  };
};


const images = [
  "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg?cs=srgb&dl=pexels-anjana-c-169994-674010.jpg&fm=jpg",
  "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?cs=srgb&dl=pexels-pixabay-414612.jpg&fm=jpg",
  "https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg?cs=srgb&dl=pexels-pixabay-210186.jpg&fm=jpg"
];


let currentIndex = 0;

document.querySelector("#center").addEventListener(
  "mousemove",
  throttleFunction((dets) => {
    var div = document.createElement("div");
    div.classList.add("imagediv");
    div.style.left = dets.clientX + "px";
    div.style.top = dets.clientY + "px";

    var img = document.createElement("img");

   
    img.setAttribute("src", images[currentIndex]);
    currentIndex = (currentIndex + 1) % images.length; 

    div.appendChild(img);
    document.body.appendChild(div);

    
    gsap.to(img, {
      y: "0%",
      ease: "power2.out",
      duration: 0.6
    });

   
    gsap.to(img, {
      y: "100%",
      ease: "power2.in",
      delay: 0.6,
      duration: 0.6
    });

    
    setTimeout(() => {
      div.remove();
    }, 2000);
  }, 400)
);
