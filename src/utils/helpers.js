import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

export const formatCurrency = (amount, showSign = false) => {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 2,
  }).format(Math.abs(amount));
  if (showSign) return amount < 0 ? `-${formatted}` : `+${formatted}`;
  return formatted;
};

export const formatDate = (dateStr) => {
  try { return format(parseISO(dateStr), 'MMM dd, yyyy'); }
  catch { return dateStr; }
};

export const formatShortDate = (dateStr) => {
  try { return format(parseISO(dateStr), 'MMM dd'); }
  catch { return dateStr; }
};

export const getMonthLabel = (dateStr) => {
  try { return format(parseISO(dateStr), 'MMM yyyy'); }
  catch { return dateStr; }
};

export const computeSummary = (transactions) => {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expense, balance: income - expense };
};

export const groupByMonth = (transactions) => {
  const map = {};
  transactions.forEach((t) => {
    const key = format(parseISO(t.date), 'yyyy-MM');
    const label = format(parseISO(t.date), 'MMM yy');
    if (!map[key]) map[key] = { month: label, income: 0, expense: 0 };
    if (t.type === 'income') map[key].income += t.amount;
    else map[key].expense += t.amount;
  });
  return Object.values(map).sort((a, b) => a.month.localeCompare(b.month)).slice(-12);
};

export const groupByCategory = (transactions) => {
  const map = {};
  transactions.filter(t => t.type === 'expense').forEach((t) => {
    if (!map[t.category]) map[t.category] = 0;
    map[t.category] += t.amount;
  });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }))
    .sort((a, b) => b.value - a.value);
};

export const getCurrentMonthSpending = (transactions) => {
  const now = new Date();
  const start = startOfMonth(now);
  const end = endOfMonth(now);
  const map = {};
  transactions
    .filter(t => t.type === 'expense' && isWithinInterval(parseISO(t.date), { start, end }))
    .forEach((t) => {
      if (!map[t.category]) map[t.category] = 0;
      map[t.category] += t.amount;
    });
  return map;
};

export const generateId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const parseCSVTransactions = (data) => {
  if (!data || data.length === 0) return [];
  
  // Normalize column names to lowercase for case-insensitive matching
  const normalizeHeader = (header) => header?.toLowerCase?.().trim() || '';
  
  // Get the first row to determine column mapping
  const firstRow = data[0];
  if (!firstRow) return [];
  
  // Create a mapping of normalized headers to original keys
  const headerMap = {};
  Object.keys(firstRow).forEach(key => {
    const normalized = normalizeHeader(key);
    headerMap[normalized] = key;
  });
  
  // Find the actual column keys for each field (case-insensitive)
  const dateKey = Object.keys(headerMap).find(h => h.includes('date')) || headerMap['date'];
  const amountKey = Object.keys(headerMap).find(h => h.includes('amount')) || headerMap['amount'];
  const typeKey = Object.keys(headerMap).find(h => h.includes('type')) || headerMap['type'];
  const descriptionKey = Object.keys(headerMap).find(h => h.includes('description') || h.includes('name')) || headerMap['description'];
  const categoryKey = Object.keys(headerMap).find(h => h.includes('category')) || headerMap['category'];
  
  return data
    .filter(row => row[dateKey || headerMap.date] && row[amountKey || headerMap.amount] && row[typeKey || headerMap.type])
    .map((row) => ({
      id: generateId(),
      date: row[dateKey] || new Date().toISOString().split('T')[0],
      description: row[descriptionKey] || row[categoryKey] || 'Imported',
      category: row[categoryKey] || 'Other',
      type: (row[typeKey] || '').toLowerCase().includes('income') ? 'income' : 'expense',
      amount: Math.abs(parseFloat(row[amountKey]) || 0),
    }));
};

export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map(t => [
    t.date, `"${t.description}"`, t.category, t.type, t.amount.toFixed(2),
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `transactions-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  a.click(); URL.revokeObjectURL(url);
};
