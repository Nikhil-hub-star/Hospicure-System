// script.js

// Function to filter the district list
function filterDistrict() {
    // Get the selected value from the dropdown
    const filterValue = document.getElementById('districtFilter').value;
  
    // Get all district list items
    const districtListItems = document.querySelectorAll('#districtList li');
  
    // Loop through the list items
    districtListItems.forEach(item => {
      // Check if the item's data-district matches the filter value or if "all" is selected
      if (filterValue === 'all' || item.dataset.district === filterValue) {
        item.style.display = 'list-item'; // Show the item
      } else {
        item.style.display = 'none'; // Hide the item
      }
    });
  }