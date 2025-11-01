const bikeImage = document.getElementById("bikeImage");
const buttons = document.querySelectorAll(".wheel-btn");

const wheels = [
  "https://global.yamaha-motor.com/design_technology/design/awards/img/199_2021_mt_15.jpg",
  "https://i.pinimg.com/550x/5f/fe/41/5ffe415aa5fbdc3684d7c3798ee54ee9.jpg",
  "https://www.yankodesign.com/images/design_news/2021/08/auto-draft/03_aeroebike_baopham_aerodynamicbike.jpg",
  "https://tiimg.tistatic.com/fp/1/004/608/alloy-bike-wheel-625.jpg"
];

buttons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    bikeImage.style.transform = "scale(0.9)";
    setTimeout(() => {
      bikeImage.src = wheels[index];
      bikeImage.style.transform = "scale(1)";
    }, 300);
  });
});
