document.getElementById('questionnaireForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const age = parseInt(document.getElementById('age').value);
  const dob = document.getElementById('dob').value;
  const location = document.getElementById('location').value;
  const mobile = document.getElementById('mobile').value.trim();

  const mobilePattern = /^\d{12,13}$/;

  if (!fullName) {
    alert('Please enter your full name.');
    return;
  }

  if (!Number.isInteger(age) || age < 1 || age > 120) {
    alert('Please enter a valid age.');
    return;
  }

  if (!dob) {
    alert('Please select your date of birth.');
    return;
  }

  if (!location) {
    alert('Please enter your location.');
    return;
  }

  if (!mobilePattern.test(mobile)) {
    alert('Please enter a valid mobile number (12 to 13 digits).');
    return;
  }

  alert('Form submitted successfully!');
  this.reset();
});