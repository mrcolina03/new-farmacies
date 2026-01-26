const Api = (() => {
  const baseUrl = '/api';

  const getToken = () => localStorage.getItem('access_token') || '';

  const setToken = (token) => {
    localStorage.setItem('access_token', token.trim());
  };

  const request = async (path, options = {}) => {
    const method = options.method || 'GET';
    const body = options.body;
    const token = getToken();
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        Authorization: token.startsWith('Bearer') ? token : `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : undefined
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || `Error ${response.status}`);
    }

    const contentType = response.headers.get('content-type') || '';
    const text = await response.text();
    if (!text) {
      return null;
    }
    if (contentType.includes('application/json')) {
      return JSON.parse(text);
    }
    return text;
  };

  return {
    getToken,
    setToken,
    request
  };
})();
