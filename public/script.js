document.addEventListener('DOMContentLoaded', () => {
    const pdfFileInput = document.getElementById('pdfFile');
    const fileName = document.getElementById('fileName');
    const fileInfo = document.getElementById('fileInfo');
    const uploadBtn = document.getElementById('uploadBtn');
    const uploadStatus = document.getElementById('uploadStatus');
    const questionInput = document.getElementById('question');
    const askBtn = document.getElementById('askBtn');
    const chatHistory = document.getElementById('chatHistory');

    // Handle File Selection
    pdfFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            fileName.textContent = file.name;
            fileInfo.classList.remove('hidden');
            uploadStatus.textContent = '';
        }
    });

    // Handle Upload
    uploadBtn.addEventListener('click', async () => {
        const file = pdfFileInput.files[0];
        if (!file) return;

        uploadBtn.disabled = true;
        uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        uploadStatus.className = 'status-msg';
        uploadStatus.textContent = 'Uploading and generating embeddings...';

        const formData = new FormData();
        formData.append('pdf', file);

        try {
            const response = await fetch('/upload', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                uploadStatus.className = 'status-msg success';
                uploadStatus.innerHTML = `<i class="fas fa-check-circle"></i> ${data.message}`;
                addMessage('System', `Successfully indexed: ${file.name}. You can now ask questions about it.`, 'system-message');
            } else {
                throw new Error(data.message || 'Upload failed');
            }
        } catch (error) {
            uploadStatus.className = 'status-msg error';
            uploadStatus.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${error.message}`;
        } finally {
            uploadBtn.disabled = false;
            uploadBtn.innerHTML = '<i class="fas fa-bolt"></i> Index Knowledge';
        }
    });

    // Handle Ask Question
    const handleAsk = async () => {
        const question = questionInput.value.trim();
        if (!question) return;

        addMessage('User', question, 'user-message');
        questionInput.value = '';

        const typingMsg = addMessage('System', 'Consulting knowledge base...', 'bot-message');

        try {
            const response = await fetch('/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question })
            });

            const data = await response.json();

            // Remove typing indicator correctly
            typingMsg.remove();

            if (response.ok) {
                addMessage('AI', data.answer || data.data.answer, 'bot-message');
            } else {
                throw new Error(data.message || 'Failed to get answer');
            }
        } catch (error) {
            typingMsg.remove();
            addMessage('System', `Error: ${error.message}`, 'system-message error');
        }
    };

    askBtn.addEventListener('click', handleAsk);
    questionInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleAsk();
        }
    });

    function addMessage(sender, text, className) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${className}`;
        msgDiv.textContent = text;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
        return msgDiv;
    }
});