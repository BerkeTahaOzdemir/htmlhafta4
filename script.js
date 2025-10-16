document.addEventListener('DOMContentLoaded', function() {

    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('.thumbnail');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('mouseover', function() {
            mainImage.src = this.src;
        });
    });
    
    const productItems = document.querySelectorAll('.product-item');

    productItems.forEach(item => {
        item.addEventListener('click', function() {
            productItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

});