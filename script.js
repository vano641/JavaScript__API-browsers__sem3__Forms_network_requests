// Для успешной работы НЕ ЗАБЫТЬ НАЖАТЬ КНОПУ GO LIVE В VSC
const urlData = './data.json';

async function getData(urlData) {
    try {
        const response = await fetch(urlData);
        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error.message);
    }
}

    document.addEventListener('DOMContentLoaded', async (e) => {
        const productsData = await getData(urlData); // получаем данные

        const productListEl = document.querySelector('#productList');

//Функция отображения товаров выбранной категории:
        function displayProducts(category) {
            productListEl.innerHTML = ''; // должен быть пустым

            productsData.forEach(product => {
                if (category === '' || product.category === category) {
                    const listItem = document.createElement('li');
                    listItem.textContent = product.name;
                    productListEl.append(listItem);
                }
            });
        };
// Что именно выбрано в select:
        categorySelect.addEventListener('change', ev => {
            const selectedCategory = categorySelect.value;
            displayProducts(selectedCategory);
        });

        displayProducts(''); // изначально передаем пустое значение, чтобы вывести все Товары
    });

