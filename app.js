// Base64Tool — Encoder/Decoder & Hash Generator
function switchTab(id, btn) {
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`tab-${id}`).classList.add('active');
    btn.classList.add('active');
}

// Base64
function b64Encode() { document.getElementById('b64-output').value = btoa(unescape(encodeURIComponent(document.getElementById('b64-input').value))); }
function b64Decode() { try { document.getElementById('b64-input').value = decodeURIComponent(escape(atob(document.getElementById('b64-output').value))); } catch { document.getElementById('b64-input').value = '⚠️ Invalid Base64'; } }

// URL Encode
function urlEncode() { document.getElementById('url-output').value = encodeURIComponent(document.getElementById('url-input').value); }
function urlDecode() { try { document.getElementById('url-input').value = decodeURIComponent(document.getElementById('url-output').value); } catch { document.getElementById('url-input').value = '⚠️ Invalid URL encoding'; } }

// Hash (SHA-256, SHA-1, MD5-like)
async function genHash() {
    const text = document.getElementById('hash-input').value;
    const enc = new TextEncoder().encode(text);
    const algos = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
    let html = '';
    for (const algo of algos) {
        const buf = await crypto.subtle.digest(algo, enc);
        const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        html += `<div class="hash-item"><div class="hash-label">${algo}</div><div class="hash-value" onclick="navigator.clipboard.writeText('${hex}')" title="Click to copy">${hex}</div></div>`;
    }
    document.getElementById('hash-results').innerHTML = html;
}

// JWT Decode
function decodeJWT() {
    const jwt = document.getElementById('jwt-input').value.trim();
    const parts = jwt.split('.');
    if (parts.length !== 3) { document.getElementById('jwt-parts').innerHTML = '<div style="color:var(--text3);text-align:center">Paste a valid JWT token (header.payload.signature)</div>'; return; }
    try {
        const header = JSON.parse(atob(parts[0].replace(/-/g,'+').replace(/_/g,'/')));
        const payload = JSON.parse(atob(parts[1].replace(/-/g,'+').replace(/_/g,'/')));
        document.getElementById('jwt-parts').innerHTML = `
            <div class="jwt-part"><div class="jwt-label">Header</div><div class="jwt-json">${JSON.stringify(header, null, 2)}</div></div>
            <div class="jwt-part"><div class="jwt-label">Payload</div><div class="jwt-json">${JSON.stringify(payload, null, 2)}</div></div>
            <div class="jwt-part"><div class="jwt-label">Signature</div><div class="jwt-json">${parts[2]}</div></div>`;
    } catch { document.getElementById('jwt-parts').innerHTML = '<div style="color:#ef4444;text-align:center">⚠️ Invalid JWT format</div>'; }
}

function copy(id) { navigator.clipboard.writeText(document.getElementById(id).value); }
document.addEventListener('DOMContentLoaded', b64Encode);
