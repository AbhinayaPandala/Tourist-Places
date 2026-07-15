var places = [
{
banner:'https://images.pexels.com/photos/28762052/pexels-photo-28762052/free-photo-of-taj-mahal-with-tourists-and-clear-sky.jpeg?auto=compress&cs=tinysrgb&w=1600',
title:'Taj Mahal',
description:'It is regarded as one of the best examples of Mughal architecture and a symbol of Indian history. The Taj Mahal attracts millions of visitors every year.'
},

{
banner:'https://tse4.mm.bing.net/th/id/OIP.8bFy6BvnAlRjmsS0JmCr6QHaFj?pid=Api&P=0&h=180',
title:'Red Fort',
description:'It is regarded as one of the best examples of Mughal architecture and a symbol of Indian history.'
},

{
banner:'https://tse2.mm.bing.net/th/id/OIP.ggj7xFzg1OCqkPG26y5f7QHaEo?pid=Api&P=0&h=180',
title:'Charminar',
description:'Charminar is one of the most famous monuments in Hyderabad and a symbol of the city.'
}
];

var btn = document.querySelector('#btn');
var container = document.querySelector('#container');

btn.addEventListener('click', () => {

places.forEach((place) => {

let divEle = document.createElement('div');
divEle.classList.add('card');

let imgEle = document.createElement('img');
imgEle.src = place.banner;
divEle.appendChild(imgEle);

let h2Ele = document.createElement('h3');
h2Ele.innerText = place.title;
divEle.appendChild(h2Ele);

let pEle = document.createElement('p');
pEle.innerText = place.description;
divEle.appendChild(pEle);

container.appendChild(divEle);

});

});