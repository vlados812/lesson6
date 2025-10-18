const word = document.querySelector('#word');
const element = document.querySelector('#duplicateField');
element.textContent = word.value;

const click = document.querySelector ('#click')
click.addEventListener('click', function (event) {
    event.preventDefault();
   console.log(word.value);
   word.value='';

});
