const tokenInput = document.getElementById('token');
const saveButton = document.getElementById('save-token');

const outputs = {
  catalogo: document.getElementById('catalogo-output'),
  inventario: document.getElementById('inventario-output'),
  ventas: document.getElementById('ventas-output')
};

const renderOutput = (output, data) => {
  output.textContent = data ? JSON.stringify(data, null, 2) : '';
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
      renderOutput(output, data);
    } catch (error) {
      output.textContent = `Error: ${error.message}`;
    }
  });
});

document.getElementById('catalogo-create').addEventListener('click', async () => {
  const output = outputs.catalogo;
  output.textContent = 'Creando...';
  try {
    const data = await Api.request('/catalogo/productos', {
      method: 'POST',
      body: {
        nombre: document.getElementById('catalogo-nombre').value,
        descripcion: document.getElementById('catalogo-descripcion').value,
        precio: Number(document.getElementById('catalogo-precio').value)
      }
    });
    renderOutput(output, data);
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});

document.getElementById('catalogo-update').addEventListener('click', async () => {
  const output = outputs.catalogo;
  output.textContent = 'Actualizando...';
  const id = document.getElementById('catalogo-id').value;
  try {
    const data = await Api.request(`/catalogo/productos/${id}`, {
      method: 'PUT',
      body: {
        nombre: document.getElementById('catalogo-nombre-edit').value,
        descripcion: document.getElementById('catalogo-descripcion-edit').value,
        precio: Number(document.getElementById('catalogo-precio-edit').value)
      }
    });
    renderOutput(output, data);
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});

document.getElementById('catalogo-delete').addEventListener('click', async () => {
  const output = outputs.catalogo;
  output.textContent = 'Eliminando...';
  const id = document.getElementById('catalogo-id').value;
  try {
    await Api.request(`/catalogo/productos/${id}`, { method: 'DELETE' });
    output.textContent = 'Producto eliminado.';
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});

document.getElementById('inventario-create').addEventListener('click', async () => {
  const output = outputs.inventario;
  output.textContent = 'Creando...';
  try {
    const data = await Api.request('/inventario/inventario', {
      method: 'POST',
      body: {
        productoId: Number(document.getElementById('inventario-producto').value),
        stock: Number(document.getElementById('inventario-stock').value)
      }
    });
    renderOutput(output, data);
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});

document.getElementById('inventario-update').addEventListener('click', async () => {
  const output = outputs.inventario;
  output.textContent = 'Actualizando...';
  const id = document.getElementById('inventario-id').value;
  try {
    const data = await Api.request(`/inventario/inventario/${id}`, {
      method: 'PUT',
      body: {
        productoId: Number(document.getElementById('inventario-producto-edit').value),
        stock: Number(document.getElementById('inventario-stock-edit').value)
      }
    });
    renderOutput(output, data);
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});

document.getElementById('inventario-delete').addEventListener('click', async () => {
  const output = outputs.inventario;
  output.textContent = 'Eliminando...';
  const id = document.getElementById('inventario-id').value;
  try {
    await Api.request(`/inventario/inventario/${id}`, { method: 'DELETE' });
    output.textContent = 'Inventario eliminado.';
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});

document.getElementById('venta-create').addEventListener('click', async () => {
  const output = outputs.ventas;
  output.textContent = 'Creando...';
  try {
    const data = await Api.request('/ventas/ventas', {
      method: 'POST',
      body: {
        cliente: document.getElementById('venta-cliente').value,
        detalles: [
          {
            productoId: Number(document.getElementById('venta-producto').value),
            cantidad: Number(document.getElementById('venta-cantidad').value),
            precioUnitario: Number(document.getElementById('venta-precio').value)
          }
        ]
      }
    });
    renderOutput(output, data);
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});

document.getElementById('venta-update').addEventListener('click', async () => {
  const output = outputs.ventas;
  output.textContent = 'Actualizando...';
  const id = document.getElementById('venta-id').value;
  try {
    const data = await Api.request(`/ventas/ventas/${id}`, {
      method: 'PUT',
      body: {
        cliente: document.getElementById('venta-cliente-edit').value,
        detalles: [
          {
            productoId: Number(document.getElementById('venta-producto-edit').value),
            cantidad: Number(document.getElementById('venta-cantidad-edit').value),
            precioUnitario: Number(document.getElementById('venta-precio-edit').value)
          }
        ]
      }
    });
    renderOutput(output, data);
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});

document.getElementById('venta-delete').addEventListener('click', async () => {
  const output = outputs.ventas;
  output.textContent = 'Eliminando...';
  const id = document.getElementById('venta-id').value;
  try {
    await Api.request(`/ventas/ventas/${id}`, { method: 'DELETE' });
    output.textContent = 'Venta eliminada.';
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
});
