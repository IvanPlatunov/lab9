const { response } = require("express");
function update() {
  fetch("/get_cities")
    .then((response) => response.json())
    .then((cities) => {
      if (data.success) {
        const ul = document.getElementById("cities_list");
        ul.innerHTML = "";
        cities.forEach((element) => {
          const li = document.createElement("li");
          li.innerHTML = `
                <div>${city.city_name}</div>
                <div>${city.visit_date}</div>
            `;
          ul.appendChild(li);
        });
      }
    });
}
function add_city() {
  city = document.getElementById("city");
  visit_date = document.getElementById("visit_date");
  if (!city || !visit_date) {
    alert("Поля не могут быть пустыми");
    return;
  }
  fetch("/add_city", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      city_name: city,
      visit_date: visit_date,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        document.getElementById("city").value = "";
        document.getElementById("visit_date").value = "";
        update();
      }
    });
}
function clear_all() {
  if (confirm("Вы точно хотите удалить все города?")) {
    fetch("/clear_all", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          update();
        }
      });
  }
}

function clear_last() {
  fetch("/clear_last", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        update();
      }
    });
}
