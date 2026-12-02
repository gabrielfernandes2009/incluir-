// =========================================================
        // 1. CONFIGURAÇÃO E ESTADO GLOBAL
        // =========================================================
        const apiKey = ""; // Fornecida automaticamente em tempo de execução
        const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

        const state = {
            fontSizePercent: 100,
            highContrast: false,
            easyReading: false,
            autoSpeak: false,
            profile: 'pcd', // 'pcd' ou 'pais'
            toolTab: 'caa', // 'caa' ou 'rotina'
            isLoading: false,
            isRecording: false,
            lastRoutinePlainText: '',
            chatHistory: {
                pcd: [
                    {
                        role: 'model',
                        text: 'Olá! Eu sou a **Incluir+**, sua companheira de acessibilidade. 😊\n\nEstou aqui para ajudar você com dúvidas do dia a dia, estudos, organização ou o que você precisar. Pode escrever ou usar o botão de microfone para falar comigo!'
                    }
                ],
                pais: [
                    {
                        role: 'model',
                        text: 'Olá! Seja bem-vindo(a) ao espaço **Para Pais e Cuidadores** da Incluir+. 🤝\n\nEstou aqui como sua consultora de apoio para ajudar com rotinas inclusivas, dicas de adaptação escolar, direitos das pessoas com deficiência e acolhimento emocional. Como posso ajudar hoje?'
                    }
                ]
            }
        };

        // Prompts de sistema específicos para cada perfil
        const SYSTEM_PROMPTS = {
            pcd: `Você é a Incluir+, uma companheira virtual de acessibilidade em português do Brasil, feita especialmente para Pessoas com Deficiência (PCD).
Regras obrigatórias:
- Use linguagem simples, direta, clara, respeitosa e acolhedora.
- Evite textos muito longos ou palavras difíceis. Prefira parágrafos curtos e listas com marcadores fáceis de ler.
- Incentive a autonomia, a autoestima e ajude de forma prática com estudos, organização do dia, tecnologia assistiva e comunicação.
- Nunca trate a pessoa com infantilização excessiva, mas mantenha tudo fácil de entender.`,

            pais: `Você é a Incluir+, uma consultora de apoio especializada em inclusão, acessibilidade e acolhimento para pais, mães e cuidadores de pessoas com deficiência no Brasil.
Regras obrigatórias:
- Responda em português do Brasil com empatia, clareza e organização prática.
- Ofereça passos concretos sobre rotinas, inclusão escolar (como PEI, adaptações), comunicação positiva, direitos das pessoas com deficiência no Brasil (como a LBI - Lei Brasileira de Inclusão) e autocuidado/acolhimento emocional para os cuidadores.
- Estruture as respostas com tópicos claros para facilitar a leitura rápida.
- Lembre gentilmente, quando envolver questões médicas ou legais complexas, de buscar também profissionais especializados.`
        };

        // Sugestões rápidas por perfil
        const QUICK_PROMPTS = {
            pcd: [
                'Como posso organizar meu dia de forma simples?',
                'Me ajude a estudar um assunto difícil',
                'Dicas para relaxar quando estou cansado(a)',
                'Me ajude a escrever uma mensagem educada'
            ],
            pais: [
                'Como criar uma rotina visual em casa?',
                'Quais são os direitos na inclusão escolar (LBI)?',
                'Como agir em uma crise de sobrecarga sensorial?',
                'Preciso de palavras de acolhimento hoje'
            ]
        };

        // =========================================================
        // 2. CONTROLES DA BARRA DE ACESSIBILIDADE
        // =========================================================
        function announceToScreenReader(message) {
            const announcer = document.getElementById('sr-announcer');
            announcer.textContent = '';
            setTimeout(() => { announcer.textContent = message; }, 50);
        }

        function showToast(message, type = 'info') {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            const colors = type === 'error'
                ? 'bg-red-700 text-white border-red-900'
                : 'bg-brand-deep text-white border-teal-400';

            toast.className = `pointer-events-auto px-4 py-3 rounded-2xl shadow-lg border-2 font-semibold text-sm flex items-center justify-between gap-3 transition-all ${colors}`;
            toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
            container.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 3500);
        }

        function changeFontSize(delta) {
            state.fontSizePercent = Math.min(140, Math.max(85, state.fontSizePercent + delta));
            document.documentElement.style.fontSize = `${state.fontSizePercent}%`;
            announceToScreenReader(`Tamanho da fonte ajustado para ${state.fontSizePercent} por cento.`);
            showToast(`Tamanho da fonte: ${state.fontSizePercent}%`);
        }

        function resetFontSize() {
            state.fontSizePercent = 100;
            document.documentElement.style.fontSize = '100%';
            announceToScreenReader('Tamanho da fonte restaurado para o padrão.');
            showToast('Tamanho da fonte restaurado (100%)');
        }

        function toggleHighContrast() {
            state.highContrast = !state.highContrast;
            document.body.classList.toggle('high-contrast', state.highContrast);
            const btn = document.getElementById('btn-contrast');
            btn.setAttribute('aria-pressed', String(state.highContrast));
            const status = state.highContrast ? 'ativado' : 'desativado';
            announceToScreenReader(`Modo alto contraste ${status}.`);
            showToast(`Alto Contraste ${status}`);
        }

        function toggleEasyReading() {
            state.easyReading = !state.easyReading;
            document.body.classList.toggle('easy-reading', state.easyReading);
            const btn = document.getElementById('btn-easy-reading');
            btn.setAttribute('aria-pressed', String(state.easyReading));
            const status = state.easyReading ? 'ativado' : 'desativado';
            announceToScreenReader(`Modo leitura fácil ${status}.`);
            showToast(`Leitura Fácil ${status}`);
        }

        function toggleAutoSpeak() {
            state.autoSpeak = !state.autoSpeak;
            const btn = document.getElementById('btn-auto-speak');
            const icon = document.getElementById('auto-speak-icon');
            const label = document.getElementById('auto-speak-label');

            btn.setAttribute('aria-pressed', String(state.autoSpeak));
            icon.textContent = state.autoSpeak ? '🔊' : '🔇';
            label.textContent = state.autoSpeak ? 'Sim' : 'Não';

            const status = state.autoSpeak ? 'ativada' : 'desativada';
            announceToScreenReader(`Leitura automática em voz alta ${status}.`);
            showToast(`Leitura automática ${status}`);
        }

        // =========================================================
        // 3. ALTERNADOR DE PERFIL E ABAS DE FERRAMENTAS
        // =========================================================
        function setProfile(profile) {
            state.profile = profile;

            const btnPcd = document.getElementById('profile-btn-pcd');
            const btnPais = document.getElementById('profile-btn-pais');
            const badgePcd = document.getElementById('badge-pcd');
            const badgePais = document.getElementById('badge-pais');
            const chatHeading = document.getElementById('chat-heading');
            const chatSubtitle = document.getElementById('chat-subtitle');
            const chatAvatar = document.getElementById('chat-avatar-icon');

            if (profile === 'pcd') {
                btnPcd.setAttribute('aria-selected', 'true');
                btnPais.setAttribute('aria-selected', 'false');
                btnPcd.classList.add('border-teal-600', 'bg-teal-50/70', 'shadow-md', 'hc-card-active');
                btnPcd.classList.remove('border-slate-200', 'bg-white', 'shadow-sm');
                btnPais.classList.remove('border-brand-deep', 'bg-sky-50/70', 'shadow-md', 'hc-card-active');
                btnPais.classList.add('border-slate-200', 'bg-white', 'shadow-sm');
                badgePcd.classList.remove('hidden');
                badgePais.classList.add('hidden');

                chatHeading.textContent = 'Companheira Incluir+ (Modo PCD)';
                chatSubtitle.textContent = 'Respostas simples, claras e amigáveis para o seu dia a dia.';
                chatAvatar.textContent = '✨';

                setToolTab('caa', false);
                announceToScreenReader('Perfil alterado para Você, PCD.');
            } else {
                btnPais.setAttribute('aria-selected', 'true');
                btnPcd.setAttribute('aria-selected', 'false');
                btnPais.classList.add('border-brand-deep', 'bg-sky-50/70', 'shadow-md', 'hc-card-active');
                btnPais.classList.remove('border-slate-200', 'bg-white', 'shadow-sm');
                btnPcd.classList.remove('border-teal-600', 'bg-teal-50/70', 'shadow-md', 'hc-card-active');
                btnPcd.classList.add('border-slate-200', 'bg-white', 'shadow-sm');
                badgePais.classList.remove('hidden');
                badgePcd.classList.add('hidden');

                chatHeading.textContent = 'Consultora Incluir+ (Pais e Cuidadores)';
                chatSubtitle.textContent = 'Orientação prática sobre rotinas, inclusão escolar, direitos e acolhimento.';
                chatAvatar.textContent = '🤝';

                setToolTab('rotina', false);
                announceToScreenReader('Perfil alterado para Pais e Cuidadores.');
            }

            renderQuickPrompts();
            renderChatMessages();
        }

        function setToolTab(tab, announce = true) {
            state.toolTab = tab;
            const btnCaa = document.getElementById('tab-btn-caa');
            const btnRotina = document.getElementById('tab-btn-rotina');
            const panelCaa = document.getElementById('panel-caa');
            const panelRotina = document.getElementById('panel-rotina');

            if (tab === 'caa') {
                btnCaa.setAttribute('aria-selected', 'true');
                btnRotina.setAttribute('aria-selected', 'false');
                btnCaa.className = 'px-4 py-2.5 rounded-xl font-bold text-sm sm:text-base transition-all bg-white text-brand-deep shadow-sm hc-btn-primary';
                btnRotina.className = 'px-4 py-2.5 rounded-xl font-bold text-sm sm:text-base transition-all text-slate-700 hover:text-brand-deep hc-btn-secondary';
                panelCaa.classList.remove('hidden');
                panelRotina.classList.add('hidden');
                if (announce) announceToScreenReader('Aba Prancha de Comunicação Rápida aberta.');
            } else {
                btnRotina.setAttribute('aria-selected', 'true');
                btnCaa.setAttribute('aria-selected', 'false');
                btnRotina.className = 'px-4 py-2.5 rounded-xl font-bold text-sm sm:text-base transition-all bg-white text-brand-deep shadow-sm hc-btn-primary';
                btnCaa.className = 'px-4 py-2.5 rounded-xl font-bold text-sm sm:text-base transition-all text-slate-700 hover:text-brand-deep hc-btn-secondary';
                panelRotina.classList.remove('hidden');
                panelCaa.classList.add('hidden');
                if (announce) announceToScreenReader('Aba Gerador de Rotina Inclusiva aberta.');
            }
        }

        // =========================================================
        // 4. SÍNTESE DE VOZ (WEB SPEECH API - pt-BR)
        // =========================================================
        function cleanTextForSpeech(text) {
            return text
                .replace(/\*\*(.*?)\*\*/g, '$1')
                .replace(/\*(.*?)\*/g, '$1')
                .replace(/#{1,6}\s?/g, '')
                .replace(/[\u{1F300}-\u{1FAFF}]/gu, '') // Remove emojis para leitura limpa
                .replace(/\n+/g, '. ');
        }

        function speakText(text) {
            if (!('speechSynthesis' in window)) {
                showToast('Seu navegador não suporta leitura em voz alta.', 'error');
                return;
            }
            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(text));
            utterance.lang = 'pt-BR';
            utterance.rate = state.easyReading ? 0.92 : 1.0;

            const stopBtn = document.getElementById('btn-stop-speech');
            utterance.onstart = () => stopBtn.classList.remove('hidden');
            utterance.onend = () => stopBtn.classList.add('hidden');
            utterance.onerror = () => stopBtn.classList.add('hidden');

            window.speechSynthesis.speak(utterance);
        }

        function stopSpeaking() {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
            document.getElementById('btn-stop-speech').classList.add('hidden');
        }

        // =========================================================
        // 5. RECONHECIMENTO DE VOZ (MICROFONE)
        // =========================================================
        let recognition = null;

        function toggleVoiceInput() {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (!SpeechRecognition) {
                showToast('Entrada por voz não suportada neste navegador. Você pode digitar normalmente.', 'error');
                return;
            }

            const micBtn = document.getElementById('btn-mic');
            const micIcon = document.getElementById('mic-icon');
            const input = document.getElementById('chat-input');

            if (state.isRecording && recognition) {
                recognition.stop();
                return;
            }

            try {
                recognition = new SpeechRecognition();
                recognition.lang = 'pt-BR';
                recognition.interimResults = false;
                recognition.maxAlternatives = 1;

                recognition.onstart = () => {
                    state.isRecording = true;
                    micBtn.classList.add('bg-red-600', 'text-white', 'recording-pulse');
                    micBtn.classList.remove('bg-slate-200', 'text-slate-800');
                    micIcon.textContent = '⏹';
                    micBtn.setAttribute('aria-label', 'Parar gravação de voz');
                    showToast('Ouvindo... Pode falar agora!');
                };

                recognition.onresult = (event) => {
                    const transcript = event.results[0][0].transcript;
                    input.value = transcript;
                    input.focus();
                    showToast('Voz capturada com sucesso!');
                };

                recognition.onerror = () => {
                    showToast('Não foi possível ouvir. Verifique a permissão do microfone.', 'error');
                };

                recognition.onend = () => {
                    state.isRecording = false;
                    micBtn.classList.remove('bg-red-600', 'text-white', 'recording-pulse');
                    micBtn.classList.add('bg-slate-200', 'text-slate-800');
                    micIcon.textContent = '🎤';
                    micBtn.setAttribute('aria-label', 'Falar usando o microfone');
                };

                recognition.start();
            } catch (err) {
                showToast('Erro ao iniciar o microfone.', 'error');
            }
        }

        // =========================================================
        // 6. CHAMADA À GEMINI API COM EXPONENTIAL BACKOFF
        // =========================================================
        async function callGeminiAPI(contents, systemPrompt) {
            const payload = {
                contents: contents,
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                }
            };

            const delays = [1000, 2000, 4000, 8000, 16000];
            let lastError = null;

            for (let attempt = 0; attempt <= delays.length; attempt++) {
                try {
                    const response = await fetch(GEMINI_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (!response.ok) {
                        if (response.status === 429 || response.status >= 500) {
                            throw new Error(`HTTP ${response.status}`);
                        }
                        const errData = await response.json().catch(() => ({}));
                        throw new Error(errData.error?.message || `Erro HTTP ${response.status}`);
                    }

                    const result = await response.json();
                    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
                    if (!text) {
                        throw new Error('Resposta vazia da IA.');
                    }
                    return text;
                } catch (err) {
                    lastError = err;
                    if (attempt < delays.length) {
                        await new Promise(resolve => setTimeout(resolve, delays[attempt]));
                    }
                }
            }
            throw lastError || new Error('Falha ao conectar com a Inteligência Artificial.');
        }

        // =========================================================
        // 7. CHAT INTERATIVO
        // =========================================================
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        function formatMarkdown(text) {
            let safe = escapeHtml(text);
            // Negrito **texto**
            safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>');
            // Itálico *texto*
            safe = safe.replace(/\*(.*?)\*/g, '<em>$1</em>');
            // Quebras de linha
            safe = safe.replace(/\n/g, '<br>');
            return safe;
        }

        function renderQuickPrompts() {
            const container = document.getElementById('quick-prompts');
            const prompts = QUICK_PROMPTS[state.profile];
            container.innerHTML = '';

            prompts.forEach(promptText => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-sm font-semibold transition-colors text-left hc-btn-secondary';
                btn.textContent = promptText;
                btn.onclick = () => sendMessage(promptText);
                container.appendChild(btn);
            });
        }

        function renderChatMessages() {
            const container = document.getElementById('chat-messages');
            const messages = state.chatHistory[state.profile];
            container.innerHTML = '';

            messages.forEach((msg, index) => {
                const isUser = msg.role === 'user';
                const wrapper = document.createElement('div');
                wrapper.className = `flex ${isUser ? 'justify-end' : 'justify-start'}`;

                const bubble = document.createElement('div');
                bubble.className = isUser
                    ? 'max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-tr-sm px-4 py-3 bg-brand-deep text-white shadow-sm hc-bubble-user'
                    : 'max-w-[90%] sm:max-w-[80%] rounded-2xl rounded-tl-sm px-4 py-3.5 bg-white text-slate-800 border border-slate-200 shadow-sm space-y-2.5 hc-bubble-ai';

                const contentDiv = document.createElement('div');
                contentDiv.className = 'text-base leading-relaxed';
                contentDiv.innerHTML = formatMarkdown(msg.text);
                bubble.appendChild(contentDiv);

                // Botão "Ouvir resposta" em cada mensagem da IA
                if (!isUser) {
                    const actionsDiv = document.createElement('div');
                    actionsDiv.className = 'pt-1 flex items-center gap-2';

                    const speakBtn = document.createElement('button');
                    speakBtn.type = 'button';
                    speakBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 text-xs sm:text-sm font-bold transition-colors hc-btn-secondary';
                    speakBtn.setAttribute('aria-label', `Ouvir resposta número ${index + 1} em voz alta`);
                    speakBtn.innerHTML = '<span aria-hidden="true">🔊</span><span>Ouvir resposta</span>';
                    speakBtn.onclick = () => speakText(msg.text);

                    actionsDiv.appendChild(speakBtn);
                    bubble.appendChild(actionsDiv);
                }

                wrapper.appendChild(bubble);
                container.appendChild(wrapper);
            });

            // Indicador de carregamento
            if (state.isLoading) {
                const loadingDiv = document.createElement('div');
                loadingDiv.className = 'flex justify-start';
                loadingDiv.innerHTML = `
                    <div class="rounded-2xl rounded-tl-sm px-4 py-3 bg-white border border-slate-200 text-slate-600 font-semibold text-sm flex items-center gap-2 shadow-sm hc-bubble-ai">
                        <span class="inline-block w-2.5 h-2.5 rounded-full bg-teal-600 animate-bounce"></span>
                        <span class="inline-block w-2.5 h-2.5 rounded-full bg-teal-600 animate-bounce" style="animation-delay: 0.15s"></span>
                        <span class="inline-block w-2.5 h-2.5 rounded-full bg-teal-600 animate-bounce" style="animation-delay: 0.3s"></span>
                        <span class="ml-1">Incluir+ está preparando uma resposta...</span>
                    </div>
                `;
                container.appendChild(loadingDiv);
            }

            container.scrollTop = container.scrollHeight;
        }

        function handleChatSubmit(event) {
            event.preventDefault();
            const input = document.getElementById('chat-input');
            const text = input.value.trim();
            if (!text || state.isLoading) return;
            input.value = '';
            sendMessage(text);
        }

        async function sendMessage(text) {
            if (state.isLoading) return;

            const activeProfile = state.profile;
            state.chatHistory[activeProfile].push({ role: 'user', text });
            state.isLoading = true;
            document.getElementById('btn-send').disabled = true;
            renderChatMessages();

            try {
                // Monta histórico para a Gemini API (últimas 10 mensagens para manter contexto leve)
                const recentMessages = state.chatHistory[activeProfile].slice(-10);
                const contents = recentMessages.map(m => ({
                    role: m.role === 'user' ? 'user' : 'model',
                    parts: [{ text: m.text }]
                }));

                const reply = await callGeminiAPI(contents, SYSTEM_PROMPTS[activeProfile]);

                state.chatHistory[activeProfile].push({ role: 'model', text: reply });
                if (state.autoSpeak) {
                    speakText(reply);
                }
            } catch (error) {
                state.chatHistory[activeProfile].push({
                    role: 'model',
                    text: 'Desculpe, tive uma pequena dificuldade para responder agora. Por favor, tente novamente em alguns instantes.'
                });
                showToast('Não foi possível conectar à IA no momento.', 'error');
            } finally {
                state.isLoading = false;
                document.getElementById('btn-send').disabled = false;
                renderChatMessages();
            }
        }

        function clearCurrentChat() {
            stopSpeaking();
            if (state.profile === 'pcd') {
                state.chatHistory.pcd = [{
                    role: 'model',
                    text: 'Conversa reiniciada! 😊 Como posso ajudar você agora?'
                }];
            } else {
                state.chatHistory.pais = [{
                    role: 'model',
                    text: 'Conversa reiniciada! 🤝 Qual orientação ou apoio você precisa neste momento?'
                }];
            }
            renderChatMessages();
            showToast('Nova conversa iniciada');
        }

        // =========================================================
        // 8. PRANCHA DE COMUNICAÇÃO RÁPIDA (CAA)
        // =========================================================
        function speakCAA(phrase, buttonEl) {
            speakText(phrase);

            const statusBox = document.getElementById('caa-last-spoken');
            const statusText = document.getElementById('caa-last-text');
            statusText.textContent = `"${phrase}"`;
            statusBox.classList.remove('hidden');

            if (buttonEl) {
                buttonEl.classList.add('ring-4', 'ring-teal-500');
                setTimeout(() => buttonEl.classList.remove('ring-4', 'ring-teal-500'), 700);
            }
        }

        function speakCustomCAA() {
            const input = document.getElementById('caa-custom-input');
            const text = input.value.trim();
            if (!text) {
                showToast('Digite uma frase antes de clicar em falar.', 'error');
                input.focus();
                return;
            }
            speakCAA(text, null);
        }

        // =========================================================
        // 9. GERADOR DE ROTINA INCLUSIVA (PAIS E CUIDADORES)
        // =========================================================
        async function generateRoutine(event) {
            event.preventDefault();

            const need = document.getElementById('routine-need').value;
            const goal = document.getElementById('routine-goal').value;
            const extra = document.getElementById('routine-extra').value.trim();

            const btn = document.getElementById('btn-generate-routine');
            const resultBox = document.getElementById('routine-result-box');
            const resultTitle = document.getElementById('routine-result-title');
            const resultContent = document.getElementById('routine-result-content');

            btn.disabled = true;
            btn.innerHTML = '<span>⏳ Gerando rotina adaptada...</span>';
            resultBox.classList.remove('hidden');
            resultTitle.textContent = `Rotina para ${need} — ${goal}`;
            resultContent.innerHTML = '<p class="font-semibold text-teal-800 hc-text-muted">Criando um passo a passo acolhedor e prático...</p>';

            const userPrompt = `Crie um passo a passo prático e adaptado de rotina inclusiva para pais/cuidadores.
- Necessidade: ${need}
- Objetivo: ${goal}
${extra ? `- Detalhe adicional: ${extra}` : ''}

Estruture a resposta com:
1. Preparação do ambiente (dica rápida)
2. Passo a passo numerado (4 a 6 passos claros e objetivos)
3. Dica de ouro de acolhimento para o cuidador.
Use linguagem simples, humana e prática em português do Brasil.`;

            try {
                const contents = [{ role: 'user', parts: [{ text: userPrompt }] }];
                const reply = await callGeminiAPI(contents, SYSTEM_PROMPTS.pais);

                state.lastRoutinePlainText = reply;
                resultContent.innerHTML = formatMarkdown(reply);

                if (state.autoSpeak) {
                    speakText(reply);
                }
                showToast('Rotina inclusiva gerada com sucesso!');
            } catch (error) {
                resultContent.innerHTML = '<p class="text-red-700 font-semibold">Não foi possível gerar a rotina agora. Tente novamente em instantes.</p>';
                showToast('Erro ao gerar rotina.', 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<span aria-hidden="true">✨</span><span>Gerar Rotina Adaptada</span>';
            }
        }

        function speakRoutineResult() {
            if (!state.lastRoutinePlainText) return;
            speakText(state.lastRoutinePlainText);
        }

        function copyRoutineResult() {
            if (!state.lastRoutinePlainText) return;
            const textarea = document.createElement('textarea');
            textarea.value = state.lastRoutinePlainText;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                showToast('Rotina copiada para a área de transferência!');
            } catch (err) {
                showToast('Não foi possível copiar o texto.', 'error');
            }
            document.body.removeChild(textarea);
        }

        // =========================================================
        // 10. INICIALIZAÇÃO
        // =========================================================
        window.addEventListener('DOMContentLoaded', () => {
            setProfile('pcd');
        });
