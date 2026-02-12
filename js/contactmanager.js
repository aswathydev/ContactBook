let contacts = [];

const contactList = document.getElementById("contactBookList");
const form = document.getElementById("contactForm");
const searchInput = document.getElementById("search");

// Fetch contacts from local JSON
async function fetchContacts() {
    try {
        const response = await fetch("/json/contacts.json");
        if (!response.ok) throw new Error("Failed to load contacts");

        contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        alert(error.message);
    }
}

document.addEventListener("DOMContentLoaded", fetchContacts);

// Display contacts
function displayContacts(contacts) {
    contacts.sort((a, b) => a.name.localeCompare(b.name));

    const list = document.getElementById("contactBookList");
    list.innerHTML = "";

    contacts.forEach(contact => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
            <div>
                <strong>${contact.name}</strong><br>
                <small>${contact.phone}</small>
            </div>
            <div>
                <button class="btn btn-sm btn-warning me-2" onclick="editContact(${contact.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteContact(${contact.id})">Delete</button>
            </div>
        `;

        list.appendChild(li);
    });
}


// Add Contact (Temporary – not saved to file)
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    const newContact = {
        id: Date.now(),
        name,
        phone
    };

    contacts.push(newContact);
    displayContacts(contacts);
    form.reset();
});

// Delete Contact (Temporary)
function deleteContact(id) {
    contacts = contacts.filter(contact => contact.id !== id);
    displayContacts(contacts);
}

// Edit Contact
function editContact(id) {
    const contact = contacts.find(c => c.id === id);

    document.getElementById("name").value = contact.name;
    document.getElementById("phone").value = contact.phone;

    deleteContact(id);
}

// Search
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(query) ||
        contact.phone.includes(query)
    );

    displayContacts(filtered);
});
