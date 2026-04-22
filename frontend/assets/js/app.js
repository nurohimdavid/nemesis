document.addEventListener("DOMContentLoaded", async () => {

  try {
    const res = await fetch("http://127.0.0.1:3000/api/packages");
    const data = await res.json();
    // 🔥 KPI AI (PASTE DI SINI)
document.getElementById("total").innerText = data.length;

const high = data.filter(d => d.severity === "high").length;
const med = data.filter(d => d.severity === "med").length;
const low = data.filter(d => d.severity === "low").length;

document.getElementById("high").innerText = high;
document.getElementById("med").innerText = med;
document.getElementById("low").innerText = low;

const ctx = document.getElementById("riskChart").getContext("2d");


new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["HIGH", "MED", "LOW"],
    datasets: [{
      label: "Jumlah Paket",
      data: [
        high,
        med,
        low
      ],
      backgroundColor: [
        "red",
        "orange",
        "green"
      ]
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    }
  }
});
    

    console.log("DATA FRONTEND:", data);

    const tbody = document.getElementById("data-body");

    if (!tbody) {
      console.error("tbody gak ketemu!");
      return;
    }

    tbody.innerHTML = "";

    data.forEach((item, i) => {
      // 🔥 WARNA BERDASARKAN AI
      let color = "green";

      if (item.severity === "high") color = "red";
      else if (item.severity === "med") color = "orange";

     const row = `
  <tr style="background-color:${
    item.severity === "high" ? "#3a0000" :
    item.severity === "med" ? "#3a2a00" :
    "transparent"
  }">
    <td>${i + 1}</td>
    <td>${item.package_name}</td>
    <td>${item.owner_name}</td>
    <td>Rp ${Number(item.budget).toLocaleString()}</td>
    
    <td style="color:${color}; font-weight:bold">
      ${item.severity ? item.severity.toUpperCase() : "-"}
    </td>
    <td>${item.reason || "-"}</td>
  </tr>
`;

      tbody.innerHTML += row;
    });

  } catch (err) {
    console.error("ERROR:", err);
  }
});