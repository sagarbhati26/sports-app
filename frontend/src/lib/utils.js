export function formatOdds(odds) {
  if (odds == null) return '-';
  return odds > 0 ? `+${odds}` : odds.toString();
}

export function formatSpread(spread) {
  if (spread == null) return '-';
  return spread > 0 ? `+${spread}` : spread.toString();
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatTime(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function formatRecord(wins, losses, ties = 0) {
  return ties > 0 ? `${wins}-${losses}-${ties}` : `${wins}-${losses}`;
}

export function formatMoney(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function getOddsColor(odds) {
  if (odds == null) return '';
  if (odds > 0) return 'text-action-green';
  if (odds < 0) return 'text-danger-red';
  return '';
}

export function getBestOdds(oddsArray) {
  if (!oddsArray || oddsArray.length === 0) return null;
  return oddsArray.reduce((best, current) => {
    return (current.odds > best.odds) ? current : best;
  });
}

export function truncateText(text, length) {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function getRelativeTime(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const daysDifference = Math.round((date - new Date()) / (1000 * 60 * 60 * 24));
  
  if (Math.abs(daysDifference) > 30) {
    return formatDate(dateStr);
  }
  
  if (Math.abs(daysDifference) >= 1) {
    return rtf.format(daysDifference, 'day');
  }
  
  const hoursDifference = Math.round((date - new Date()) / (1000 * 60 * 60));
  if (Math.abs(hoursDifference) >= 1) {
    return rtf.format(hoursDifference, 'hour');
  }
  
  const minutesDifference = Math.round((date - new Date()) / (1000 * 60));
  return rtf.format(minutesDifference, 'minute');
}
