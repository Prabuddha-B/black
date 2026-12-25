function submitFeedback() {
    const fields = document.querySelectorAll('input, select, textarea');
    for (const field of fields) {
        if (!field.reportValidity()) {
            return;
        }
    }

    document.getElementById('userName').textContent = document.getElementById('name').value;
    document.getElementById('userAge').textContent = document.getElementById('age').value;
    document.getElementById('userEmail').textContent = document.getElementById('email').value;
    document.getElementById('userJob').textContent = document.getElementById('job').value;
    document.getElementById('userDesignation').textContent = document.getElementById('designation').value;
    document.getElementById('userProductChoice').textContent = document.getElementById('productType').value;
    document.getElementById('userFeedback').textContent = document.getElementById('feedbackText').value;
    document.getElementById('userInfo').style.display = 'block';
    alert('Thank you for your valuable feedback');
}

document.getElementById('submitBtn').addEventListener('click', submitFeedback);

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && event.target.matches('input')) {
        event.preventDefault();
        submitFeedback();
    }
});

