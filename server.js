'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent';
const MAX_BODY_BYTES = 32 * 1024;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const requestsByAddress = new Map();
const publicFiles = new Map([
    ['/', ['index.html', 'text/html; charset=utf-8']],
    ['/index.html', ['index.html', 'text/html; charset=utf-8']],
    ['/script.js', ['script.js', 'text/javascript; charset=utf-8']],
    ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
    ['/assets/logo.png', ['assets/logo.png', 'image/png']]
]);

function sendJson(response, status, data) {
    response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
    });
    response.end(JSON.stringify(data));
}

function readJson(request) {
    return new Promise((resolve, reject) => {
        let body = '';
        request.setEncoding('utf8');
        request.on('data', chunk => {
            body += chunk;
            if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) {
                reject(Object.assign(new Error('Request too large'), { status: 413 }));
                request.destroy();
            }
        });
        request.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch {
                reject(Object.assign(new Error('Invalid JSON'), { status: 400 }));
            }
        });
        request.on('error', reject);
    });
}

function validatePayload(payload) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)
        || !Array.isArray(payload.contents) || payload.contents.length < 1
        || payload.contents.length > 10
        || typeof payload.systemPrompt !== 'string'
        || payload.systemPrompt.length > 3000) {
        return false;
    }

    return payload.contents.every(item =>
        item && (item.role === 'user' || item.role === 'model')
        && Array.isArray(item.parts) && item.parts.length === 1
        && typeof item.parts[0].text === 'string'
        && item.parts[0].text.length > 0
        && item.parts[0].text.length <= 6000
    );
}

function isRateLimited(address) {
    const now = Date.now();
    const entry = requestsByAddress.get(address);
    if (!entry || now - entry.startedAt >= RATE_LIMIT_WINDOW_MS) {
        requestsByAddress.set(address, { startedAt: now, count: 1 });
        return false;
    }

    entry.count += 1;
    return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

async function handleChat(request, response) {
    if (request.method !== 'POST') {
        sendJson(response, 405, { error: 'Método não permitido.' });
        return;
    }
    if (!request.headers['content-type']?.startsWith('application/json')) {
        sendJson(response, 415, { error: 'Formato de solicitação inválido.' });
        return;
    }
    if (isRateLimited(request.socket.remoteAddress || 'unknown')) {
        sendJson(response, 429, { error: 'Muitas solicitações. Aguarde um momento.' });
        return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        sendJson(response, 503, { error: 'A IA ainda não está configurada no servidor.' });
        return;
    }

    let payload;
    try {
        payload = await readJson(request);
    } catch (error) {
        sendJson(response, error.status || 400, {
            error: error.status === 413 ? 'Solicitação muito grande.' : 'JSON inválido.'
        });
        return;
    }
    if (!validatePayload(payload)) {
        sendJson(response, 400, { error: 'Dados da conversa inválidos.' });
        return;
    }

    try {
        const upstream = await fetch(`${API_URL}?key=${encodeURIComponent(apiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: payload.contents,
                systemInstruction: { parts: [{ text: payload.systemPrompt }] }
            }),
            signal: AbortSignal.timeout(30000)
        });

        if (!upstream.ok) {
            sendJson(response, upstream.status === 429 ? 429 : 502, {
                error: 'O serviço de IA não conseguiu responder.'
            });
            return;
        }

        const result = await upstream.json();
        const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof text !== 'string' || !text.trim()) {
            sendJson(response, 502, { error: 'O serviço de IA retornou uma resposta vazia.' });
            return;
        }

        sendJson(response, 200, { text });
    } catch {
        sendJson(response, 502, { error: 'Não foi possível conectar ao serviço de IA.' });
    }
}

const server = http.createServer((request, response) => {
    let pathname;
    try {
        pathname = new URL(request.url, 'http://localhost').pathname;
    } catch {
        sendJson(response, 400, { error: 'Endereço inválido.' });
        return;
    }

    if (pathname === '/api/chat') {
        handleChat(request, response);
        return;
    }

    const file = publicFiles.get(pathname);
    if (!file || (request.method !== 'GET' && request.method !== 'HEAD')) {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Não encontrado.');
        return;
    }

    const filePath = path.join(__dirname, file[0]);
    fs.readFile(filePath, (error, content) => {
        if (error) {
            response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            response.end('Erro ao carregar a página.');
            return;
        }
        response.writeHead(200, {
            'Content-Type': file[1],
            'X-Content-Type-Options': 'nosniff'
        });
        response.end(request.method === 'HEAD' ? undefined : content);
    });
});

server.listen(PORT, HOST, () => {
    console.log(`Incluir+ disponível em http://${HOST}:${PORT}`);
});
