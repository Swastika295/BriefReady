export function formatDate(dateString) {
  if (!dateString) return 'To be confirmed';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return String(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getReadinessMeta(score) {
  const num = Number(score);
  if (Number.isNaN(num)) {
    return {
      label: 'Pending Analysis',
      colorClass: 'text-charcoal-700',
      bgClass: 'bg-ivory-200',
      barClass: 'bg-taupe-500',
    };
  }
  if (num >= 75) {
    return {
      label: 'Ready for Scoping',
      colorClass: 'text-status-greenText',
      bgClass: 'bg-status-greenBg',
      barClass: 'bg-status-greenText',
    };
  }
  if (num >= 45) {
    return {
      label: 'Needs Clarification',
      colorClass: 'text-status-amberText',
      bgClass: 'bg-status-amberBg',
      barClass: 'bg-status-amberText',
    };
  }
  return {
    label: 'High Ambiguity',
    colorClass: 'text-status-redText',
    bgClass: 'bg-status-redBg',
    barClass: 'bg-status-redText',
  };
}

export function enforceNoGuessValue(value) {
  if (value === null || value === undefined) return 'To be confirmed';
  if (typeof value === 'string' && value.trim() === '') return 'To be confirmed';
  if (Array.isArray(value) && value.length === 0) return ['To be confirmed'];
  return value;
}

export function normalizeErrorMessage(error, fallback = 'An unexpected error occurred. Please try again.') {
  if (!error) return fallback;
  if (error.response) {
    const status = error.response.status;
    if (status === 401) return 'Your session has expired. Please sign in again.';
    if (status === 403) return 'You do not have permission to perform this action.';
    if (status === 404) return 'The requested project or resource could not be found.';
    if (status === 422) return 'Please check your input and ensure all required fields are valid.';
    if (status >= 500) return 'The server encountered an issue processing your request. Please try again shortly.';
    const detail = error.response.data?.detail || error.response.data?.message;
    if (typeof detail === 'string') return detail;
  }
  if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
    return 'Unable to reach the BriefReady backend server. Verify the API server is running.';
  }
  return fallback;
}
