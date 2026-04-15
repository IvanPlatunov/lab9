function update() {
  fetch("/get_cities")
    .then((response) => response.json())
    .then((data) => {
      const ul = document.getElementById("cities_list");
      ul.innerHTML = "";
      if (Array.isArray(data) && data.length > 0) {
        data.forEach((city) => {
          const li = document.createElement("li");
          li.innerHTML = `
                        <div>${city.city_name} - ${city.date}</div>
                    `;
          ul.appendChild(li);
        });
      } else if (Array.isArray(data) && data.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Список городов пуст";
        ul.appendChild(li);
      } else {
        // Если пришла ошибка от сервера
        console.error("Unexpected data format:", data);
        alert(data.error || "Ошибка при обновлении списка городов");
      }
    })
    .catch((error) => {
      console.error(error);
      alert(error.message || "Ошибка при обновлении списка городов");
    });
}
function add_city() {
  city = document.getElementById("city").value;
  visit_date = document.getElementById("visit_date").value;
  if (!city || !visit_date) {
    alert("Поля не могут быть пустыми");
    return;
  }
  fetch("/add_city", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      city_name: city,
      date: visit_date,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.message) {
        document.getElementById("city").value = "";
        document.getElementById("visit_date").value = "";
        update();
      } else {
        alert(data.error || "Ошибка при добавлении города");
      }
    })
    .catch((error) => {
      console.error(error);
      alert(data.error || "Ошибка при добавлении города");
    });
}
function clear_all() {
  if (confirm("Вы точно хотите удалить все города?")) {
    fetch("/clear_all", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          update();
        } else {
          alert(data.error || "Ошибка при удалении списка городов");
        }
      })
      .catch((error) => {
        console.error(error);
        alert(data.error || "Ошибка при удалении списка городов");
      });
  }
}

function clear_last() {
  fetch("/clear_last", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.message) {
        update();
      } else {
        alert(data.error || "Ошибка при удалении города");
      }
    })
    .catch((error) => {
      console.error(error);
      alert(data.error || "Ошибка при удалении города");
    });
}
