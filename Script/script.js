let datas = [];

const login = document.querySelector(".auth")
const savat = document.querySelector(".savat")

const carts = document.querySelector('.carts');
const searc = document.querySelector('.search');

 const token = localStorage.getItem('token');

function updateAuthUI(){
    if(token){
        savat.classList.remove('hiden')
        login.classList.add('hiden')
    }else{
        savat.classList.add('hiden')
        login.classList.remove('hiden')
    }
}
updateAuthUI()

function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
}

async function getApi() {
    const response = await fetch('https://fakestoreapi.com/products', {
        method: 'GET'
    });
    datas = await response.json();
    return datas;
}


function renderProducts(list) {
    carts.innerHTML = '';

    if (!list.length) {
        carts.innerHTML = '<p>Mahsulot topilmadi</p>';
        return;
    }


    list.forEach(product => {
        const cart = document.createElement('div');
        cart.className = 'cart';

        const img = document.createElement('img');
        img.className = 'card-img-top';
        img.src = product.image;
        img.alt = product.title;

        const title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = product.title;

        const price = document.createElement('p');
        price.textContent = `Narxi: $${product.price}`;

        const rate = document.createElement('p');
        rate.textContent = `Reyting: ${product.rating?.rate ?? ''}`;

        const addBtn = document.createElement('button');
        addBtn.className = 'cart-button';
        addBtn.type = 'button';
        addBtn.textContent = 'Savatga';
    

        addBtn.addEventListener('click', () => {
           

            if (!token) {
                localStorage.setItem('pendingCartProduct', JSON.stringify(product));
                window.location.href = './auth/index.html';
                return;
            }

            addToCart(product);
            addBtn.textContent = "Qo'shildi ✓";
            setTimeout(() => {
                addBtn.textContent = 'Savatga';
            }, 900);
        });
    


        cart.append(img, title, price, rate, addBtn);
        carts.appendChild(cart);
    });

}

searc?.addEventListener('input', () => {
    const q = searc.value.trim().toLowerCase();
    const filtered = datas.filter(p => p.title.toLowerCase().includes(q));
    renderProducts(filtered);
});

async function front() {
    const list = await getApi();
    renderProducts(list);
}

front();