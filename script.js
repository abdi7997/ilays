document.getElementById('donationForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const amount = document.getElementById('amount').value.trim();
  const message = document.getElementById('message').value.trim();

  if (name === '' || amount === '') {
    alert("Please fill in your name and donation amount.");
    return;
  }

  const listItem = document.createElement('li');
  listItem.innerHTML = `<strong>${name}</strong> donated <strong>$${amount}</strong><br>${message || ''}`;
  document.getElementById('donationList').appendChild(listItem);

  // Clear form
  document.getElementById('donationForm').reset();
});
