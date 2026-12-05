var test = require('node:test');
var assert = require('node:assert/strict');
var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');

var orders = [
  {
    id: 1001,
    coupon: '',
    items: [
      { name: 'Rice', price: 100, qty: 2, hsn: '1006', gstRate: 5 },
      { name: 'Ghee', price: 200, qty: 1, hsn: '0405', gstRate: 12 }
    ],
    invoice: { subtotal: 400, discount: 0, tax: 34, cgst: 17, sgst: 17, total: 434 },
    checkout: { subtotal: 400, discount: 0, tax: 34, cgst: 17, sgst: 17, total: 434 }
  },
  {
    id: 1002,
    coupon: 'SAVE10',
    items: [
      { name: 'Rice', price: 600, qty: 1, hsn: '1006', gstRate: 5 },
      { name: 'Ghee', price: 400, qty: 1, hsn: '0405', gstRate: 12 }
    ],
    invoice: { subtotal: 1000, discount: 100, tax: 70.2, cgst: 35.1, sgst: 35.1, total: 970.2 },
    checkout: { subtotal: 1000, discount: 100, tax: 70.2, cgst: 35.1, sgst: 35.1, total: 970.2 }
  },
  {
    id: 1004,
    coupon: 'SAVE10',
    items: [
      { name: 'Rice', price: 1000, qty: 1, hsn: '1006', gstRate: 5 },
      { name: 'Ghee', price: 1240, qty: 1, hsn: '0405', gstRate: 12 }
    ],
    invoice: { subtotal: 2240, discount: 150, tax: 185.49, cgst: 92.75, sgst: 92.74, total: 2275.49 },
    checkout: { subtotal: 2240, discount: 150, tax: 185.49, cgst: 92.75, sgst: 92.74, total: 2275.49 }
  },
  {
    id: 1008,
    coupon: '',
    items: [
      { name: 'Tea', price: 300, qty: 2, hsn: '0902', gstRate: 18 },
      { name: 'Coffee', price: 200, qty: 1, hsn: '0901', gstRate: 18 }
    ],
    invoice: { subtotal: 800, discount: 0, tax: 144, cgst: 72, sgst: 72, total: 944 },
    checkout: { subtotal: 800, discount: 0, tax: 144, cgst: 72, sgst: 72, total: 944 }
  }
];

orders.forEach(function (order) {
  test('CURRENT BEHAVIOUR: invoice figures for #' + order.id, function () {
    var actual = invoice.computeInvoiceFigures(order);
    var checkout = pricing.computeTotals(order.items, order.coupon);
    assert.deepEqual({
      subtotal: actual.subtotal,
      discount: actual.discount,
      tax: actual.tax,
      cgst: actual.cgst,
      sgst: actual.sgst,
      total: actual.total
    }, order.invoice);
    assert.deepEqual({
      subtotal: checkout.subtotal,
      discount: checkout.discount,
      tax: checkout.tax,
      cgst: checkout.cgst,
      sgst: checkout.sgst,
      total: checkout.total
    }, order.checkout);
    assert.equal(actual.rows.length, order.items.length);
    actual.rows.forEach(function (row, index) {
      var checkoutLine = checkout.lines[index];
      assert.equal(row.hsn, checkoutLine.hsn || '-');
      assert.equal(row.gstPercent, checkoutLine.gstPercent);
      assert.equal(row.discount, checkoutLine.discount);
      assert.equal(row.taxable, checkoutLine.taxable);
      assert.equal(row.lineTax, checkoutLine.tax);
    });
  });
});

test('invoice figures match checkout GST, coupon discount and line breakdowns', function () {
  orders.forEach(function (order) {
    var actual = invoice.computeInvoiceFigures(order);
    var checkout = pricing.computeTotals(order.items, order.coupon);
    assert.deepEqual({
      subtotal: actual.subtotal,
      discount: actual.discount,
      tax: actual.tax,
      cgst: actual.cgst,
      sgst: actual.sgst,
      total: actual.total
    }, {
      subtotal: checkout.subtotal,
      discount: checkout.discount,
      tax: checkout.tax,
      cgst: checkout.cgst,
      sgst: checkout.sgst,
      total: checkout.total
    }, 'order #' + order.id);
  });
});
