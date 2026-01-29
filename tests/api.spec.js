const { test, expect } = require('@playwright/test');

const BASE = 'https://dummyjson.com/products';

test.describe('DummyJSON Products API', () => {

  // scenario 1: Fetch every product and print the ones with odd IDs
  test('Get all products and print odd-ID titles', async ({ request }) => {
    // limit=0 tells the API to return all products at once
    const response = await request.get(`${BASE}?limit=0`);
    expect(response.status()).toBe(200);

    const { products } = await response.json();

    // keep only the products whose ID is odd
    const oddProducts = products.filter(p => p.id % 2 !== 0);
    expect(oddProducts.length).toBeGreaterThan(0);

    // log each one so we can see them in the test output
    oddProducts.forEach(p => console.log(`Product [${p.id}]: ${p.title}`));
  });

  // scenario 2: Add a neew product and verify
  test('Create a new product', async ({ request }) => {
    const newProduct = {
      title: 'Test Product',
      description: 'A product created by Playwright API test',
      price: 29.99,
      brand: 'TestBrand',
    };

    const response = await request.post(`${BASE}/add`, { data: newProduct });
    expect(response.status()).toBe(201);

    const body = await response.json();

    // the API should return an id for created product
    expect(body).toHaveProperty('id');

    // everything we sent should come back unchanged
    expect(body.title).toBe(newProduct.title);
    expect(body.description).toBe(newProduct.description);
    expect(body.price).toBe(newProduct.price);
    expect(body.brand).toBe(newProduct.brand);
  });

  // scenario 3: Read a product, update only its title, confirm nothing else changed
  test('Get product #3, update its title, verify other fields stay the same', async ({ request }) => {
    // step 1 - fetch the original product
    const getResponse = await request.get(`${BASE}/3`);
    expect(getResponse.status()).toBe(200);
    const original = await getResponse.json();

    // step 2 - send an update that only changes the title
    const putResponse = await request.put(`${BASE}/3`, {
      data: { title: 'Updated Title' },
    });
    expect(putResponse.status()).toBe(200);
    const updated = await putResponse.json();

    // step 3 - tittle should be new, everything else should match the original
    expect(updated.title).toBe('Updated Title');
    expect(updated.id).toBe(original.id);
    expect(updated.price).toBe(original.price);
    expect(updated.brand).toBe(original.brand);
    expect(updated.category).toBe(original.category);
  });

  // scenario 4: Parametrized delay test
  // API acceptss a "delay" query param (in ms)
  // we assert every response arrives within 1 second
  // delay=0 should pass; delay=5000 and delay=6000 are expected to fail
  for (const delay of [0, 5000, 6000]) {
    test(`Response time with delay=${delay}ms should be under 1s`, async ({ request }) => {
      const start = Date.now();
      const response = await request.get(`${BASE}?delay=${delay}`);
      const elapsed = Date.now() - start;

      expect(response.status()).toBe(200);

      console.log(`delay=${delay}ms => actual: ${elapsed}ms`);

      // this will fail for large delays
      expect(elapsed).toBeLessThanOrEqual(1000);
    });
  }

});
