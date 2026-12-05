const cardDetail = document.getElementById('cardDetail');
const url = new URLSearchParams(window.location.search);

const p_id = url.get('productId');
console.log(p_id);

const card = cards.find(product => product.id == p_id);

const detail = `<img src="${card.image}" alt="">
            <div id="content">
                <h1 id="title">${card.title}</h1>
                <p>${card.fullDesc}</p>
                <button id="btn"><a href="index.html">Back</button>`
cardDetail.innerHTML = detail;