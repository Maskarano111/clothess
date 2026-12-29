import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  addCartItem,
  buildOrderWhatsAppMessage,
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartSummary,
  filterAndSortProducts,
  formatCurrencyGHS,
  removeCartItem,
  updateCartQuantity,
  validateInquiryForm,
} from './boutique';

test('filterAndSortProducts filters by category, new arrivals, and search query', () => {
  const heels = filterAndSortProducts(PRODUCTS, {
    category: 'heels',
    query: '',
    sort: 'featured',
  });
  assert.equal(heels.length, 2);
  assert.ok(heels.every((p) => p.category === 'heels'));

  const newArrivals = filterAndSortProducts(PRODUCTS, {
    category: 'new',
    query: '',
    sort: 'featured',
  });
  assert.ok(newArrivals.length >= 3);
  assert.ok(newArrivals.every((p) => p.isNewArrival));

  const searched = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    query: 'chevron',
    sort: 'featured',
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'noir-chevron-top-handle');
});

test('filterAndSortProducts sorts accurately by price ascending and descending', () => {
  const asc = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    query: '',
    sort: 'price-asc',
  });
  for (let i = 1; i < asc.length; i += 1) {
    assert.ok(asc[i].price >= asc[i - 1].price);
  }

  const desc = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    query: '',
    sort: 'price-desc',
  });
  for (let i = 1; i < desc.length; i += 1) {
    assert.ok(desc[i].price <= desc[i - 1].price);
  }
});

test('cart state adds, merges identical variants, increments, removes, and totals accurately', () => {
  const heel = PRODUCTS[0];
  const bag = PRODUCTS[2];

  let cart = addCartItem([], heel, 'EU 39', 'Champagne Gold', 1);
  cart = addCartItem(cart, heel, 'EU 39', 'Champagne Gold', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addCartItem(cart, bag, 'Medium (26cm)', 'Obsidian Black', 1);
  assert.equal(cart.length, 2);

  const summary = calculateCartSummary(cart);
  assert.equal(summary.itemCount, 3);
  assert.equal(summary.subtotal, heel.price * 2 + bag.price);

  const decremented = updateCartQuantity(cart, cart[1].key, -1);
  assert.equal(decremented.length, 1);

  const cleared = removeCartItem(decremented, decremented[0].key);
  assert.equal(cleared.length, 0);
});

test('validateInquiryForm rejects blank or invalid customer fields and accepts valid input', () => {
  const emptyErrors = validateInquiryForm({
    fullName: '',
    whatsappNumber: '123',
    deliveryLocation: ' ',
    notes: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.whatsappNumber);
  assert.ok(emptyErrors.deliveryLocation);

  const validErrors = validateInquiryForm({
    fullName: 'Akosua Mensah',
    whatsappNumber: '+233 24 555 1290',
    deliveryLocation: 'East Legon, Accra',
    notes: 'Deliver before 5 PM',
  });
  assert.deepEqual(validErrors, {});
});

test('WhatsApp message and URL builders include Maame Frempah, items, sizes, and customer details', () => {
  const heel = PRODUCTS[0];
  const productMsg = buildProductWhatsAppMessage(heel, {
    size: 'EU 38',
    color: 'Rose Blush',
    quantity: 2,
  });
  assert.ok(productMsg.includes('Maame Frempah'));
  assert.ok(productMsg.includes(heel.name));
  assert.ok(productMsg.includes('EU 38'));
  assert.ok(productMsg.includes('Rose Blush'));

  const cart = addCartItem([], heel, 'EU 38', 'Champagne Gold', 2);
  const orderMsg = buildOrderWhatsAppMessage(
    cart,
    {
      fullName: 'Ama Serwaa',
      whatsappNumber: '+233 20 111 2233',
      deliveryLocation: 'Cantonments, Accra',
      notes: 'Gift wrap please',
    },
    'FRM-4210',
  );
  assert.ok(orderMsg.includes('FRM-4210'));
  assert.ok(orderMsg.includes('Ama Serwaa'));
  assert.ok(orderMsg.includes('Cantonments, Accra'));
  assert.ok(orderMsg.includes('Gift wrap please'));
  assert.ok(orderMsg.includes(formatCurrencyGHS(heel.price * 2)));

  const url = buildWhatsAppUrl(orderMsg);
  assert.ok(url.startsWith('https://wa.me/233208459210?text='));
});
