'use strict';
// Fake receipt line for the parcel shop, in integer cents.
function receiptLine(cents) {
  return `Shipping: ${cents} cents`.trim();
}
module.exports = { receiptLine };
