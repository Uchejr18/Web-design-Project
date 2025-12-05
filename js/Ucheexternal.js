document.addEventListener("DOMContentLoaded", function () {
  const forms = document.querySelectorAll(".preference-form");

  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const select = form.querySelector(".preference-select");
      const answer = form.nextElementSibling; // the <p> after the form

      let choice = select.value;
      let message = "";

      if (choice === "1") message = "Correct !";
      else if (choice === "2") message = "Incorrect";
      else if (choice === "3") message = "Incorrect";
      else message = "Please choose an option.";

      answer.textContent = message;
    });
  });
});
