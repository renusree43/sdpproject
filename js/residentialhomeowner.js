let currentCard = null;

        // Modal Elements
        const modal = document.getElementById('editModal');
        const titleInput = document.getElementById('editTitle');
        const priceInput = document.getElementById('editPrice');
        const statusInput = document.getElementById('editStatus');

        function addNewProperty() { alert("Add Property Clicked"); }
        function messageTenant(name) { alert("Messaging " + name); }
        function completeMaintenance() { confirm("Mark maintenance as complete?"); }
        function markRented() { confirm("Mark this property as rented?"); }

        // --- EDIT FUNCTIONALITY ---

        function openEditModal(button) {
            // 1. Find the parent card
            currentCard = button.closest('.listing-card');

            // 2. Get current values from the card HTML
            const currentTitle = currentCard.querySelector('.property-title').innerText;
            const currentPrice = currentCard.querySelector('.price-tag').innerText.replace('₹ ', '').replace(',', '');
            const badge = currentCard.querySelector('.status-badge');
            
            // Determine status based on badge class
            let currentStatus = 'occupied'; // default
            if (badge.classList.contains('status-vacant')) currentStatus = 'vacant';
            if (badge.classList.contains('status-maintenance')) currentStatus = 'maintenance';

            // 3. Populate Modal Inputs
            titleInput.value = currentTitle;
            priceInput.value = currentPrice;
            statusInput.value = currentStatus;

            // 4. Show Modal
            modal.style.display = 'flex';
        }

        function closeModal() {
            modal.style.display = 'none';
            currentCard = null;
        }

        function saveChanges() {
            if (!currentCard) return;

            // 1. Get new values from inputs
            const newTitle = titleInput.value;
            const newPrice = priceInput.value;
            const newStatus = statusInput.value;

            // 2. Update Card HTML
            currentCard.querySelector('.property-title').innerText = newTitle;
            currentCard.querySelector('.price-tag').innerText = '₹ ' + newPrice; // Simple formatting

            // 3. Update Status Badge logic
            const badge = currentCard.querySelector('.status-badge');
            
            // Reset classes
            badge.className = 'status-badge'; 
            
            // Apply new class and text
            if (newStatus === 'occupied') {
                badge.classList.add('status-occupied');
                badge.innerText = 'Occupied';
            } else if (newStatus === 'vacant') {
                badge.classList.add('status-vacant');
                badge.innerText = 'Vacant';
            } else if (newStatus === 'maintenance') {
                badge.classList.add('status-maintenance');
                badge.innerText = 'Maintenance';
            }

            // 4. Close Modal
            closeModal();
            alert("Changes Saved Successfully!");
        }

        // Close modal if clicking outside content
        window.onclick = function(event) {
            if (event.target == modal) {
                closeModal();
            }
        }