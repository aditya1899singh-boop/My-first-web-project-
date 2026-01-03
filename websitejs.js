const btn = document.getElementById('magicBtn');
const heading = document.getElementById('heading');

btn.addEventListener('click', function() {
    heading.innerHTML = "Working!";
    document.body.style.backgroundColor = "yellow";
});
