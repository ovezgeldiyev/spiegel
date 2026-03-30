(function () {
  const spinBoxWrapper = document.getElementById("spinBox");
  if (spinBoxWrapper) {
    const spinBoxes = document.querySelectorAll(".spinBox");
    spinBoxes.forEach((quantityContainer) => {
      const minusBtn = quantityContainer.querySelector(".spinBox__minus");
      const plusBtn = quantityContainer.querySelector(".spinBox__plus");
      const inputBox = quantityContainer.querySelector("input");

      updateButtonStates();

      quantityContainer.addEventListener("click", handleButtonClick);
      inputBox.addEventListener("input", handleQuantityChange);

      function updateButtonStates() {
        const value = parseInt(inputBox.value);
        minusBtn.disabled = value <= 1;
        plusBtn.disabled = value >= parseInt(inputBox.max);
      }

      function handleButtonClick(event) {
        if (event.target.classList.contains("spinBox__minus")) {
          decreaseValue();
        } else if (event.target.classList.contains("spinBox__plus")) {
          increaseValue();
        }
      }

      function decreaseValue() {
        let value = parseInt(inputBox.value);
        value = isNaN(value) ? 1 : Math.max(value - 1, 1);
        inputBox.value = value;
        updateButtonStates();
        handleQuantityChange();
      }

      function increaseValue() {
        let value = parseInt(inputBox.value);
        value = isNaN(value) ? 1 : Math.min(value + 1, parseInt(inputBox.max));
        inputBox.value = value;
        updateButtonStates();
        handleQuantityChange();
      }

      function handleQuantityChange() {
        let value = parseInt(inputBox.value);
        value = isNaN(value) ? 1 : value;
      }
    });
  }
})();
