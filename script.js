// Manejo de Login
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('app-screen').classList.add('active');
    
    setTimeout(() => {
        document.getElementById('payment-alert').classList.remove('hidden');
    }, 1500);
});

function logout() {
    document.getElementById('app-screen').classList.remove('active');
    document.getElementById('login-screen').classList.add('active');
}

// Navegación Inferior (Bottom Bar)
function switchNav(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

    document.getElementById('tab-' + tabId).style.display = 'block';
    btn.classList.add('active');
}

function cerrarAlerta() {
    document.getElementById('payment-alert').classList.add('hidden');
}

// Simular Recibo de Pago de Arrendamiento
function simularPago() {
    const hoy = new Date().toLocaleDateString();
    const contenedor = document.getElementById('lista-pagos');
    const nuevoPago = `
        <div style="display:flex; justify-content:space-between; padding-bottom: 0.75rem; border-bottom: 1px solid #F1F5F9; margin-bottom: 0.75rem;">
            <div>
                <h4 style="font-size: 0.88rem;">Canon Mes Actual</h4>
                <small style="color: var(--text-muted);">${hoy}</small>
            </div>
            <span style="font-weight: 700; color: var(--success); font-size: 0.9rem;">+$2,250,000</span>
        </div>
    `;
    contenedor.innerHTML = nuevoPago + contenedor.innerHTML;
    document.getElementById('payment-alert').classList.remove('hidden');
}

// Descarga de Documentos
function descargarTxt(nombre, contenido) {
    const blob = new Blob([contenido], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nombre;
    a.click();
}

// Chat con Inmobiliaria
function enviarMensaje() {
    const input = document.getElementById('chat-input');
    const mensaje = input.value.trim();
    if (mensaje !== "") {
        const box = document.getElementById('chat-box');
        const nuevo = document.createElement('div');
        nuevo.className = 'chat-bubble out';
        nuevo.textContent = mensaje;
        box.appendChild(nuevo);
        input.value = "";
        box.scrollTop = box.scrollHeight;

        setTimeout(() => {
            const resp = document.createElement('div');
            resp.className = 'chat-bubble in';
            resp.textContent = 'Mensaje recibido. Un asesor de InmoPro se pondrá en contacto pronto.';
            box.appendChild(resp);
            box.scrollTop = box.scrollHeight;
        }, 1000);
    }
}