/* Car Brands Data – Easy to edit */
const carBrands = [
  // Available brands (you support these)
  { name: "Volkswagen", available: true },
  { name: "Audi", available: true },
  { name: "BMW", available: true },
  { name: "Mercedes-Benz", available: true },
  { name: "Toyota", available: true },
  { name: "Volvo", available: true },
  { name: "Škoda", available: true },
  { name: "Seat", available: true },
  { name: "Ford", available: true },
  { name: "Opel", available: true },

  // Coming soon (you don't support these yet)
  { name: "Peugeot", available: false },
  { name: "Citroën", available: false },
  { name: "Renault", available: false },
  { name: "Nissan", available: false },
  { name: "Honda", available: false },
  { name: "Hyundai", available: false },
  { name: "Kia", available: false },
  { name: "Mazda", available: false },
  { name: "Mitsubishi", available: false },
  { name: "Subaru", available: false },
  { name: "Lexus", available: false },
  { name: "Porsche", available: false },
  { name: "Land Rover", available: false },
  { name: "Jaguar", available: false },
  { name: "Mini", available: false },
  { name: "Fiat", available: false },
  { name: "Alfa Romeo", available: false },
  { name: "Tesla", available: false },
  { name: "BYD", available: false },
  { name: "Polestar", available: false }
];

// Sort alphabetically
carBrands.sort((a, b) => a.name.localeCompare(b.name));

function renderBrands() {
  const availableList = document.getElementById("available-brands");
  const comingSoonList = document.getElementById("coming-soon-brands");
  const searchInput = document.getElementById("brand-search");

  function filterAndRender() {
    const query = searchInput.value.toLowerCase();
    availableList.innerHTML = "";
    comingSoonList.innerHTML = "";

    const filtered = carBrands.filter(brand =>
      brand.name.toLowerCase().includes(query)
    );

    filtered.forEach(brand => {
      const div = document.createElement("div");
      div.className = "brand-item";
      div.textContent = brand.name;

      if (brand.available) {
        div.classList.add("available");
        div.onclick = () => selectBrand(brand.name);
        availableList.appendChild(div);
      } else {
        div.classList.add("coming-soon");
        div.innerHTML = `${brand.name} <span class="badge">Coming soon</span>`;
        comingSoonList.appendChild(div);
      }
    });

    if (availableList.children.length === 0) {
      availableList.innerHTML = '<p class="empty">No available brands match your search.</p>';
    }
    if (comingSoonList.children.length === 0) {
      comingSoonList.innerHTML = '<p class="empty">No coming soon brands match your search.</p>';
    }
  }

  searchInput.addEventListener("input", filterAndRender);
  filterAndRender();
}

function selectBrand(brandName) {
  alert(`You selected: ${brandName}\n\nNext step would be: choose model → year → see available keys.`);
  // Later this can open model selection or product list
}

document.addEventListener("DOMContentLoaded", renderBrands);
