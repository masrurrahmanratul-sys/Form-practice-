
const mailLabel = document.getElementById('email');

mailLabel.addEventListener('input', () => {
    
    if (email.validity.typeMismatch) {
        email.setCustomValidity('Please enter a valid email address.');
    }
        else {
            email.setCustomValidity('');
        }
});


function check() {
    const numInput = document.getElementById('num');
    const message = document.getElementById('message');
    
    if (numInput.validity.rangeOverflow || numInput.validity.rangeUnderflow) {
        message.textContent = 'Please enter a number between 1 and 10.';
    } else if (numInput.validity.valid) {
        message.textContent = 'perfect';
    }
}