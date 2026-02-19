let products = JSON.parse(localStorage.getItem("products")) || [];
let filteredProducts = [...products];

displayProducts();
loadCategories();

//Add Product

function addProduct(){

    let title = document.getElementById("title").value;
    let price = document.getElementById("price").value;
    let category = document.getElementById("category").value;
    let imageFile = document.getElementById("image").files[0];

    if(title==="" || price==="" || !imageFile){
        alert("Title, price and image required!");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(){

        let product = {
            id: Date.now(),
            title,
            price: Number(price),
            image: reader.result,
            category
        };

        products.push(product);
        saveData();

        filteredProducts = [...products];
        displayProducts();
        loadCategories();
        clearInputs();
    };

    reader.readAsDataURL(imageFile);
}

//Display Product

function displayProducts(){

    let list = document.getElementById("productList");
    list.innerHTML = "";

    filteredProducts.forEach(p => {
        list.innerHTML += `
        <div class="card">
            <img src="${p.image}" width="200"><br>
            <b>${p.title}</b>
            <p>₹${p.price}</p>
            <p>${p.category}</p>
            <button onclick="editProduct(${p.id})">Edit</button>
            <button onclick="deleteProduct(${p.id})">Delete</button>
        </div>`;
    });
}

//delete Product

function deleteProduct(id){
    products = products.filter(p => p.id !== id);
    saveData();
    filteredProducts = [...products];
    displayProducts();
    loadCategories();
}

//edit Product

function editProduct(id){

    let p = products.find(p => p.id === id);

    title.value = p.title;
    price.value = p.price;
    category.value = p.category;

    deleteProduct(id);
}

//storage

function saveData(){
    localStorage.setItem("products", JSON.stringify(products));
}

//seaerch Product

function searchProduct(){
    let value = search.value.toLowerCase();
    filteredProducts = products.filter(p =>
        p.title.toLowerCase().includes(value)
    );
    displayProducts();
}

//sort Product

function sortProduct(type){

    if(type === "low"){
        filteredProducts.sort((a,b)=>a.price-b.price);
    }
    if(type === "high"){
        filteredProducts.sort((a,b)=>b.price-a.price);
    }

    displayProducts();
}

//Filter Product

function loadCategories(){

    let select = document.getElementById("categoryFilter");
    let cats = [...new Set(products.map(p=>p.category))];

    select.innerHTML = `<option value="">All Categories</option>`;

    cats.forEach(c=>{
        select.innerHTML += `<option value="${c}">${c}</option>`;
    });
}

function filterCategory(cat){

    if(cat===""){
        filteredProducts = [...products];
    }else{
        filteredProducts = products.filter(p=>p.category===cat);
    }

    displayProducts();
}

//clear inputs

function clearInputs(){
    title.value="";
    price.value="";
    category.value="";
    image.value="";
}
