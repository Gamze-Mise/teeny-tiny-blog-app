export function calculateReadingTime(text, wordsPerMinute = 200) {
  const wordCount = text?.trim().split(/\s+/).length ?? 0;
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  return `${minutes} min read`;
}

export function truncateText(text, maxLength = 120) {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}…`;
}

export function formatDate(dateString) {
  if (!dateString) return null;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(dateString));
}

export function getTotalPages(total, limit) {
  return Math.max(1, Math.ceil(total / limit));
}

export function getImageUrl(id, width = 960, height = 400) {
  return `https://picsum.photos/${width}/${height}?random=${id}`;
}
