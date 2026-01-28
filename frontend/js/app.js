const tokenInput = document.getElementById('token');
const loginButton = document.getElementById('login');
const copyButton = document.getElementById('copy-token');
const roleInfo = document.getElementById('role-info');
const userNameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

const outputs = {
  catalogo: document.getElementById('catalogo-output'),
  inventario: document.getElementById('inventario-output'),
  ventas: document.getElementById('ventas-output')
};

const adminOnlyElements = document.querySelectorAll('[data-admin-only]');

const parseJwt = (token) => {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch (error) {
    return null;
  }
};

const updateRoleUI = () => {
  const token = Api.getToken();
  tokenInput.value = token;
  const payload = token ? parseJwt(token) : null;
  const roles = payload?.roles || [];
  roleInfo.textContent = roles.length ? roles.join(', ') : 'Sin sesión activa';
  const isAdmin = roles.includes('ROLE_ADMIN');
  adminOnlyElements.forEach((element) => {
    element.disabled = !isAdmin;
    element.classList.toggle('disabled', !isAdmin);
  });
};

const login = async () => {
  const username = userNameInput.value.trim();
  const password = passwordInput.value.trim();
  if (!username || !password) {
    alert('Ingresa usuario y contraseña.');
    return;
  }
  try {
    const response = await fetch('http://136.109.71.196:9000/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || 'Credenciales inválidas');
    }
    const data = await response.json();
    Api.setToken(data.accessToken);
    updateRoleUI();
  } catch (error) {
    alert(`Error al iniciar sesión: ${error.message}`);
  }
};

const copyToken = async () => {
  if (!tokenInput.value) {
    alert('No hay token para copiar.');
    return;
  }
  try {
    await navigator.clipboard.writeText(tokenInput.value);
    alert('Token copiado al portapapeles.');
  } catch (error) {
    alert('No se pudo copiar el token.');
  }
};

loginButton.addEventListener('click', login);
copyButton.addEventListener('click', copyToken);

const actions = {
  catalogo: () => Api.request('/catalogo/productos'),
  inventario: () => Api.request('/inventario/inventario'),
  ventas: () => Api.request('/ventas/ventas')
};

document.querySelectorAll('button[data-action]').forEach((button) => {
  button.addEventListener('click', async () => {
    const action = button.dataset.action;
    await loadData(action);
  });
});

const loadData = async (action) => {
  const output = outputs[action];
  output.textContent = 'Cargando...';

  try {
    const data = await actions[action]();
    output.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
};

const productForm = {
  id: document.getElementById('producto-id'),
  nombre: document.getElementById('producto-nombre'),
  descripcion: document.getElementById('producto-descripcion'),
  precio: document.getElementById('producto-precio')
};

document.getElementById('crear-producto').addEventListener('click', async () => {
  try {
    await Api.request('/catalogo/productos', {
      method: 'POST',
      body: JSON.stringify({
        nombre: productForm.nombre.value,
        descripcion: productForm.descripcion.value,
        precio: Number(productForm.precio.value)
      })
    });
    await loadData('catalogo');
    alert('Producto creado');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

document.getElementById('actualizar-producto').addEventListener('click', async () => {
  try {
    await Api.request(`/catalogo/productos/${productForm.id.value}`, {
      method: 'PUT',
      body: JSON.stringify({
        nombre: productForm.nombre.value,
        descripcion: productForm.descripcion.value,
        precio: Number(productForm.precio.value)
      })
    });
    await loadData('catalogo');
    alert('Producto actualizado');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

document.getElementById('eliminar-producto').addEventListener('click', async () => {
  try {
    await Api.request(`/catalogo/productos/${productForm.id.value}`, {
      method: 'DELETE'
    });
    await loadData('catalogo');
    alert('Producto eliminado');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

const inventarioForm = {
  productoId: document.getElementById('inventario-producto-id'),
  stock: document.getElementById('inventario-stock')
};

document.getElementById('crear-inventario').addEventListener('click', async () => {
  try {
    await Api.request('/inventario/inventario', {
      method: 'POST',
      body: JSON.stringify({
        productoId: Number(inventarioForm.productoId.value),
        stock: Number(inventarioForm.stock.value)
      })
    });
    await loadData('inventario');
    alert('Inventario creado');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

document.getElementById('actualizar-inventario').addEventListener('click', async () => {
  try {
    await Api.request(`/inventario/inventario/${inventarioForm.productoId.value}`, {
      method: 'PUT',
      body: JSON.stringify({
        productoId: Number(inventarioForm.productoId.value),
        stock: Number(inventarioForm.stock.value)
      })
    });
    await loadData('inventario');
    alert('Inventario actualizado');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

document.getElementById('eliminar-inventario').addEventListener('click', async () => {
  try {
    await Api.request(`/inventario/inventario/${inventarioForm.productoId.value}`, {
      method: 'DELETE'
    });
    await loadData('inventario');
    alert('Inventario eliminado');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

const ventaForm = {
  id: document.getElementById('venta-id'),
  cliente: document.getElementById('venta-cliente'),
  productoId: document.getElementById('venta-producto-id'),
  cantidad: document.getElementById('venta-cantidad'),
  precio: document.getElementById('venta-precio')
};

document.getElementById('crear-venta').addEventListener('click', async () => {
  try {
    const cantidad = Number(ventaForm.cantidad.value);
    const precio = Number(ventaForm.precio.value);
    await Api.request('/ventas/ventas', {
      method: 'POST',
      body: JSON.stringify({
        cliente: ventaForm.cliente.value,
        total: cantidad * precio,
        detalles: [
          {
            productoId: Number(ventaForm.productoId.value),
            cantidad,
            precioUnitario: precio
          }
        ]
      })
    });
    await loadData('ventas');
    alert('Venta registrada');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

document.getElementById('actualizar-venta').addEventListener('click', async () => {
  try {
    const cantidad = Number(ventaForm.cantidad.value);
    const precio = Number(ventaForm.precio.value);
    await Api.request(`/ventas/ventas/${ventaForm.id.value}`, {
      method: 'PUT',
      body: JSON.stringify({
        cliente: ventaForm.cliente.value,
        total: cantidad * precio,
        detalles: [
          {
            productoId: Number(ventaForm.productoId.value),
            cantidad,
            precioUnitario: precio
          }
        ]
      })
    });
    await loadData('ventas');
    alert('Venta actualizada');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

document.getElementById('eliminar-venta').addEventListener('click', async () => {
  try {
    await Api.request(`/ventas/ventas/${ventaForm.id.value}`, {
      method: 'DELETE'
    });
    await loadData('ventas');
    alert('Venta eliminada');
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
});

updateRoleUI();
