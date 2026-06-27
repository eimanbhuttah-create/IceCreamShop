// Add to Cart Functionality
const addButtons = document.querySelectorAll('.add-btn');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Simple visual feedback on button
        button.style.backgroundColor = '#ff85a1';
        button.style.color = 'white';
        button.innerText = 'Added!';

        // Alert message
        alert('Added to cart 🍨');

        // Reset button after 2 seconds
        setTimeout(() => {
            button.style.backgroundColor = '#b2e2f2';
            button.style.color = '#444';
            button.innerText = 'Add to Cart';
        }, 2000);
    });
});

// Log message for developer fun
console.log("Welcome to Iceyy! Stay cool. 🍦");