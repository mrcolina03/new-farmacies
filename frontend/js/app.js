const tokenInput = document.getElementById('token');
const saveButton = document.getElementById('save-token');

const outputs = {
  catalogo: document.getElementById('catalogo-output'),
  inventario: document.getElementById('inventario-output'),
  ventas: document.getElementById('ventas-output')
};

tokenInput.value = Api.getToken();

saveButton.addEventListener('click', () => {
  Api.setToken(tokenInput.value);
  alert('Token guardado');
});

const actions = {
  catalogo: () => Api.request('/catalogo/productos'),
  inventario: () => Api.request('/inventario/inventario'),
  ventas: () => Api.request('/ventas/ventas')
};

document.querySelectorAll('button[data-action]').forEach((button) => {
  button.addEventListener('click', async () => {
    const action = button.dataset.action;
    const output = outputs[action];
    output.textContent = 'Cargando...';

    try {
      const data = await actions[action]();
      output.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
      output.textContent = `Error: ${error.message}`;
    }
  });
});
