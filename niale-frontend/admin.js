const apiUrl = '/api/products';
const tableBody = document.querySelector('#products-table tbody');
const form = document.getElementById('add-product-form');

// Load and display products
async function loadProducts() {
  const res = await fetch(apiUrl);
  const products = await res.json();

  tableBody.innerHTML = '';
  products.forEach(product => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${product.id}</td>
      <td><input type="text" data-id="${product.id}" data-field="name" value="${product.name}" /></td>
      <td><input type="number" data-id="${product.id}" data-field="price" value="${product.price}" /></td>
      <td><input type="text" data-id="${product.id}" data-field="description" value="${product.description}" /></td>
      <td><input type="checkbox" data-id="${product.id}" data-field="onSale" ${product.onSale ? 'checked' : ''} /></td>
      <td>
        <button data-id="${product.id}" class="delete-btn">Delete</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// Update product on input change
tableBody.addEventListener('change', async (e) => {
  const target = e.target;
  const id = target.dataset.id;
  const field = target.dataset.field;

  if (!id || !field) return;

  let value;
  if (target.type === 'checkbox') {
    value = target.checked;
  } else if (target.type === 'number') {
    value = Number(target.value);
  } else {
    value = target.value;
  }

  // Get existing product data to keep fields intact
  const res = await fetch(`${apiUrl}`);
  const products = await res.json();
  const product = products.find(p => p.id === Number(id));

  const updatedProduct = {
    ...product,
    [field]: value
  };

  await fetch(`${apiUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedProduct)
  });
});

// Delete product on button click
tableBody.addEventListener('click', async (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.dataset.id;
    await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
    loadProducts();
  }
});

// Add new product
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const newProduct = {
    name: formData.get('name'),
    price: Number(formData.get('price')),
    description: formData.get('description'),
    onSale: formData.get('onSale') === 'on' || false
  };

  await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newProduct)
  });

  form.reset();
  loadProducts();
});

// Initial load
loadProducts();

