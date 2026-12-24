const link = document.querySelectorAll('.items_bar a');
link.forEach(element => {
    element.addEventListener('click', function() {
      link.forEach (function(element) 
        {element.classList.remove('selected')
     })
        element.classList.add('selected')})
});
