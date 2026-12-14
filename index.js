
function generateVkn() {
  var random;

  while (random?.length !== 9) {
    random = Math.round(Math.random() * 1000 * 1000 * 1000).toString();
  }

  var total = 0;
  for (var index = 0; index < 9; index++) {
    var orderNumber = (index + 1);
    var result = (parseInt(random[index]) + 10 - orderNumber) % 10;

    if (result === 9) {
      total += result;
    } else {
      //(result * 2^(10-orderNumber)) % 9
      total += (result * Math.pow(2, (10 - orderNumber))) % 9;
    }
  }

  var digit10 = (10 - (total % 10)) % 10;

  return random + digit10;
}

function generateTckn() {
  var random;

  while (random?.length !== 9) {
    random = Math.round(Math.random() * 1000 * 1000 * 1000).toString();
  }

  var digitTotal13579 = 0;
  var digitTotal2468 = 0;
  for (var index = 0; index < 9; index++) {
    if (index % 2 === 0) {
      digitTotal13579 += parseInt(random[index]);
    } else {
      digitTotal2468 += parseInt(random[index]);
    }

  }

  var digit10 = (((digitTotal13579 * 7) - digitTotal2468) % 10 + 10) % 10;
  var digit11 = (digitTotal13579 + digitTotal2468 + digit10) % 10;

  return random + digit10 + digit11;
}

function validateVkn(value) {
  var regex = /^[0-9]{10}$/;
  if (!regex.test(value)) {
    return false;
  }

  var total = 0;
  for (var index = 0; index < 9; index++) {
    var orderNumber = (index + 1);
    var result = (parseInt(value[index]) + 10 - orderNumber) % 10;

    if (result === 9) {
      total += result;
    } else {
      //(result * 2^(10-orderNumber)) % 9
      total += (result * Math.pow(2, (10 - orderNumber))) % 9;
    }
  }

  var digit10 = (10 - (total % 10)) % 10;

  return digit10 === parseInt(value[9]);
}

function validateTckn(value) {
  var regex = /^[1-9]{1}[0-9]{9}[02468]{1}$/;
  if (!regex.test(value)) {
    return false;
  }

  var digitTotal13579 = 0;
  var digitTotal2468 = 0;
  for (let index = 0; index < 9; index++) {
    if (index % 2 === 0) {
      digitTotal13579 += parseInt(value[index]);
    } else {
      digitTotal2468 += parseInt(value[index]);
    }
  }

  var digit10 = (((digitTotal13579 * 7) - digitTotal2468) % 10 + 10) % 10;
  if (digit10 !== parseInt(value[9])) {
    return false;
  }

  var digit11 = (digitTotal13579 + digitTotal2468 + digit10) % 10;

  return digit11 === parseInt(value[10]);
}

function setupGenerator(prefix, generate) {
  var output = document.getElementById(prefix + "Generated");
  document.getElementById(prefix + "Generate").addEventListener("click", function () {
    output.value = generate();
  });
  output.value = generate();
}

function setupValidator(prefix, validate, length) {
  var input = document.getElementById(prefix + "Validate");
  var result = document.getElementById(prefix + "Result");

  input.addEventListener("input", function () {
    var value = input.value.trim();
    input.classList.remove("valid", "invalid");
    result.className = "result";
    result.textContent = "";
    if (!value) {
      return;
    }

    var isValid = validate(value);
    var state = isValid ? "valid" : "invalid";
    input.classList.add(state);
    result.classList.add(state);
    if (isValid) {
      result.textContent = "\u2713 Valid";
    } else if (!/^[0-9]+$/.test(value) || value.length !== length) {
      result.textContent = "\u2717 Invalid: must be " + length + " digits";
    } else {
      result.textContent = "\u2717 Invalid: check digits do not match";
    }
  });
}

function setupCopy(button) {
  button.addEventListener("click", function () {
    var value = document.getElementById(button.dataset.target).value;
    navigator.clipboard.writeText(value).then(function () {
      button.classList.add("done");
      button.title = "Copied";
      setTimeout(function () {
        button.classList.remove("done");
        button.title = "Copy";
      }, 1500);
    });
  });
}

function init() {
  setupGenerator("vkn", generateVkn);
  setupGenerator("tckn", generateTckn);
  setupValidator("vkn", validateVkn, 10);
  setupValidator("tckn", validateTckn, 11);
  document.querySelectorAll("button.copy").forEach(setupCopy);
}

document.addEventListener("DOMContentLoaded", init);
