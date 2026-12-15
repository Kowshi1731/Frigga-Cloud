async function request(path = '', method = 'GET', body) {
  const res = await fetch(`/api/items${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  }).catch(() => { throw new Error('Cannot reach the server. Check that it is running.'); });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error || 'Request failed. Check that the server is running.');
  return data;
}

export const api = {
  list: () => request(),
  save: (item, id) => request(id ? `/${id}` : '', id ? 'PUT' : 'POST', item),
  remove: (id) => request(`/${id}`, 'DELETE'),
};
