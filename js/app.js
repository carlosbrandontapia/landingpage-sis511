// BOTON HERO
const btnComprar = document.getElementById('btnComprar');

btnComprar.addEventListener('click', () => {
    alert('¡Bienvenido a Urban Style! Explora nuestros productos.');
});

// BOTONES DE PRODUCTOS
const botones = document.querySelectorAll('.card button');

botones.forEach((boton) => {
    boton.addEventListener('click', () => {
        alert('Producto agregado al carrito');
    });
});