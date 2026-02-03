var b = document.getElementById('btn');



b.onmouseenter = function () {

    var x = Math.random() * (window.innerWidth - 100);
    var y = Math.random() * (window.innerHeight - 50);


    b.style.left = x + 'px';
    b.style.top = y + 'px';
};