// Menu Data
const menuItems = [
  {
    name: "Crispy Pepper Calamari",
    category: "starters",
    price: "₹340",
    desc: "Tender squid rings tossed with crushed black pepper, curry leaves, and garlic aioli."
  },
  {
    name: "Chargrilled Paneer Tikka",
    category: "starters",
    price: "₹290",
    desc: "Cottage cheese marinated in hung yogurt and roasted spices, served with mint chutney."
  },
  {
    name: "Malabar Fish Curry",
    category: "mains",
    price: "₹520",
    desc: "Fresh catch simmered in roasted coconut milk, raw mango, and aromatic coastal spices."
  },
  {
    name: "Smoked Butter Chicken",
    category: "mains",
    price: "₹480",
    desc: "Tandoor-roasted chicken tikka in a velvety tomato-fenugreek gravy with garlic naan."
  },
  {
    name: "Truffle Mushroom Risotto",
    category: "mains",
    price: "₹450",
    desc: "Creamy Arborio rice slow-cooked with wild mushrooms, parmesan, and white truffle oil."
  },
  {
    name: "Cardamom Gulab Jamun",
    category: "desserts",
    price: "₹210",
    desc: "Warm milk-solid dumplings soaked in saffron syrup, topped with pistachio crumble."
  },
  {
    name: "Dark Chocolate Fondant",
    category: "desserts",
    price: "₹280",
    desc: "Molten 70% dark chocolate cake served with a scoop of Madagascar vanilla bean ice cream."
  }
];

const menuGrid = document.getElementById("menu-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

// Render Menu Items
function displayMenu(items) {
  menuGrid.innerHTML = items
    .map(
      (item) => `
      <div class="menu-card">
        <div>
          <div class="menu-card-header">
            <h3>${item.name}</h3>
            <span class="price">${item.price}</span>
          </div>
          <p>${item.desc}</p>
        </div>
      </div>
    `
    )
    .join("");
}

// Initial Render
displayMenu(menuItems);

// Category Filter Logic
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");
    const filtered =
      category === "all"
        ? menuItems
        : menuItems.filter((item) => item.category === category);

    displayMenu(filtered);
  });
});

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Reservation Form Handling
const reserveForm = document.getElementById("reservation-form");
const formMessage = document.getElementById("form-message");

reserveForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guest-name").value;
  const date = document.getElementById("res-date").value;
  const time = document.getElementById("res-time").value;
  const guests = document.getElementById("guest-count").value;

  formMessage.textContent = `Thank you, ${name}! Your table for ${guests} on ${date} at ${time} is reserved.`;
  reserveForm.reset();
});
// Contact Form Handling (Runs only on contact.html)
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const senderName = document.getElementById("contact-name").value;
    const subject = document.getElementById("contact-subject").value;

    contactStatus.textContent = `Thanks, ${senderName}! We have received your "${subject}" message and will reply shortly.`;
    contactForm.reset();
  });
}
