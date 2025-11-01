// script.js

// Function to handle appointment booking
function bookAppointment() {
    // Get the selected doctor from the dropdown
    const doctorSelect = document.getElementById('doctorSelect');
    const selectedDoctor = doctorSelect.value;
  
    // Check if a doctor is selected
    if (selectedDoctor) {
      // If a doctor is selected, show a success alert
      alert(`Your appointment with ${selectedDoctor} has been successfully booked!`);
    } else {
      // If no doctor is selected, show an error alert
      alert('Please select a doctor before booking an appointment.');
    }
  }