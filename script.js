const input = document.querySelector("input");
const button = document.querySelectorAll("button");
let checkexpection = true;
button.forEach((btn) => {
  btn.addEventListener("click", function () {
    // if(input.value.length < 13){

    if (btn.innerHTML == "=") {
      input.value = eval(input.value);
    } else if (btn.innerHTML == "DEL") {
      input.value = input.value.slice(0, -1);
    } else if (btn.innerHTML == "AC") {
      input.value = "";
    } else if (btn.innerHTML == "+") {
      if (checkexpection == true) {
        if (input.value == "") {
          input.value = "0+";
          checkexpection = false;
        } else {
          input.value += "+";
          checkexpection = false;
        }
      }
    } else if (btn.dataset.num == "*") {
      input.value += "*";
    } else {
      checkexpection = true;
      input.value += btn.innerHTML;
    }
  });
});
