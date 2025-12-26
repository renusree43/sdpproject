// --- 1. FILTER FUNCTIONALITY ---

// Select DOM elements
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const cards = document.querySelectorAll('.listing-card');
const noResultsMsg = document.getElementById('noResults');

/**
 * Filters the property listings based on the search text input
 * and the selected category dropdown.
 */
function filterListings() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    let visibleCount = 0;

    cards.forEach(card => {
        // Get the data-category attribute assigned to the HTML element
        const cardCategory = card.getAttribute('data-category');
        
        // Get all text content from the card to search against
        const cardContent = card.innerText.toLowerCase();

        // Check Category Match (or if 'all' is selected)
        const categoryMatch = (selectedCategory === 'all') || (selectedCategory === cardCategory);

        // Check Text Search Match
        const searchMatch = cardContent.includes(searchTerm);

        // Apply Visibility based on both conditions
        if (categoryMatch && searchMatch) {
            card.classList.remove('hidden');
            visibleCount++;
        } else {
            card.classList.add('hidden');
        }
    });

    // Show "No Results" message if everything is hidden
    if (visibleCount === 0) {
        if (noResultsMsg) noResultsMsg.style.display = 'block';
    } else {
        if (noResultsMsg) noResultsMsg.style.display = 'none';
    }
}

// Attach Event Listeners to trigger filtering automatically
if (searchInput) {
    searchInput.addEventListener('input', filterListings);
}

if (categoryFilter) {
    categoryFilter.addEventListener('change', filterListings);
}


// --- 2. FAVORITE BUTTON TOGGLE ---

/**
 * Toggles the 'active' class on the heart icon.
 * This function is called directly by the onclick attribute in HTML.
 * @param {HTMLElement} icon - The heart icon element that was clicked
 */
function toggleFavorite(icon) {
    // Toggle the 'active' class which changes color to red via CSS
    icon.classList.toggle('active');
    
    // Optional: Log action to console (simulating data persistence)
    const propertyTitle = icon.closest('.listing-card').querySelector('.title').innerText;
    
    if(icon.classList.contains('active')) {
        console.log(`Added to favorites: ${propertyTitle}`);
    } else {
        console.log(`Removed from favorites: ${propertyTitle}`);
    }
}


// --- 3. CONTACT OWNER ACTION ---

/**
 * Simulates a contact action.
 * @param {string} name - The name of the owner
 * @param {string} number - The phone number
 */
function contactOwner(name, number) {
    // In a real app, this might open a 'tel:' link or WhatsApp API
    alert(`Initiating call to ${name}...\nNumber: ${number}\n\n(This is a demo action)`);
}