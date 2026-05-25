/**
 * AJAX Core integrations for Shalumoplaces
 * Intercepts logins, registrations, and general fetch operations.
 */

// Handle login via AJAX
async function login(email, senha, tipo) {
  // Get button based on tipo
  let btnId = 'btnClienteLogin';
  if (tipo === 'prestador') btnId = 'btnPrestadorLogin';
  if (tipo === 'admin') btnId = 'btnLogin';

  const btn = document.getElementById(btnId);
  const originalText = btn.innerHTML;

  // Set loading state
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Autenticando...';

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ email, senha })
    });

    const data = await response.json();

    if (data.success) {
      // SweetAlert2 notification
      Swal.fire({
        icon: 'success',
        title: 'Sucesso!',
        text: data.message,
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        // Redirect to appropriate dashboard path
        window.location.href = data.data.redirectPath;
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Falha no Login',
        text: data.message || 'E-mail ou senha inválidos.'
      });
      btn.disabled = false;
      btn.innerHTML = originalText;
    }
  } catch (err) {
    console.error('Login error:', err);
    Swal.fire({
      icon: 'error',
      title: 'Erro de Rede',
      text: 'Ocorreu um erro ao conectar com o servidor.'
    });
    btn.disabled = false;
    btn.innerHTML = originalText;
  }
}

// Handle Client registration via AJAX
async function registerCliente(formElement) {
  const btn = document.getElementById('btnCadastroCliente');
  const originalText = btn.innerHTML;

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Cadastrando...';

  const formData = new FormData(formElement);

  try {
    const response = await fetch('/api/auth/register-cliente', {
      method: 'POST',
      headers: {
        'Accept': 'application/json'
      },
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      Swal.fire({
        icon: 'success',
        title: 'Cadastro Realizado!',
        text: 'Conta criada com sucesso! Faça login para continuar.',
        showConfirmButton: true
      }).then(() => {
        window.location.href = '/login';
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Erro no Cadastro',
        text: data.message || 'Falha ao realizar cadastro.'
      });
      btn.disabled = false;
      btn.innerHTML = originalText;
    }
  } catch (err) {
    console.error('Registration error:', err);
    Swal.fire({
      icon: 'error',
      title: 'Erro de Rede',
      text: 'Ocorreu um erro ao se conectar com o servidor.'
    });
    btn.disabled = false;
    btn.innerHTML = originalText;
  }
}

// Handle Provider registration via AJAX
async function registerPrestador(formElement) {
  const btn = document.getElementById('btnCadastroPrestador');
  const originalText = btn.innerHTML;

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Criando Perfil...';

  const formData = new FormData(formElement);

  try {
    const response = await fetch('/api/auth/register-prestador', {
      method: 'POST',
      headers: {
        'Accept': 'application/json'
      },
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      Swal.fire({
        icon: 'success',
        title: 'Perfil de Prestador Criado!',
        text: 'O seu perfil profissional foi criado com sucesso! Entre na sua conta para publicar seus serviços.',
        showConfirmButton: true
      }).then(() => {
        window.location.href = '/login';
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Erro ao Criar Perfil',
        text: data.message || 'Falha ao realizar cadastro de prestador.'
      });
      btn.disabled = false;
      btn.innerHTML = originalText;
    }
  } catch (err) {
    console.error('Provider registration error:', err);
    Swal.fire({
      icon: 'error',
      title: 'Erro de Rede',
      text: 'Ocorreu um erro ao se conectar com o servidor.'
    });
    btn.disabled = false;
    btn.innerHTML = originalText;
  }
}
