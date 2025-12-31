document.addEventListener("DOMContentLoaded", () => {
    const dayInput = document.getElementById("dayIn");
    const monthInput = document.getElementById("monthIn");
    const yearInput = document.getElementById("yearIn");
    const calcBtn = document.getElementById("calculateBtn");
  
    const dayError = document.getElementById("dayError");
    const monthError = document.getElementById("monthError");
    const yearError = document.getElementById("yearError");
  
    const yearOutput = document.getElementById("yearOut");
    const monthOutput = document.getElementById("monthOut");
    const dayOutput = document.getElementById("dayOut");
  
    function clearErrors() {
      dayError.textContent = "";
      monthError.textContent = "";
      yearError.textContent = "";
    }
  
    function validateInputs() {
      let valid = true;
      clearErrors();
  
     
      if (!dayInput.value) {
        dayError.textContent = "This field is required";
        valid = false;
      } else if (dayInput.value < 1 || dayInput.value > 31) {
        dayError.textContent = "Must be a valid day";
        valid = false;
      }
  
      if (!monthInput.value) {
        monthError.textContent = "This field is required";
        valid = false;
      } else if (monthInput.value < 1 || monthInput.value > 12) {
        monthError.textContent = "Must be a valid month";
        valid = false;
      }
  
      if (!yearInput.value) {
        yearError.textContent = "This field is required";
        valid = false;
      } else {
        const todayYear = new Date().getFullYear();
        if (yearInput.value > todayYear) {
          yearError.textContent = "Must be in past";
          valid = false;
        }
      }
  
      return valid;
    }
  

    dayInput.addEventListener("blur", validateInputs);
    monthInput.addEventListener("blur", validateInputs);
    yearInput.addEventListener("blur", validateInputs);
  
    calcBtn.addEventListener("click", () => {
      if (!validateInputs()) {
        yearOutput.textContent = "--";
        monthOutput.textContent = "--";
        dayOutput.textContent = "--";
        return;
      }
  
      const today = new Date();
      const birthDate = new Date(
        parseInt(yearInput.value),
        parseInt(monthInput.value) - 1,
        parseInt(dayInput.value)
      );
  
      let ageYears = today.getFullYear() - birthDate.getFullYear();
      let ageMonths = today.getMonth() - birthDate.getMonth();
      let ageDays = today.getDate() - birthDate.getDate();
  
      if (ageDays < 0) {
        ageMonths--;
        const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        ageDays += prevMonthDays;
      }
  
      if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
      }
  
      yearOutput.textContent = ageYears;
      monthOutput.textContent = ageMonths;
      dayOutput.textContent = ageDays;
    });
  });
  