/**
 * MEDRIXES DISTRIBUTION - Phase 7: invoices & credit notes (print / PDF), audit log screen, settings,
 * more reports (Admin), "My Reports" (booker). Customer documents NEVER show purchase cost or profit.
 */
var LOGO_DATA_URI_ = 'data:image/jpeg;base64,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';   // the company logo shown on invoices and credit notes
var SETTING_DEFS_ = [
  { key: 'Company_Name', label: 'Company name (shown on invoices)', type: 'text', max: 80, def: 'MEDRIXES DISTRIBUTION' },
  { key: 'Company_Address', label: 'Company address (shown on invoices)', type: 'text', max: 160, def: '' },
  { key: 'Company_Phone', label: 'Company phone (shown on invoices)', type: 'text', max: 60, def: '' },
  { key: 'Invoice_Footer', label: 'Note at the bottom of invoices', type: 'text', max: 160, def: 'Thank you for your business.' },
  { key: 'Default_Max_Discount_Pct', label: 'Biggest discount a booker may ask for (%), if he has no personal limit', type: 'pct', def: 0.1 },
  { key: 'Min_Margin_Over_Cost_Pct', label: 'Lowest allowed selling price = your cost plus this (%)', type: 'pct', def: 0 },
  { key: 'Max_Bonus_Pct', label: 'Biggest bonus (free units) a booker may give, as % of the quantity bought (0 = no limit)', type: 'pct', def: 0 },
  { key: 'Near_Expiry_Days', label: 'Warn before expiry (days)', type: 'int', min: 1, max: 365, def: 90 },
  { key: 'Session_Hours', label: 'A login stays valid for (hours)', type: 'int', min: 1, max: 24, def: 8 },
  { key: 'Duplicate_Window_Seconds', label: 'Block the same order sent twice within (seconds)', type: 'int', min: 0, max: 600, def: 60 },
  { key: 'Price_Adjustment_Validity_Days', label: 'A special price stays valid for (days)', type: 'int', min: 1, max: 365, def: 30 }
];

// ---------- text helpers ----------
function h_(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function moneyTxt_(n) {
  var x = r2_(num_(n)), neg = x < 0; x = Math.abs(x);
  var p = x.toFixed(2).split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '-' : '') + 'Rs. ' + p[0] + (p[1] === '00' ? '' : '.' + p[1]);
}
var ONES_ = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
var TENS_ = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
function below1000_(x) {
  var s = '';
  if (x >= 100) { s += ONES_[Math.floor(x / 100)] + ' Hundred'; x = x % 100; if (x) s += ' '; }
  if (x >= 20) { s += TENS_[Math.floor(x / 10)] + (x % 10 ? '-' + ONES_[x % 10] : ''); } else if (x > 0) s += ONES_[x];
  return s;
}
function words_(n) {   // Pakistani style: Thousand, Lakh, Crore
  if (n === 0) return 'Zero';
  var parts = [['Crore', 1e7], ['Lakh', 1e5], ['Thousand', 1e3]], out = [];
  parts.forEach(function (p) { var q = Math.floor(n / p[1]); if (q) { out.push(below1000_(q) + ' ' + p[0]); n = n % p[1]; } });
  if (n) out.push(below1000_(n));
  return out.join(' ');
}
function amountWords_(a) {
  a = r2_(Math.abs(num_(a)));
  var r = Math.floor(a), ps = Math.round((a - r) * 100), s = 'Rupees ' + words_(r);
  if (ps) s += ' and ' + words_(ps) + ' Paisa';
  return s + ' Only';
}

// ---------- invoice / credit note ----------
var DOC_CSS_ = '<style>.inv{font-family:Arial,Helvetica,sans-serif;color:#111;max-width:820px;margin:0 auto;background:#fff;padding:22px;border:1px solid #cfd6e4;font-size:13px;position:relative}' +
  '.inv table{width:100%;border-collapse:collapse}.inv .co{font-size:22px;font-weight:bold;color:#1F3864}.inv .sm{color:#555;font-size:12px}.inv .ttl{font-size:20px;font-weight:bold;color:#1F3864;text-align:right}' +
  '.inv .meta td{vertical-align:top;padding:6px 0;font-size:13px}.inv .items th{background:#1F3864;color:#fff;padding:8px 6px;text-align:left;font-size:12px}.inv .items td{padding:7px 6px;border-bottom:1px solid #dde2ec;font-size:12px}' +
  '.inv .r{text-align:right}.inv .tot td{padding:8px 6px;font-size:15px;font-weight:bold;border-top:2px solid #1F3864}.inv .words{margin:10px 0;font-style:italic;color:#333}.inv .foot{margin-top:18px;color:#555;font-size:12px;text-align:center}' +
  '.inv .sign{margin-top:36px}.inv .sign td{width:50%;padding-top:30px;border-top:0;font-size:12px;color:#555}.inv .wm{position:absolute;top:42%;left:10%;font-size:70px;color:rgba(192,57,43,.25);transform:rotate(-20deg);font-weight:bold}</style>';

function docHead_(co, title, number, date) {
  return '<table><tr><td style="width:86px;vertical-align:top"><img src="' + LOGO_DATA_URI_ + '" style="width:76px;height:76px" alt=""></td><td><div class="co">' + h_(co.name) + '</div><div class="sm">Medical &amp; Surgical Products Distribution</div>' + (co.address ? '<div class="sm">' + h_(co.address) + '</div>' : '') + (co.phone ? '<div class="sm">Phone: ' + h_(co.phone) + '</div>' : '') + '</td>' +
    '<td class="r"><div class="ttl">' + h_(title) + '</div><div>No: <b>' + h_(number) + '</b></div><div>Date: ' + h_(date) + '</div></td></tr></table><hr style="border:0;border-top:2px solid #1F3864;margin:10px 0">';
}

function invoiceBuild_(s, p) {
  var sp = readRowsWhere_('Supply', 'Supply_ID', p.supplyId).rows[0];
  if (!sp || !supplyInScope_(s, sp)) throw new UserError('Invoice not found.');
  var co = docCompany_(), cust = readRows_('Customers').rows.filter(function (c) { return sKey_(c.Customer_ID) === sKey_(sp.Customer_ID); })[0] || {};
  var pm = productMap_(), bi = batchInfo_(), total = 0, rows = '', n = 0, cancelled = sp.Dispatch_Status === 'Cancelled';
  readRowsWhere_('Supply_Items', 'Supply_ID', sp.Supply_ID).rows.forEach(function (r) {
    var pr = pm[sKey_(r.SKU)], b = bi[sKey_(r.Batch_ID)], q = num_(r.Qty_Accepted), price = num_(r.Actual_Selling_Price), lt = r2_(q * price);
    if (cancelled) { q = 0; lt = 0; }
    n++; total += lt;
    var free = !cancelled && price === 0 && q > 0;
    rows += '<tr><td>' + n + '</td><td><b>' + h_(pr ? pr.Product_Name : r.SKU) + (free ? ' (BONUS)' : '') + '</b><br><span style="color:#666">' + h_(sKey_(r.SKU)) + (pr && pr.Unit ? ' - ' + h_(pr.Unit) : '') + '</span></td><td>' + h_(b ? b.batchNo : '') + '</td><td>' + h_(b ? b.expiry : '') + '</td>' +
      '<td class="r">' + h_(q) + '</td><td class="r">' + (free ? 'Free' : h_(moneyTxt_(price))) + '</td><td class="r">' + (free ? 'Free' : h_(moneyTxt_(lt))) + '</td></tr>';
  });
  total = r2_(total);
  var bn = bookerNames_()[sKey_(sp.Booker_ID)] || '';
  var html = DOC_CSS_ + '<div class="inv">' + (cancelled ? '<div class="wm">CANCELLED</div>' : '') + docHead_(co, 'INVOICE', sp.Invoice_No, dateKey_(sp.Dispatch_Date)) +
    '<table class="meta"><tr><td style="width:55%"><b>Bill to</b><br>' + h_(cust.Store_Name || sp.Customer_ID) + '<br>' + (cust.Contact_Person ? h_(cust.Contact_Person) + '<br>' : '') + (cust.Phone ? 'Phone: ' + h_(sKey_(cust.Phone)) + '<br>' : '') + h_([cust.Address, cust.Area].filter(Boolean).join(', ')) + '</td>' +
    '<td class="r">Booker: ' + h_(bn) + '<br>Booking: ' + h_(sp.Booking_ID) + '<br>Status: ' + h_(sp.Dispatch_Status) + '</td></tr></table>' +
    '<table class="items"><tr><th>#</th><th>Product</th><th>Batch</th><th>Expiry</th><th class="r">Qty</th><th class="r">Unit price</th><th class="r">Amount</th></tr>' + rows + '</table>' +
    '<table><tr class="tot"><td>Grand total</td><td class="r">' + h_(moneyTxt_(total)) + '</td></tr></table>' + '<div class="words">' + h_(amountWords_(total)) + '</div>' +
    '<table class="sign"><tr><td>Received by (name / signature)</td><td class="r">For ' + h_(co.name) + '</td></tr></table>' + (co.footer ? '<div class="foot">' + h_(co.footer) + '</div>' : '') + '</div>';
  return { html: html, number: sp.Invoice_No, supplyId: sp.Supply_ID, status: sp.Dispatch_Status, total: total, customer: cust.Store_Name || '' };
}
function docCompany_() {
  var st = settingsMap_();
  return { name: st.Company_Name || 'MEDRIXES DISTRIBUTION', address: st.Company_Address || '', phone: st.Company_Phone || '', footer: st.Invoice_Footer === undefined ? 'Thank you for your business.' : st.Invoice_Footer };
}
function invoiceHtml_(s, p) { var b = invoiceBuild_(s, p); return { html: b.html, number: b.number, status: b.status, total: b.total, customer: b.customer }; }

/** PDF made on the server (free). If Google refuses, the screen tells the user to use Print > Save as PDF. */
function invoicePdf_(s, p) {
  var b = invoiceBuild_(s, p);
  var full = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + h_(b.number) + '</title></head><body>' + b.html + '</body></html>';
  try {
    var blob = Utilities.newBlob(full, 'text/html', b.number + '.html').getAs('application/pdf');
    return { filename: b.number + '.pdf', mime: 'application/pdf', base64: Utilities.base64Encode(blob.getBytes()) };
  } catch (e) {
    console.error(e);
    throw new UserError('The PDF could not be created here. Please tap Print and choose "Save as PDF".');
  }
}

function creditNoteHtml_(s, p) {
  var r = readRows_('Returns').rows.filter(function (x) { return sKey_(x.Return_ID) === sKey_(p.returnId); })[0];
  if (!r || !returnInScope_(s, r)) throw new UserError('Credit note not found.');
  if (!r.Credit_Note_No) throw new UserError('A credit note is issued only after the return is accepted and credited.');
  var co = docCompany_(), cust = readRows_('Customers').rows.filter(function (c) { return sKey_(c.Customer_ID) === sKey_(r.Customer_ID); })[0] || {}, pm = productMap_(), total = 0, rows = '', n = 0;
  readRows_('Return_Items').rows.filter(function (x) { return sKey_(x.Return_ID) === sKey_(r.Return_ID) && num_(x.Qty_Accepted) > 0; }).forEach(function (x) {
    var pr = pm[sKey_(x.SKU)], q = num_(x.Qty_Accepted), price = num_(x.Refund_Unit_Price), lt = r2_(q * price); n++; total += lt;
    rows += '<tr><td>' + n + '</td><td><b>' + h_(pr ? pr.Product_Name : x.SKU) + '</b><br><span style="color:#666">' + h_(sKey_(x.SKU)) + '</span></td><td>' + h_(x.Return_Reason) + '</td><td class="r">' + h_(q) + '</td><td class="r">' + h_(moneyTxt_(price)) + '</td><td class="r">' + h_(moneyTxt_(lt)) + '</td></tr>';
  });
  total = r2_(total);
  var html = DOC_CSS_ + '<div class="inv">' + docHead_(co, 'CREDIT NOTE', r.Credit_Note_No, dateKey_(r.Return_Date)) +
    '<table class="meta"><tr><td style="width:55%"><b>Credit to</b><br>' + h_(cust.Store_Name || r.Customer_ID) + '<br>' + (cust.Phone ? 'Phone: ' + h_(sKey_(cust.Phone)) + '<br>' : '') + h_([cust.Address, cust.Area].filter(Boolean).join(', ')) + '</td>' +
    '<td class="r">Return: ' + h_(r.Return_ID) + '<br>Against supply: ' + h_(r.Supply_ID) + '</td></tr></table>' +
    '<table class="items"><tr><th>#</th><th>Product</th><th>Reason</th><th class="r">Qty accepted</th><th class="r">Unit price</th><th class="r">Credit</th></tr>' + rows + '</table>' +
    '<table><tr class="tot"><td>Total credit</td><td class="r">' + h_(moneyTxt_(total)) + '</td></tr></table><div class="words">' + h_(amountWords_(total)) + '</div>' + (co.footer ? '<div class="foot">' + h_(co.footer) + '</div>' : '') + '</div>';
  return { html: html, number: r.Credit_Note_No, total: total };
}

// ---------- audit log (read-only; there is no function anywhere that edits it) ----------
function adminAuditLog_(s, p) {
  var un = userNames_(), q = String(p.q || '').trim().toLowerCase(), actions = {};
  var from = /^\d{4}-\d{2}-\d{2}$/.test(String(p.from || '')) ? p.from : '', to = /^\d{4}-\d{2}-\d{2}$/.test(String(p.to || '')) ? p.to : '';
  var all = readRows_('Audit_Log').rows;
  all.forEach(function (r) { actions[r.Action] = 1; });
  var rows = all.filter(function (r) {
    var d = dateKey_(r.Timestamp);
    if (from && d < from) return false; if (to && d > to) return false;
    if (p.action && r.Action !== p.action) return false;
    if (q && (r.Record_ID + ' ' + (un[sKey_(r.User_ID)] || '') + ' ' + r.User_ID + ' ' + r.Old_Value + ' ' + r.New_Value).toLowerCase().indexOf(q) < 0) return false;
    return true;
  });
  rows.sort(function (a, b) { return a.Log_ID < b.Log_ID ? 1 : -1; });
  var size = 40, pages = Math.max(1, Math.ceil(rows.length / size)), page = Math.min(Math.max(Number(p.page) || 0, 0), pages - 1);
  return { total: rows.length, pages: pages, page: page, actions: Object.keys(actions).sort(),
    items: rows.slice(page * size, page * size + size).map(function (r) {
      return { id: r.Log_ID, time: fmtDate_(r.Timestamp), user: un[sKey_(r.User_ID)] || r.User_ID, action: r.Action, record: r.Record_ID, oldValue: r.Old_Value, newValue: r.New_Value };
    }) };
}

// ---------- settings (Admin) ----------
function adminSettings_() {
  var m = settingsMap_();
  return { settings: SETTING_DEFS_.map(function (d) {
    var raw = m[d.key], v = (raw === undefined || (raw === '' && d.type !== 'text')) ? d.def : raw;
    return { key: d.key, label: d.label, type: d.type, min: d.min, max: d.max, value: d.type === 'pct' ? r2_(num_(v) * 100) : (d.type === 'int' ? num_(v) : String(v)) };
  }) };
}
function adminSaveSettings_(s, p) {
  var vals = p.values || {}, plan = [];
  SETTING_DEFS_.forEach(function (d) {
    if (!vals.hasOwnProperty(d.key)) return;
    var raw = vals[d.key], v;
    if (d.type === 'text') { v = cleanText_(raw, d.max, d.label, d.key === 'Company_Name'); }
    else {
      var n = Number(raw);
      if (raw === '' || raw == null || !isFinite(n)) throw new UserError(d.label + ' must be a number.');
      if (d.type === 'pct') { if (n < 0 || n > 100) throw new UserError(d.label + ' must be between 0 and 100.'); v = r2_(n) / 100; }
      else { if (Math.floor(n) !== n || n < d.min || n > d.max) throw new UserError(d.label + ' must be a whole number from ' + d.min + ' to ' + d.max + '.'); v = n; }
    }
    plan.push({ def: d, value: v });
  });
  if (!plan.length) throw new UserError('Nothing to save.');
  return withLock_(function () {
    var t = readRows_('Settings'), changed = 0;
    plan.forEach(function (x) {
      var row = t.rows.filter(function (r) { return r.Key === x.def.key; })[0], old = row ? row.Value : '';
      if (String(old) === String(x.value)) return;
      var text = x.def.type === 'text' ? ['Key', 'Value', 'Description'] : ['Key', 'Description'];
      if (row) writeRow_(t.t, row._row, { Value: x.value }, x.def.type === 'text' ? ['Value'] : null);
      else appendRow_('Settings', { Key: x.def.key, Value: x.value, Description: x.def.label }, text);
      audit_(s.userId, 'SETTING_CHANGED', x.def.key, String(old), String(x.value));
      changed++;
    });
    return { changed: changed };
  });
}

// ---------- reports ----------
function bookerReport_(s, p) {
  var b = sKey_(s.bookerId);
  if (!b) throw new UserError('This login is not linked to a booker.');
  var per = periodFor6_(p.range || 'month', p.from, p.to), from = per.from, to = per.to, cn = customerNames_();
  var mine = readRowsBetween_('Bookings', ['Booking_ID', 'Booker_ID', 'Customer_ID', 'Status', 'Order_Total'], 'Booking_Date', from, to).rows.filter(function (r) { return sKey_(r.Booker_ID) === b && r.Status !== 'Draft'; });
  var counted = mine.filter(countedBooking_), byDay = {}, byCust = {}, byStatus = {}, total = 0;
  counted.forEach(function (r) {
    var d = dateKey_(r.Booking_Date), a = num_(r.Order_Total), c = sKey_(r.Customer_ID);
    total += a; (byDay[d] = byDay[d] || { orders: 0, amount: 0 }); byDay[d].orders++; byDay[d].amount += a;
    (byCust[c] = byCust[c] || { orders: 0, amount: 0 }); byCust[c].orders++; byCust[c].amount += a;
  });
  mine.forEach(function (r) { var x = byStatus[r.Status] = byStatus[r.Status] || { count: 0, amount: 0 }; x.count++; x.amount += num_(r.Order_Total); });
  var dayRows = Object.keys(byDay).sort().map(function (k) { return { date: k, orders: byDay[k].orders, amount: r2_(byDay[k].amount) }; });
  var custRows = Object.keys(byCust).map(function (k) { return { customer: cn[k] || k, orders: byCust[k].orders, amount: r2_(byCust[k].amount) }; }).sort(function (x, y) { return y.amount - x.amount; });
  var stRows = Object.keys(byStatus).map(function (k) { return { status: k, count: byStatus[k].count, amount: r2_(byStatus[k].amount) }; });
  var sup = {}, supTotal = 0, supN = 0;
  readRowsBetween_('Supply', ['Supply_ID', 'Booker_ID', 'Dispatch_Status', 'Supply_Total'], 'Dispatch_Date', from, to).rows.forEach(function (r) {
    if (sKey_(r.Booker_ID) !== b) return;
    var x = sup[r.Dispatch_Status] = sup[r.Dispatch_Status] || { count: 0, amount: 0 }; x.count++; x.amount += num_(r.Supply_Total);
    if (r.Dispatch_Status !== 'Cancelled') { supTotal += num_(r.Supply_Total); supN++; }
  });
  var supRows = Object.keys(sup).map(function (k) { return { status: k, count: sup[k].count, amount: r2_(sup[k].amount) }; });
  var allMine = readRows_('Bookings', ['Booking_ID', 'Booking_Date', 'Booker_ID', 'Customer_ID', 'Status']).rows.filter(function (r) { return sKey_(r.Booker_ID) === b && countedBooking_(r); }), last = {};
  allMine.forEach(function (r) { var c = sKey_(r.Customer_ID), d = dateKey_(r.Booking_Date); if (!last[c] || d > last[c]) last[c] = d; });
  var idle = readRows_('Customers').rows.filter(function (c) { return sKey_(c.Assigned_Booker_ID) === b && isYes_(c.Active) && !byCust[sKey_(c.Customer_ID)]; })
    .map(function (c) { return { customer: c.Store_Name, phone: sKey_(c.Phone), lastOrder: last[sKey_(c.Customer_ID)] || '' }; });
  return { type: 'mine', title: 'My booking report', period: per, asOf: fmtDate_(new Date()),
    summary: [{ label: 'Orders', value: counted.length, fmt: 'qty' }, { label: 'Booking amount', value: r2_(total), fmt: 'money' }, { label: 'Supplied (not cancelled)', value: r2_(supTotal), fmt: 'money' }, { label: 'Customers with no order', value: idle.length, fmt: 'qty' }],
    sections: [
      { title: 'By day', columns: [col_('date', 'Date', 'date'), col_('orders', 'Orders', 'qty'), col_('amount', 'Amount', 'money')], rows: dayRows, totals: sumRows_(dayRows, ['orders', 'amount']) },
      { title: 'My customers (orders in this period)', columns: [col_('customer', 'Customer'), col_('orders', 'Orders', 'qty'), col_('amount', 'Amount', 'money')], rows: custRows, totals: sumRows_(custRows, ['orders', 'amount']) },
      { title: 'My bookings by status', columns: [col_('status', 'Status'), col_('count', 'Bookings', 'qty'), col_('amount', 'Amount', 'money')], rows: stRows, totals: null },
      { title: 'My supply status', columns: [col_('status', 'Status'), col_('count', 'Supplies', 'qty'), col_('amount', 'Amount', 'money')], rows: supRows, totals: null },
      { title: 'Customers with no order in this period', columns: [col_('customer', 'Customer'), col_('phone', 'Phone'), col_('lastOrder', 'Last order', 'date')], rows: idle, totals: null }] };
}

function adminReportMore_(s, p) {
  var type = String(p.type || ''), per = periodFor6_(p.range || 'month', p.from, p.to), from = per.from, to = per.to, today = todayKey_();
  var res = { type: type, period: per, summary: [], sections: [], asOf: fmtDate_(new Date()) }, cn = customerNames_(), bn = bookerNames_(), pm = productMap_();

  if (type === 'bookings') {
    res.title = 'Booking report';
    var rows = readRowsBetween_('Bookings', ['Booking_ID', 'Booker_ID', 'Customer_ID', 'Status', 'Order_Total'], 'Booking_Date', from, to).rows.filter(function (r) { return r.Status !== 'Draft'; });
    var ok = rows.filter(countedBooking_), cancelled = rows.length - ok.length, span = daysBetween_(from, to), byP = {}, byB = {}, byC = {}, tot = 0;
    ok.forEach(function (r) {
      var d = dateKey_(r.Booking_Date), k = span > 92 ? d.slice(0, 7) : d, a = num_(r.Order_Total);
      tot += a; (byP[k] = byP[k] || { orders: 0, amount: 0 }); byP[k].orders++; byP[k].amount += a;
      var b = sKey_(r.Booker_ID); (byB[b] = byB[b] || { orders: 0, amount: 0 }); byB[b].orders++; byB[b].amount += a;
      var c = sKey_(r.Customer_ID); (byC[c] = byC[c] || { orders: 0, amount: 0 }); byC[c].orders++; byC[c].amount += a;
    });
    var pr = Object.keys(byP).sort().map(function (k) { return { period: k, orders: byP[k].orders, amount: r2_(byP[k].amount) }; });
    var br = Object.keys(byB).map(function (k) { return { booker: bn[k] || k, orders: byB[k].orders, amount: r2_(byB[k].amount) }; }).sort(function (x, y) { return y.amount - x.amount; });
    var cr = Object.keys(byC).map(function (k) { return { customer: cn[k] || k, orders: byC[k].orders, amount: r2_(byC[k].amount) }; }).sort(function (x, y) { return y.amount - x.amount; }).slice(0, 25);
    res.summary = [{ label: 'Orders', value: ok.length, fmt: 'qty' }, { label: 'Booking value (not sales)', value: r2_(tot), fmt: 'money' }, { label: 'Average order', value: ok.length ? r2_(tot / ok.length) : 0, fmt: 'money' }, { label: 'Cancelled', value: cancelled, fmt: 'qty' }];
    res.sections = [
      { title: span > 92 ? 'By month' : 'By day', columns: [col_('period', span > 92 ? 'Month' : 'Date', 'date'), col_('orders', 'Orders', 'qty'), col_('amount', 'Booking value', 'money')], rows: pr, totals: sumRows_(pr, ['orders', 'amount']) },
      { title: 'By booker', columns: [col_('booker', 'Booker'), col_('orders', 'Orders', 'qty'), col_('amount', 'Booking value', 'money')], rows: br, totals: sumRows_(br, ['orders', 'amount']) },
      { title: 'Top 25 customers', columns: [col_('customer', 'Customer'), col_('orders', 'Orders', 'qty'), col_('amount', 'Booking value', 'money')], rows: cr, totals: null }];
    return res;
  }

  if (type === 'supply') {
    res.title = 'Supply report';
    var sr = readRowsBetween_('Supply', ['Supply_ID', 'Booker_ID', 'Customer_ID', 'Invoice_No', 'Dispatch_Status', 'Supply_Total'], 'Dispatch_Date', from, to).rows, byS = {}, byBk = {}, det = [], amt = 0;
    sr.forEach(function (r) {
      var a = num_(r.Supply_Total), x = byS[r.Dispatch_Status] = byS[r.Dispatch_Status] || { count: 0, amount: 0 }; x.count++; x.amount += a;
      if (r.Dispatch_Status !== 'Cancelled') { amt += a; var b = sKey_(r.Booker_ID); (byBk[b] = byBk[b] || { count: 0, amount: 0 }); byBk[b].count++; byBk[b].amount += a; }
      det.push({ date: dateKey_(r.Dispatch_Date), invoice: r.Invoice_No, customer: cn[sKey_(r.Customer_ID)] || r.Customer_ID, booker: bn[sKey_(r.Booker_ID)] || '', status: r.Dispatch_Status, amount: a });
    });
    det.sort(function (x, y) { return x.date < y.date ? 1 : (x.date > y.date ? -1 : 0); });
    var s1 = Object.keys(byS).map(function (k) { return { status: k, count: byS[k].count, amount: r2_(byS[k].amount) }; });
    var s2 = Object.keys(byBk).map(function (k) { return { booker: bn[k] || k, count: byBk[k].count, amount: r2_(byBk[k].amount) }; }).sort(function (x, y) { return y.amount - x.amount; });
    res.summary = [{ label: 'Supplies', value: sr.length, fmt: 'qty' }, { label: 'Supplied value (not cancelled)', value: r2_(amt), fmt: 'money' }, { label: 'Cancelled', value: (byS.Cancelled || { count: 0 }).count, fmt: 'qty' }];
    res.sections = [{ title: 'By status', columns: [col_('status', 'Status'), col_('count', 'Supplies', 'qty'), col_('amount', 'Amount', 'money')], rows: s1, totals: null },
      { title: 'By booker', columns: [col_('booker', 'Booker'), col_('count', 'Supplies', 'qty'), col_('amount', 'Amount', 'money')], rows: s2, totals: sumRows_(s2, ['count', 'amount']) },
      { title: 'All supplies', columns: [col_('date', 'Date', 'date'), col_('invoice', 'Invoice'), col_('customer', 'Customer'), col_('booker', 'Booker'), col_('status', 'Status'), col_('amount', 'Amount', 'money')], rows: det, totals: null }];
    return res;
  }

  if (type === 'returns') {
    res.title = 'Returns report';
    var rr = readRows_('Returns').rows.filter(function (r) { return inRange_(dateKey_(r.Return_Date), from, to); }), ids = {}, byRS = {}, drows = [], credit = 0;
    rr.forEach(function (r) {
      ids[sKey_(r.Return_ID)] = 1; var a = num_(r.Return_Total), x = byRS[r.Return_Status] = byRS[r.Return_Status] || { count: 0, amount: 0 }; x.count++; x.amount += a; credit += a;
      drows.push({ date: dateKey_(r.Return_Date), id: r.Return_ID, customer: cn[sKey_(r.Customer_ID)] || r.Customer_ID, booker: bn[sKey_(r.Booker_ID)] || '', status: r.Return_Status, credit: a, note: r.Credit_Note_No });
    });
    var byReason = {};
    readRows_('Return_Items').rows.forEach(function (x) {
      if (!ids[sKey_(x.Return_ID)]) return;
      var k = x.Return_Reason || '-', y = byReason[k] = byReason[k] || { returned: 0, accepted: 0, value: 0 }; y.returned += num_(x.Qty_Returned); y.accepted += num_(x.Qty_Accepted); y.value += num_(x.Return_Value);
    });
    drows.sort(function (x, y) { return x.date < y.date ? 1 : (x.date > y.date ? -1 : 0); });
    var a1 = Object.keys(byRS).map(function (k) { return { status: k, count: byRS[k].count, amount: r2_(byRS[k].amount) }; });
    var a2 = Object.keys(byReason).map(function (k) { return { reason: k, returned: byReason[k].returned, accepted: byReason[k].accepted, value: r2_(byReason[k].value) }; }).sort(function (x, y) { return y.value - x.value; });
    res.summary = [{ label: 'Returns', value: rr.length, fmt: 'qty' }, { label: 'Accepted credit', value: r2_(credit), fmt: 'money' }, { label: 'Waiting for inspection', value: (byRS['Pending Inspection'] || { count: 0 }).count, fmt: 'qty' }];
    res.sections = [{ title: 'By status', columns: [col_('status', 'Status'), col_('count', 'Returns', 'qty'), col_('amount', 'Credit', 'money')], rows: a1, totals: null },
      { title: 'By reason', columns: [col_('reason', 'Reason'), col_('returned', 'Returned', 'qty'), col_('accepted', 'Accepted', 'qty'), col_('value', 'Credit', 'money')], rows: a2, totals: sumRows_(a2, ['returned', 'accepted', 'value']) },
      { title: 'All returns', columns: [col_('date', 'Date', 'date'), col_('id', 'Return'), col_('customer', 'Customer'), col_('booker', 'Booker'), col_('status', 'Status'), col_('credit', 'Credit', 'money'), col_('note', 'Credit note')], rows: drows, totals: null }];
    return res;
  }

  if (type === 'adjustments') {
    res.title = 'Price adjustment report';
    var ar = readRows_('Price_Adjustments').rows.filter(function (r) { return inRange_(dateKey_(r.Request_Date), from, to); }), byAS = {}, arows = [], dsum = 0, dn = 0;
    ar.forEach(function (r) {
      var es = effStatus_(r, today), nor = num_(r.Normal_Price), rq = num_(r.Requested_Price), dp = nor > 0 ? r2_((nor - rq) / nor * 100) : 0;
      var x = byAS[es] = byAS[es] || { count: 0, disc: 0 }; x.count++; x.disc += dp; dsum += dp; dn++;
      arows.push({ date: dateKey_(r.Request_Date), booker: bn[sKey_(r.Booker_ID)] || r.Booker_ID, customer: cn[sKey_(r.Customer_ID)] || r.Customer_ID, product: pm[sKey_(r.SKU)] ? pm[sKey_(r.SKU)].Product_Name : r.SKU, normal: nor, requested: rq, discount: dp, status: es });
    });
    arows.sort(function (x, y) { return x.date < y.date ? 1 : (x.date > y.date ? -1 : 0); });
    var b1 = Object.keys(byAS).map(function (k) { return { status: k, count: byAS[k].count, avg: r2_(byAS[k].disc / byAS[k].count) }; });
    res.summary = [{ label: 'Requests', value: ar.length, fmt: 'qty' }, { label: 'Approved (incl. expired)', value: (byAS.Approved || { count: 0 }).count + (byAS.Expired || { count: 0 }).count, fmt: 'qty' }, { label: 'Pending', value: (byAS.Pending || { count: 0 }).count, fmt: 'qty' }, { label: 'Average discount asked', value: dn ? r2_(dsum / dn) : null, fmt: 'pct' }];
    res.sections = [{ title: 'By status', columns: [col_('status', 'Status'), col_('count', 'Requests', 'qty'), col_('avg', 'Average discount', 'pct')], rows: b1, totals: null },
      { title: 'All requests', columns: [col_('date', 'Date', 'date'), col_('booker', 'Booker'), col_('customer', 'Customer'), col_('product', 'Product'), col_('normal', 'Normal', 'money'), col_('requested', 'Requested', 'money'), col_('discount', 'Discount', 'pct'), col_('status', 'Status')], rows: arows, totals: null }];
    return res;
  }

  if (type === 'stock' || type === 'expiry') {
    var st = batchStock_(), near = Number(getSetting_('Near_Expiry_Days', 90)) || 90, limit = addDays_(today, near);
    res.period = { from: today, to: today };
    if (type === 'stock') {
      res.title = 'Stock report (value at your cost)';
      var per2 = {};
      st.list.forEach(function (b) {
        var x = per2[b.sku] = per2[b.sku] || { units: 0, value: 0, expUnits: 0, expValue: 0 };
        if (isExpired_(b, today)) { x.expUnits += Math.max(b.available, 0); x.expValue += Math.max(b.available, 0) * b.cost; } else { x.units += b.available; x.value += b.available * b.cost; }
      });
      var prow = Object.keys(pm).filter(function (k) { return isYes_(pm[k].Active) || per2[k]; }).map(function (k) {
        var x = per2[k] || { units: 0, value: 0, expUnits: 0, expValue: 0 }, ro = num_(pm[k].Reorder_Level);
        return { name: pm[k].Product_Name, sku: k, units: x.units, reorder: pm[k].Reorder_Level === '' ? null : ro, status: x.units <= 0 ? 'OUT' : (ro > 0 && x.units <= ro ? 'LOW' : 'OK'), value: r2_(x.value), expUnits: x.expUnits, expValue: r2_(x.expValue) };
      }).sort(function (x, y) { return y.value - x.value; });
      var t2 = sumRows_(prow, ['units', 'value', 'expUnits', 'expValue']);
      res.summary = [{ label: 'Sellable units', value: t2.units, fmt: 'qty' }, { label: 'Stock value (cost)', value: t2.value, fmt: 'money' }, { label: 'Expired stock value', value: t2.expValue, fmt: 'money', tone: t2.expValue > 0 ? 'bad' : '' },
        { label: 'Out of stock', value: prow.filter(function (r) { return r.status === 'OUT' && isYes_(pm[r.sku].Active); }).length, fmt: 'qty' }, { label: 'Low stock', value: prow.filter(function (r) { return r.status === 'LOW'; }).length, fmt: 'qty' }];
      res.sections = [{ title: 'Stock by product (highest value first)', columns: [col_('name', 'Product'), col_('sku', 'Code'), col_('units', 'Sellable', 'qty'), col_('reorder', 'Reorder', 'qty'), col_('status', 'Status'), col_('value', 'Value (cost)', 'money'), col_('expUnits', 'Expired', 'qty'), col_('expValue', 'Expired value', 'money')], rows: prow, totals: t2 }];
      return res;
    }
    res.title = 'Expiry report (stock that is expired or expires within ' + near + ' days)';
    var er = st.list.filter(function (b) { return b.available > 0 && b.expiry && b.expiry <= limit; }).map(function (b) {
      return { product: pm[b.sku] ? pm[b.sku].Product_Name : b.sku, batchNo: b.batchNo, expiry: b.expiry, daysLeft: daysBetween_(today, b.expiry), qty: b.available, value: r2_(b.available * b.cost), state: b.expiry < today ? 'EXPIRED' : 'NEAR EXPIRY' };
    }).sort(function (x, y) { return x.expiry < y.expiry ? -1 : (x.expiry > y.expiry ? 1 : 0); });
    var expd = er.filter(function (r) { return r.state === 'EXPIRED'; }), nr = er.filter(function (r) { return r.state !== 'EXPIRED'; });
    res.summary = [{ label: 'Expired batches', value: expd.length, fmt: 'qty', tone: expd.length ? 'bad' : '' }, { label: 'Expired value (cost)', value: r2_(expd.reduce(function (a, r) { return a + r.value; }, 0)), fmt: 'money' }, { label: 'Near expiry batches', value: nr.length, fmt: 'qty' }, { label: 'Near expiry value (cost)', value: r2_(nr.reduce(function (a, r) { return a + r.value; }, 0)), fmt: 'money' }];
    res.sections = [{ title: 'Batches (earliest expiry first)', columns: [col_('product', 'Product'), col_('batchNo', 'Batch'), col_('expiry', 'Expiry', 'date'), col_('daysLeft', 'Days left', 'qty'), col_('qty', 'Qty', 'qty'), col_('value', 'Value (cost)', 'money'), col_('state', 'State')], rows: er, totals: sumRows_(er, ['qty', 'value']) }];
    return res;
  }
  if (type === 'carryforward') {   // closing balances and stock, laid out so they paste straight into a fresh workbook
    res.title = 'Year-end carry-forward (closing balances and stock)'; res.period = { from: today, to: today };
    var bal = customerBalances_(), crows = [], totalOwed = 0;
    readRows_('Customers').rows.forEach(function (c) {
      var id = sKey_(c.Customer_ID), b = bal[id] || { outstanding: 0 }; totalOwed += b.outstanding;
      crows.push({ id: id, store: c.Store_Name, contact: c.Contact_Person, phone: sKey_(c.Phone), address: c.Address, area: c.Area, booker: sKey_(c.Assigned_Booker_ID),
                   limit: num_(c.Credit_Limit), active: c.Active, notes: c.Notes, addedBy: c.Added_By, opening: b.outstanding });
    });
    var st = batchStock_(true), brows = [], crow2 = [], units = 0, value = 0;
    st.list.forEach(function (b) {
      if (b.available <= 0) return;
      units += b.available; value += b.available * b.cost;
      brows.push({ id: b.batchId, sku: b.sku, batchNo: b.batchNo, expiry: b.expiry, opening: b.available, received: 0 });
      crow2.push({ cost: b.cost, warehouse: b.warehouse });
    });
    res.summary = [{ label: 'Customers', value: crows.length, fmt: 'qty' }, { label: 'Total owed by customers', value: r2_(totalOwed), fmt: 'money' }, { label: 'Batches with stock', value: brows.length, fmt: 'qty' }, { label: 'Stock units', value: units, fmt: 'qty' }, { label: 'Stock value (cost)', value: r2_(value), fmt: 'money' }];
    res.sections = [
      { title: '1) CUSTOMERS - paste into the new workbook: Customers sheet, cell A2 (the last column is Opening_Balance)', columns: [col_('id', 'Customer_ID'), col_('store', 'Store_Name'), col_('contact', 'Contact_Person'), col_('phone', 'Phone'), col_('address', 'Address'), col_('area', 'Area'), col_('booker', 'Assigned_Booker_ID'), col_('limit', 'Credit_Limit', 'qty'), col_('active', 'Active'), col_('notes', 'Notes'), col_('addedBy', 'Added_By'), col_('opening', 'Opening_Balance', 'money')], rows: crows, totals: null },
      { title: '2) STOCK, first part - paste into Stock_Batches, cell A2 (columns Batch_ID to Received_Qty)', columns: [col_('id', 'Batch_ID'), col_('sku', 'SKU'), col_('batchNo', 'Batch_No'), col_('expiry', 'Expiry_Date', 'date'), col_('opening', 'Opening_Qty', 'qty'), col_('received', 'Received_Qty', 'qty')], rows: brows, totals: null },
      { title: '3) STOCK, second part - paste into Stock_Batches, cell J2 (Purchase_Cost and Warehouse)', columns: [col_('cost', 'Purchase_Cost', 'money'), col_('warehouse', 'Warehouse')], rows: crow2, totals: null }];
    return res;
  }
  throw new UserError('Unknown report.');
}
