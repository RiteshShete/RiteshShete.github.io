// Sellbook: the real app, photographed screen by screen with a made-up soap shop in it. One order goes from a phone call to paid.
// Tabs show the day as it stands: home0 is before the order, home1 once it is taken, home2 ready, home3 delivered, home4 paid.
(() => {
  const T = {
    home: [0, 188, 78, 56, 'home', 'Today'],
    orders: [78, 188, 78, 56, 'orders', 'Orders'],
    new: [167, 176, 56, 56, 'new', 'New order'],
    money: [234, 188, 78, 56, 'money', 'Money'],
    shop: [312, 188, 78, 56, 'shop', 'Shop'],
  };
  const bar = (on) =>
    Object.keys(T)
      .filter((k) => k !== on)
      .map((k) => T[k]);
  const BAR = {
    home: bar('home'),
    order: bar('orders'),
    money: bar('money'),
    online: bar('shop'),
    new: [[214, 128, 160, 44, 'order1', 'Add the order'], ...bar()],
  };
  const PICS = {
    home0: { c: '#5383b1', pg: 'home', h: 0, s: [], b: BAR.home },
    home1: {
      c: '#5383b1',
      pg: 'home',
      h: 0,
      s: [
        [216, 765, 141, 44, 'ready', 'Mark order 15 ready'],
        [33, 699, 94, 31, 'order', 'Open order 15'],
      ],
      b: BAR.home,
    },
    home2: { c: '#5383b1', pg: 'home', h: 0, s: [[72, 469, 235, 27, 'order', 'Open order 15']], b: BAR.home },
    home3: { c: '#5383b1', pg: 'home', h: 0, s: [], b: BAR.home },
    home4: { c: '#5383b1', pg: 'home', h: 0, s: [], b: BAR.home },
    money0: { pg: 'money', h: 57, s: [[195, 73, 179, 48, 'reports', 'Reports']], b: BAR.money },
    money3: { pg: 'money', h: 57, s: [[73, 591, 233, 31, 'order', 'Open order 15']], b: BAR.money },
    new0: {
      pg: 'new',
      h: 57,
      s: [
        [16, 341, 358, 44, 'new1', 'Type the customer’s name'],
        [4, 6, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.new,
    },
    new1: {
      pg: 'new',
      h: 57,
      s: [
        [29, 398, 63, 24, 'new2', 'Choose Mrs. Rao'],
        [4, 6, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.new,
    },
    new2: {
      pg: 'new',
      h: 57,
      s: [
        [96, 565, 98, 44, 'new3', 'Due tomorrow'],
        [4, 6, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.new,
    },
    new3: {
      pg: 'new',
      h: 57,
      s: [
        [17, 1078, 171, 96, 'new4', 'Add a gift box'],
        [4, 6, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.new,
    },
    new4: {
      pg: 'new',
      h: 57,
      s: [
        [136, 1179, 44, 44, 'new5', 'One more gift box'],
        [4, 6, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.new,
    },
    new5: { pg: 'new', h: 57, s: [[4, 6, 44, 44, 'home', 'Back to Today']], b: BAR.new },
    online0: {
      pg: 'online',
      h: 57,
      s: [
        [199, 464, 158, 44, 'store', 'See the shop as a customer'],
        [16, 73, 119, 48, 'shop', 'Products'],
      ],
      b: BAR.online,
    },
    order1: {
      pg: 'order',
      h: 66,
      s: [
        [32, 598, 326, 44, 'bill', 'Make the bill'],
        [16, 382, 175, 44, 'order2', 'Mark ready'],
        [4, 10, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.order,
    },
    order1b: {
      pg: 'order',
      h: 66,
      s: [
        [16, 382, 175, 44, 'order2', 'Mark ready'],
        [4, 10, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.order,
    },
    order2: {
      pg: 'order',
      h: 66,
      s: [
        [16, 382, 175, 44, 'deliver', 'Mark delivered'],
        [4, 10, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.order,
    },
    order2b: {
      pg: 'order',
      h: 66,
      s: [
        [16, 382, 175, 44, 'deliver', 'Mark delivered'],
        [4, 10, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.order,
    },
    order3: {
      pg: 'order',
      h: 66,
      s: [
        [16, 382, 358, 44, 'pay', 'Mark paid'],
        [4, 10, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.order,
    },
    order3b: {
      pg: 'order',
      h: 66,
      s: [
        [16, 382, 358, 44, 'pay', 'Mark paid'],
        [4, 10, 44, 44, 'home', 'Back to Today'],
      ],
      b: BAR.order,
    },
    order4: { pg: 'order', h: 66, s: [[4, 10, 44, 44, 'home', 'Back to Today']], b: BAR.order },
    order4b: { pg: 'order', h: 66, s: [[4, 10, 44, 44, 'home', 'Back to Today']], b: BAR.order },
    orders0: { pg: 'orders', h: 57, s: [], b: BAR.order },
    orders1: { pg: 'orders', h: 57, s: [], b: BAR.order },
    orders2: { pg: 'orders', h: 57, s: [[73, 437, 233, 27, 'order', 'Open order 15']], b: BAR.order },
    orders3: { pg: 'orders', h: 57, s: [[73, 214, 201, 27, 'order', 'Open order 15']], b: BAR.order },
    orders4: { pg: 'orders', h: 57, s: [[73, 214, 201, 27, 'order', 'Open order 15']], b: BAR.order },
    reports0: { pg: 'reports', h: 57, s: [[16, 73, 179, 48, 'money', 'Pending payments']], b: BAR.money },
    reports4: { pg: 'reports', h: 57, s: [[16, 73, 179, 48, 'money', 'Pending payments']], b: BAR.money },
    shop0: { pg: 'shop', h: 57, s: [[135, 73, 119, 48, 'online', 'Online shop']], b: BAR.online },
    store0: { pg: 'store', h: 57, s: [], x: ['Back to Sellbook', 'online'] },
  };
  // the line beside the phone, and the button it is asking for
  const STORY = {
    home0: ['Mrs. Rao calls. She wants two gift boxes of soap by tomorrow. Tap the plus to take her order.', 'new'],
    new0: ['Sellbook can listen to an order in Marathi, Hindi or English. This time, type: tap the name box.', 'new1'],
    new1: ['She has ordered before, so Sellbook already knows her.', 'new2'],
    new2: ['Her phone number filled itself in. When does she need it? Tomorrow.', 'new3'],
    new3: ['Now add a gift box.', 'new4'],
    new4: ['She asked for two.', 'new5'],
    new5: ['₹480. Add the order.', 'order1'],
    order1: ['It’s in the book. Make a bill for her.', 'bill'],
    order1b: ['The bill has its own number and a payment code. Once the box is packed, mark it ready.', 'order2'],
    order2: ['Ready. Tapped by mistake? Undo takes it back. Otherwise, hand it over: mark it delivered.', 'deliver'],
    deliver: ['Did she pay? Say not yet, and see what Sellbook does about it.', 'order3'],
    order3: ['Delivered, but not paid. You don’t have to remember that. Look in Money.', 'money'],
    money3: ['Every unpaid order, and how long it has been waiting. Open Mrs. Rao’s.', 'order'],
    seen: ['She has just paid online. Mark it paid.', 'pay'],
    pay: ['Choose Paid, Online.', 'order4'],
    order4: ['Paid. Nothing left to remember. What do customers see? Open Shop.', 'shop'],
    shop0: ['Products, prices and what’s sold out, in one place. The same list is also an online shop.', 'online'],
    online0: ['The shop has its own link and a poster to print. See it as a customer.', 'store'],
    store0: [
      'Customers order here, and it lands in the same book. That’s the whole round. Look around, or restart.',
      '',
    ],
    ready: ['Ready. Tap Mrs. Rao to hand it over.', 'order'],
    home: ['Today shows what to prepare, what to hand over and what’s unpaid.', ''],
    orders: ['Every order, by where it stands.', ''],
    money: ['Unpaid orders, sorted by how long they’ve waited.', ''],
    reports: ['The month so far: sales, what’s collected and what sold.', ''],
  };
  class SellbookApp extends PhoneApp {
    dir = SITE + 'playground/sellbook/images/';
    top = '#fffaf0';
    title = 'Sellbook';
    pics = PICS;
    story = STORY;
    order = ['home', 'orders', 'money', 'reports', 'shop', 'online', 'store', 'new', 'order'];
    names = {
      home: 'Today',
      new: 'New order',
      order: 'Order 15',
      orders: 'Orders',
      money: 'Pending payments',
      reports: 'Reports',
      shop: 'Products',
      online: 'Online shop',
      store: 'The shop as customers see it',
    };
    sheets = {
      deliver: {
        t: 'Deliver order 15',
        s: [
          [20, 236, 350, 48, 'order4', 'Paid online'],
          [20, 292, 350, 48, 'order3', 'Not paid yet'],
          [338, 13, 44, 44, 'close', 'Close'],
        ],
      },
      pay: {
        t: 'Payment',
        s: [
          [20, 114, 171, 50, 'order4', 'Paid online'],
          [20, 172, 350, 50, 'close', 'Not paid'],
          [338, 13, 44, 44, 'close', 'Close'],
        ],
      },
    };
    msgs = { 'order2-t': [[311, 33, 46, 44, 'undo', 'Undo']] };
    fresh() {
      return { scr: 'home', p: 'home0', at: 0, bill: false, seen: false, sheet: '', msg: '' };
    }
    get next() {
      const s = this.s,
        k = s.sheet || s.p;
      if (s.seen && s.p.startsWith('order3') && !s.sheet) return STORY.seen;
      if (s.p === 'home2' || s.p === 'orders2') return STORY.ready;
      return STORY[k] || STORY[k.replace(/b$/, '')] || STORY[s.scr];
    }
    // where a tap leads, given how far the order has come
    go(s, v) {
      const order = () => `order${s.at}${s.bill ? 'b' : ''}`;
      s.msg = '';
      s.sheet = '';
      if (v === 'deliver' || v === 'pay') s.sheet = v;
      else if (v === 'close') return;
      else if (v === 'bill') s.bill = true;
      else if (v === 'undo') s.at = 1;
      else if (v === 'ready') s.at = 2;
      else if (/^order\d/.test(v)) {
        if (v === 'order1') s.bill = s.seen = false;
        s.at = +v[5];
        if (s.at === 2) s.msg = 'order2-t';
      }
      if (v === 'money' && s.at === 3) s.seen = true;
      s.p =
        { new: 'new0', shop: 'shop0', online: 'online0', store: 'store0', ready: 'home2' }[v] ||
        { money: s.at === 3 ? 'money3' : 'money0', reports: s.at === 4 ? 'reports4' : 'reports0' }[v] ||
        (v === 'home' || v === 'orders' ? v + s.at : /^new\d/.test(v) ? v : order());
    }
  }
  customElements.define('sellbook-app', SellbookApp);
  if (!document.querySelector('.solo'))
    protoDialog(
      'sellbook-app',
      'Sellbook prototype',
      '<div class="pside"><p class="pcue" aria-live="polite"></p></div>',
    );
})();
