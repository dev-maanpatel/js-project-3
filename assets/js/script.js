$(document).ready(function () {
  let boxCount = parseInt(prompt("✨ How many box do you want?", "1"));

  if (isNaN(boxCount) || boxCount <= 0) {
    alert("Invalid number! Defaulting to 10 boxes.");
    boxCount = 10;
  }

  for (let i = 1; i <= boxCount; i++) {
    $("#box-container").append(`<input type="number" id="box${i}" class="input-box">`);
  }

  $("#random").on("click", function () {
    $(".input-box").removeClass("highlight");
    for (let i = 1; i <= boxCount; i++) {
      let randomValue = Math.floor(Math.random() * 100);
      $(`#box${i}`).val(randomValue);
    }
    $("#result").text("");
  });

  $("#clear").on("click", function () {
    for (let i = 1; i <= boxCount; i++) {
      $(`#box${i}`).val('');
    }
    $(".input-box").removeClass("highlight");
    $("#result").text("");
  });

  $("#max").on("click", function () {
    let max = -Infinity;
    let maxId = null;
    $(".input-box").removeClass("highlight");
    for (let i = 1; i <= boxCount; i++) {
      let val = parseInt($(`#box${i}`).val());
      if (val > max) {
        max = val;
        maxId = `#box${i}`;
      }
    }
    if (maxId) {
      $(maxId).addClass("highlight");
    }
    $("#result").text("Max Value: " + max);
  });

  $("#min").on("click", function () {
    let min = Infinity;
    let minId = null;
    $(".input-box").removeClass("highlight");
    for (let i = 1; i <= boxCount; i++) {
      let val = parseInt($(`#box${i}`).val());
      if (!isNaN(val) && val < min) {
        min = val;
        minId = `#box${i}`;
      }
    }
    if (minId) {
      $(minId).addClass("highlight");
    }
    $("#result").text("Min Value: " + min);
  });

  $("#add").on("click", function () {
    let sum = 0;
    for (let i = 1; i <= boxCount; i++) {
      let val = parseFloat($(`#box${i}`).val());
      if (!isNaN(val)) {
        sum += val;
      }
    }
    $("#result").text("Total Sum: " + sum);
  });

  $("#avg").on("click", function () {
    let sum = 0;
    let count = 0;
    for (let i = 1; i <= boxCount; i++) {
      let val = parseFloat($(`#box${i}`).val());
      if (!isNaN(val)) {
        sum += val;
        count++;
      }
    }
    let avg = count > 0 ? (sum / count) : 0;
    $("#result").text("Average: " + avg.toFixed(2));
  });
});
