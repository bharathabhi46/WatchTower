export const formatDate = (value) => {
  if (!value) return 'Never';
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value));
};

export const verdictColor = (verdict) => {
  if (verdict === 'Critical') return 'bg-red-100 text-red-800';
  if (verdict === 'High Risk') return 'bg-orange-100 text-orange-800';
  if (verdict === 'Suspicious') return 'bg-yellow-100 text-yellow-800';
  return 'bg-emerald-100 text-emerald-800';
};

export const scoreColor = (score) => {
  if (score >= 85) return 'text-red-700';
  if (score >= 65) return 'text-orange-700';
  if (score >= 35) return 'text-yellow-700';
  return 'text-emerald-700';
};
