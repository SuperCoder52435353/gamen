// dom_bindings.js
// Attach event listeners safely instead of inline attributes.

document.addEventListener('DOMContentLoaded', () => {
    // Login
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn && typeof Auth !== 'undefined' && typeof Auth.login === 'function') {
        loginBtn.addEventListener('click', () => Auth.login());
    }

    // Open admin chat
    const openAdminChatBtn = document.getElementById('openAdminChatBtn');
    if (openAdminChatBtn && typeof ChatWithAdmin !== 'undefined' && typeof ChatWithAdmin.openChat === 'function') {
        openAdminChatBtn.addEventListener('click', () => ChatWithAdmin.openChat());
    }

    // Logout buttons (may be multiple)
    document.querySelectorAll('.btn-logout').forEach(btn => {
        btn.addEventListener('click', () => {
            if (typeof Auth !== 'undefined' && typeof Auth.logout === 'function') Auth.logout();
        });
    });

    // Clear AI chat
    const clearChatBtn = document.getElementById('clearChatBtn');
    if (clearChatBtn && typeof AI !== 'undefined' && typeof AI.clearChat === 'function') {
        clearChatBtn.addEventListener('click', () => AI.clearChat());
    }

    // Message send
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const messageInput = document.getElementById('messageInput');
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', () => {
            if (typeof AI !== 'undefined' && typeof AI.sendMessage === 'function') AI.sendMessage();
        });
    }
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                if (typeof AI !== 'undefined' && typeof AI.sendMessage === 'function') AI.sendMessage();
            }
        });
    }

    // Upload box triggers file input
    const uploadBox = document.getElementById('uploadBox');
    const fileInput = document.getElementById('fileInput');
    if (uploadBox && fileInput) {
        uploadBox.addEventListener('click', () => fileInput.click());
    }

    // Quick actions
    const helpBtn = document.getElementById('helpBtn');
    if (helpBtn && typeof AI !== 'undefined' && typeof AI.showHelp === 'function') helpBtn.addEventListener('click', () => AI.showHelp());
    const guideBtn = document.getElementById('guideBtn');
    if (guideBtn && typeof AI !== 'undefined' && typeof AI.showGuide === 'function') guideBtn.addEventListener('click', () => AI.showGuide());

    // Admin tab delegation
    document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = btn.getAttribute('data-tab');
            if (tab && typeof Admin !== 'undefined' && typeof Admin.showTab === 'function') {
                Admin.showTab(tab);
            }
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Search users input
    const userSearch = document.getElementById('userSearch');
    if (userSearch) {
        userSearch.addEventListener('input', () => {
            if (typeof Admin !== 'undefined' && typeof Admin.searchUsers === 'function') Admin.searchUsers();
        });
    }

    // Log filter
    const logFilter = document.getElementById('logFilter');
    const clearLogsBtn = document.getElementById('clearLogsBtn');
    if (logFilter) {
        logFilter.addEventListener('change', () => {
            if (typeof Admin !== 'undefined' && typeof Admin.filterLogs === 'function') Admin.filterLogs();
        });
    }
    if (clearLogsBtn) {
        clearLogsBtn.addEventListener('click', () => {
            if (typeof Admin !== 'undefined' && typeof Admin.clearLogs === 'function') Admin.clearLogs();
        });
    }

    // User chat modal bindings
    const closeUserChatBtn = document.getElementById('closeUserChatBtn');
    if (closeUserChatBtn && typeof ChatWithAdmin !== 'undefined' && typeof ChatWithAdmin.closeChat === 'function') {
        closeUserChatBtn.addEventListener('click', () => ChatWithAdmin.closeChat());
    }
    const userChatInput = document.getElementById('userChatInput');
    const userChatSendBtn = document.getElementById('userChatSendBtn');
    if (userChatSendBtn) {
        userChatSendBtn.addEventListener('click', () => {
            if (typeof ChatWithAdmin !== 'undefined' && typeof ChatWithAdmin.sendMessage === 'function') ChatWithAdmin.sendMessage();
        });
    }
    if (userChatInput) {
        userChatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                if (typeof ChatWithAdmin !== 'undefined' && typeof ChatWithAdmin.sendMessage === 'function') ChatWithAdmin.sendMessage();
            }
        });
    }

    // Fallback: ensure unreadCount click toggles chat if ChatWithAdmin available
    const unreadCount = document.getElementById('unreadCount');
    if (unreadCount && typeof ChatWithAdmin !== 'undefined' && typeof ChatWithAdmin.openChat === 'function') {
        unreadCount.addEventListener('click', () => ChatWithAdmin.openChat());
    }

    // Accessibility: focus first input on login page
    const usernameInput = document.getElementById('usernameInput');
    if (usernameInput) usernameInput.setAttribute('autofocus', 'true');

    console.log('dom_bindings.js: event listeners attached');
});
