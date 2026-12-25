/* Pure logic, shared by the page and the tests. */
(function (root) {
'use strict';

var RATES = [0, 0.25, 3, 5, 18, 40];
var OLD_RATES = [12, 28]; // largely removed on 22 September 2025, kept for older invoices
var UT = ['04', '26', '31', '35', '38']; // union territories where the second half of the tax is UTGST
var CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function validGstin(value) {
  var g = String(value || '').toUpperCase().trim();
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g)) return false;
  var sum = 0;
  for (var i = 0; i < 14; i++) { var p = CHARS.indexOf(g[i]) * (i % 2 ? 2 : 1); sum += Math.floor(p / 36) + (p % 36); }
  return CHARS[(36 - (sum % 36)) % 36] === g[14];
}
function num(v) { var n = parseFloat(v); return isFinite(n) && n > 0 ? n : 0; }
function paise(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
function line(it) {
  var amount = paise(num(it.q) * num(it.r) * (1 - Math.min(num(it.disc), 100) / 100));
  return { amount: amount, tax: paise(amount * num(it.g) / 100) };
}
function totals(items) {
  var sub = 0, tax = 0;
  items.forEach(function (it) { var l = line(it); sub += l.amount; tax += l.tax; });
  sub = paise(sub); tax = paise(tax);
  var total = Math.round(sub + tax);
  var half = paise(tax / 2);
  return { sub: sub, tax: tax, first: half, second: paise(tax - half), total: total, roundOff: paise(total - sub - tax) };
}
function words(n) {
  n = Math.round(n);
  if (n === 0) return 'Zero';
  var a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  var b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  var two = function (x) { return x < 20 ? a[x] : b[Math.floor(x / 10)] + (x % 10 ? ' ' + a[x % 10] : ''); };
  var three = function (x) { return [x >= 100 ? a[Math.floor(x / 100)] + ' Hundred' : '', x % 100 ? two(x % 100) : ''].filter(Boolean).join(' '); };
  var out = [], crore = Math.floor(n / 10000000);
  if (crore) out.push(words(crore) + ' Crore');
  n %= 10000000;
  if (Math.floor(n / 100000)) out.push(two(Math.floor(n / 100000)) + ' Lakh');
  n %= 100000;
  if (Math.floor(n / 1000)) out.push(two(Math.floor(n / 1000)) + ' Thousand');
  if (n % 1000) out.push(three(n % 1000));
  return out.join(' ');
}
/** Spreadsheet programs run cells that start with = + - @, so those are quoted. */
function cell(v) { var s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }
function csv(items) {
  var rows = [['Item', 'HSN/SAC', 'Qty', 'Rate', 'Discount %', 'GST %', 'Taxable value', 'GST amount']];
  items.forEach(function (it) { var l = line(it); rows.push([it.d, it.h, it.q, it.r, it.disc || 0, it.g, l.amount, l.tax]); });
  return rows.map(function (r) { return r.map(cell).join(','); }).join('\r\n');
}
var Core = { RATES: RATES, OLD_RATES: OLD_RATES, UT: UT, validGstin: validGstin, line: line, totals: totals, words: words, csv: csv };

if (typeof module === 'object') module.exports = Core; else root.Core = Core;
})(this);
