const OrderStore = (() => {
  let connection;

  function open() {
    if (!connection) connection = new Promise((resolve, reject) => {
      const request = indexedDB.open('rasaki-orders', 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore('orders', {keyPath: 'id'});
        request.result.createObjectStore('meta');
      };
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => { db.close(); connection = null; };
        resolve(db);
      };
      request.onerror = () => reject(request.error);
    }).catch(error => {
      connection = null;
      throw error;
    });
    return connection;
  }

  async function transact(names, mode, run) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(names, mode);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onabort = () => reject(tx.error || new Error('Penyimpanan dibatalkan'));
      run(tx, value => { result = value; });
    });
  }

  const update = run => transact(['orders', 'meta'], 'readwrite', (tx, result) => {
    const orders = tx.objectStore('orders');
    const meta = tx.objectStore('meta');
    const request = meta.get('lastNumber');
    request.onsuccess = () => run(orders, meta, request.result, result);
  });

  function migrate(legacy) {
    return update((orders, meta, lastNumber) => {
      if (lastNumber !== undefined) return;
      let highest = 1000;
      legacy.forEach((order, index) => {
        orders.add({...order, id: `legacy-${Number(order.ts)||0}-${Number(order.no)||0}-${index}`});
        if (Number.isSafeInteger(order.no)) highest = Math.max(highest, order.no);
      });
      meta.put(highest, 'lastNumber');
    });
  }

  function record(order) {
    return update((orders, meta, lastNumber, result) => {
      const existing = orders.get(order.id);
      existing.onsuccess = () => {
        if (existing.result) {
          result({order: existing.result, existing: true});
          return;
        }
        const saved = {...order, no: (lastNumber ?? 1000) + 1};
        orders.add(saved);
        meta.put(saved.no, 'lastNumber');
        result({order: saved, existing: false});
      };
    });
  }

  function list() {
    return transact(['orders'], 'readonly', (tx, result) => {
      const request = tx.objectStore('orders').getAll();
      request.onsuccess = () => result(request.result.sort((a,b) => b.no - a.no));
    });
  }

  function restore(records) {
    return update((orders, meta, lastNumber, result) => {
      const request = orders.getAllKeys();
      request.onsuccess = () => {
        const seen = new Set(request.result);
        let highest = lastNumber ?? 1000;
        let count = 0;
        for (const order of records) {
          if (seen.has(order.id)) continue;
          seen.add(order.id);
          highest = Math.max(highest + 1, order.no);
          orders.add({...order, no: highest});
          count++;
        }
        meta.put(highest, 'lastNumber');
        result(count);
      };
    });
  }

  function clear() {
    return update((orders, meta, lastNumber) => {
      orders.clear();
      meta.put(lastNumber ?? 1000, 'lastNumber');
    });
  }

  return {migrate, record, list, restore, clear};
})();
