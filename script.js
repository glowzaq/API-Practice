document.addEventListener('DOMContentLoaded', () => {
    const spinner = document.getElementById('spinner');
    const errorPara = document.getElementById('errorPara');
    const display = document.getElementById('display');
    const productCard = document.getElementById('productCard');

    async function getProducts() {
        try {
            const response = await fetch('https://fakestoreapi.com/products');

            const productData = await response.json();
            
            spinner.style.display = 'none';

            productData.forEach((products) => {
                const { image, category, description, price, title } = products;
                const card = document.createElement('div');
                card.className = 'productItems';
                let maxNumber = 100;
                let shortDesc = description.slice(0, maxNumber);
                let lastSpaceIndex = shortDesc.lastIndexOf(" ");
                shortDesc = description.slice(0, lastSpaceIndex);
                let remainingText = description.slice(lastSpaceIndex);

                card.innerHTML = `
                <img src="${image}" style="max-width: 100px;">
                <h4 style="padding-top: 30px;">${title}</h4>
                <h5>${category}</h5>
                <p id="desc" style="text-align; justify;">${shortDesc}<span id="dots">...</span><span id="more-text" style="display: none;">${remainingText}</span>
                <button id="btn" style="margin-top: 20px; border-radius: 5px; padding: 5px; background-color: #00a3ee; color: #141429;">Read more</button> 
                <p>$${price}</p>
                `
                productCard.appendChild(card);
                
                let btn = card.querySelector('#btn');
                let moreText = card.querySelector('#more-text');
                let dots = card.querySelector('#dots');
                

                btn.addEventListener('click', ()=>{
                    if (moreText.style.display === 'none') {
                        dots.style.display = 'none';
                        moreText.style.display = 'inline';
                        btn.textContent = 'Read less';
                    }else {
                        dots.style.display = 'inline';
                        moreText.style.display = 'none'
                        btn.textContent = 'Read more';
                    }
                })
            });
        } catch (error) {
            spinner.style.display = 'block';
            errorPara.textContent = 'Error displaying products';
            
        }
    }
    getProducts();
})