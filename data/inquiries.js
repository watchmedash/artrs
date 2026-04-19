let inquiries = [];
let nextId = 1;

module.exports = {
  getAll: () => [...inquiries].reverse(),
  create: (data) => {
    const item = { ...data, id: nextId++, createdAt: new Date(), read: false };
    inquiries.push(item);
    return item;
  },
  markRead: (id) => {
    const item = inquiries.find(i => i.id === parseInt(id));
    if (item) item.read = true;
    return item;
  },
  delete: (id) => {
    const idx = inquiries.findIndex(i => i.id === parseInt(id));
    if (idx === -1) return false;
    inquiries.splice(idx, 1);
    return true;
  },
  getUnreadCount: () => inquiries.filter(i => !i.read).length
};
