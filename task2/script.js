const c1 = document.querySelector('#c1');
const a1 = document.querySelector('#a1');
const p1 = document.querySelector('#p1')
c1.addEventListener('click', (event) =>{
    console.log('Служит для вывода информации в консоль')
})
a1.addEventListener('click', (event) =>{
    alert('Служит для вывода информации пользователю')
})
p1.addEventListener('click', (event) =>{
    prompt('Служит для вывода отображения диалогового окна с запросом на ввод текста')
})