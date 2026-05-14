(function () {
  "use strict";

  const form = document.getElementById("analogForm");
  const successBlock = document.getElementById("formSuccess");

  const validators = {
    equipment: {
      required: true,
      message: "Укажите наименование оборудования",
    },
    manufacturer: { required: true, message: "Укажите производителя" },
    phone: {
      required: true,
      pattern: /^[\d\s\+\(\)\-]{10,20}$/,
      message: "Введите корректный телефон",
    },
    email: {
      required: true,
      pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
      message: "Введите корректный e-mail",
    },
    consent: {
      required: true,
      message: "Необходимо согласие на обработку данных",
    },
  };

  const phoneInput = document.getElementById("phone");
  phoneInput.addEventListener("input", function (e) {
    let value = e.target.value.replace(/[^\d+]/g, "");
    if (value.startsWith("8")) value = "+7" + value.slice(1);
    if (!value.startsWith("+7")) value = "+7" + value;

    if (value.length > 2) {
      value = value.slice(0, 11);
      value = value.replace(
        /(\+7)(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/,
        (m, p1, p2, p3, p4, p5) => {
          let result = p1;
          if (p2) result += " (" + p2;
          if (p3) result += ") " + p3;
          if (p4) result += "-" + p4;
          if (p5) result += "-" + p5;
          return result;
        },
      );
    }
    e.target.value = value;
  });

  function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + "Error");
    const rule = validators[fieldId];

    if (!rule) return true;
    if (!field) return true;

    let isValid = true;
    const value =
      field.type === "checkbox" ? field.checked : field.value.trim();

    if (rule.required && !value) {
      isValid = false;
    }

    if (isValid && rule.pattern && value) {
      isValid = rule.pattern.test(value);
    }

    if (errorEl) {
      errorEl.classList.toggle("show", !isValid);
    }
    field.classList.toggle("error", !isValid);

    return isValid;
  }

  Object.keys(validators).forEach((fieldId) => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.addEventListener("blur", () => validateField(fieldId));
      field.addEventListener("input", () => {
        const errorEl = document.getElementById(fieldId + "Error");
        if (errorEl) errorEl.classList.remove("show");
        field.classList.remove("error");
      });
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isFormValid = true;
    Object.keys(validators).forEach((fieldId) => {
      if (!validateField(fieldId)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      const firstError = form.querySelector(".error");
      if (firstError)
        firstError.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      return;
    }

    const btn = form.querySelector(".btn-submit");
    btn.disabled = true;
    btn.textContent = "Отправка...";

    setTimeout(() => {
      form.style.display = "none";
      successBlock.classList.add("show");
    }, 1000);
  });

  document
    .querySelectorAll(".error-msg")
    .forEach((el) => el.classList.remove("show"));
  document
    .querySelectorAll("input, textarea, select")
    .forEach((el) => el.classList.remove("error"));
})();
