const Api = (() => {
  const baseUrl = '/api';

  const getToken = () => localStorage.getItem('access_token') || '';

  const setToken = (token) => {
    localStorage.setItem('access_token', token.trim());
  };

  const request = async (path) => {
    const token = getToken();
    const response = await fetch(`${baseUrl}${path}`, {
      headers: {
        Authorization: token.startsWith('Bearer') ? token : `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || `Error ${response.status}`);
    }

    return response.json();
  };

  return {
    getToken,
    setToken,
    request
  };
})();
