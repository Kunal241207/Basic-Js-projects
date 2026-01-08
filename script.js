const countElem = document.getElementById('count');
const increase = document.getElementById('inc');
const decrease = document.getElementById('dec');
const Res = document.getElementById('reset');

increase.addEventListener('click',function(){
    let curr = parseInt(countElem.innerText);
    countElem.innerText = curr + 1
})

decrease.addEventListener('click',function(){
    let curr = countElem.innerText;
    if (curr == '0'){
        countElem.innerText = curr - 0
    }
    else{countElem.innerText = curr - 1}
})

Res.addEventListener('click',function(){
    countElem.innerText = 0
})