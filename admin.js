/**
 * AI Pro Converter - Ultimate Admin Panel
 * Version 2.0 - Real-time Chat & Advanced Management
 */

const Admin = {
    currentTab: 'users',
    refreshInterval: null,
    selectedChatUser: null,

    // Escape helpers to prevent XSS when inserting user-controlled data
    escapeHtml(text) {
        try {
            if (typeof AI !== 'undefined' && AI.sanitizeText) return AI.sanitizeText(String(text));
        } catch (e) {}
        const div = document.createElement('div');
        div.textContent = text == null ? '' : String(text);
        return div.innerHTML;
    },

    // Escape for embedding in inline JS strings (simple)
    escapeJs(text) {
        return String(text == null ? '' : text)
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/\"/g, '\\\"');
    },

    init() {
        this.loadDashboard();
        this.loadUsers();
        this.startAutoRefresh();
        this.delegateEvents();
    },

    // Attach delegated event listeners to dynamic content
    delegateEvents() {
        // Users container: block/unblock/view/delete actions plus bulk actions
        const usersContainer = $('usersContainer');
        if (usersContainer) {
            usersContainer.addEventListener('click', (e) => {
                const btn = e.target.closest('button[data-action]');
                if (!btn) return;
                const action = btn.dataset.action;
                const user = btn.dataset.user ? decodeURIComponent(btn.dataset.user) : null;

                if (action === 'block' && user) this.blockUser(user);
                if (action === 'unblock' && user) this.unblockUser(user);
                if (action === 'viewStats' && user) this.viewUserStats(user);
                if (action === 'deleteUser' && user) this.deleteUser(user);
                if (action === 'bulkBlock') this.bulkBlockSelected();
                if (action === 'bulkDelete') this.bulkDeleteSelected();
            });

            // Handle select-all checkbox
            usersContainer.addEventListener('change', (e) => {
                const sel = e.target.closest('#selectAllUsers');
                if (sel) {
                    const checkboxes = usersContainer.querySelectorAll('.user-select-checkbox');
                    checkboxes.forEach(cb => cb.checked = sel.checked);
                }
            });
        }

        // Chat users list: select chat
        const chatUsersList = $('chatUsersList');
        if (chatUsersList) {
            chatUsersList.addEventListener('click', (e) => {
                const item = e.target.closest('[data-action="selectChat"]');
                if (!item) return;
                const user = item.dataset.user ? decodeURIComponent(item.dataset.user) : null;
                if (user) this.selectChat(user);
            });
        }

        // Chat messages area: send admin message (delegated since HTML is re-rendered)
        const messagesArea = $('chatMessagesArea');
        if (messagesArea) {
            messagesArea.addEventListener('click', (e) => {
                const btn = e.target.closest('button[data-action]');
                if (!btn) return;
                const action = btn.dataset.action;
                if (action === 'sendAdmin') {
                    this.sendAdminMessage();
                }
            });

            messagesArea.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && e.target && e.target.id === 'adminMessageInput') {
                    this.sendAdminMessage();
                }
            });
        }
    },

    loadDashboard() {
        const users = Storage.load('users', {});
        const logs = Storage.load('logs', []);
        const chats = Storage.load('adminChats', {});

        const totalUsers = Object.keys(users).length;
        const totalConversions = logs.filter(log => log.type === 'convert').length;
        const totalMessages = logs.filter(log => log.type === 'message').length;
        
        let pendingChats = 0;
        Object.values(chats).forEach(chat => {
            pendingChats += chat.unread || 0;
        });

        $('totalUsers').textContent = totalUsers;
        $('totalConversions').textContent = totalConversions;
        $('totalMessages').textContent = totalMessages;
        $('pendingChats').textContent = pendingChats;

        this.loadSystemStats();
    },

    loadSystemStats() {
        const container = $('systemStats');
        if (!container) return;

        const users = Storage.load('users', {});
        const logs = Storage.load('logs', []);
        const chats = Storage.load('adminChats', {});

        const totalUsers = Object.keys(users).length;
        const activeUsers = Object.values(users).filter(u => !u.blocked).length;
        const blockedUsers = Object.values(users).filter(u => u.blocked).length;
        const totalLogs = logs.length;
        const totalChats = Object.keys(chats).length;

        container.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
                <div>
                    <div style="color: var(--gray); font-size: 13px;">Jami foydalanuvchilar</div>
                    <div style="font-size: 28px; font-weight: 700; color: #667eea; margin-top: 5px;">${this.escapeHtml(totalUsers)}</div>
                </div>
                <div>
                    <div style="color: var(--gray); font-size: 13px;">Faol</div>
                    <div style="font-size: 28px; font-weight: 700; color: #00ff64; margin-top: 5px;">${this.escapeHtml(activeUsers)}</div>
                </div>
                <div>
                    <div style="color: var(--gray); font-size: 13px;">Bloklangan</div>
                    <div style="font-size: 28px; font-weight: 700; color: #f5576c; margin-top: 5px;">${this.escapeHtml(blockedUsers)}</div>
                </div>
                <div>
                    <div style="color: var(--gray); font-size: 13px;">Jami loglar</div>
                    <div style="font-size: 28px; font-weight: 700; color: #4facfe; margin-top: 5px;">${this.escapeHtml(totalLogs)}</div>
                </div>
                <div>
                    <div style="color: var(--gray); font-size: 13px;">Chat foydalanuvchilari</div>
                    <div style="font-size: 28px; font-weight: 700; color: #f093fb; margin-top: 5px;">${this.escapeHtml(totalChats)}</div>
                </div>
                <div>
                    <div style="color: var(--gray); font-size: 13px;">Yuklab olish</div>
                    <div style="font-size: 28px; font-weight: 700; color: #ffd200; margin-top: 5px;">
                        ${this.escapeHtml(((Object.keys(localStorage).length * 2 / 1024).toFixed(1) + 'KB'))}
                    </div>
                </div>
            </div>
        `;
    },

    showTab(tabName) {
        this.currentTab = tabName;

        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');

        ['usersTab', 'logsTab', 'chatsTab', 'settingsTab'].forEach(tab => {
            const element = $(tab);
            if (element) element.classList.add('hidden');
        });

        const selectedTab = $(`${tabName}Tab`);
        if (selectedTab) selectedTab.classList.remove('hidden');

        switch (tabName) {
            case 'users':
                this.loadUsers();
                break;
            case 'logs':
                this.loadLogs();
                break;
            case 'chats':
                this.loadChats();
                break;
            case 'settings':
                this.loadSettings();
                break;
        }
    },

    loadUsers() {
        const users = Storage.load('users', {});
        const logs = Storage.load('logs', []);
        const container = $('usersContainer');

        if (!container) return;

        let html = '';

        if (Object.keys(users).length === 0) {
            html = '<div style="text-align: center; padding: 50px; color: var(--gray);">👥 Hozircha foydalanuvchilar yo\'q</div>';
        } else {
            // Controls: select-all + bulk actions
            html += `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; gap:10px;">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <input type="checkbox" id="selectAllUsers">
                        <label for="selectAllUsers" style="font-size:13px; color:var(--gray);">Barchasini tanlash</label>
                    </div>
                    <div>
                        <button data-action="bulkBlock" class="btn-danger" style="padding:8px 12px; font-size:13px; margin-right:8px;">🔒 Tanlanganlarni bloklash</button>
                        <button data-action="bulkDelete" class="btn-danger" style="padding:8px 12px; font-size:13px; background:#f5576c;">🗑️ Tanlanganlarni o'chirish</button>
                    </div>
                </div>
            `;

            for (const [username, userData] of Object.entries(users)) {
                const userLogs = logs.filter(log => log.user === username);
                const conversions = userLogs.filter(log => log.type === 'convert').length;
                const messages = userLogs.filter(log => log.type === 'message').length;
                const lastLogin = new Date(userData.lastLogin).toLocaleString('uz-UZ');

                const statusText = userData.blocked ? '🔴 Bloklangan' : '🟢 Faol';
                const escName = this.escapeHtml(username);
                const escNameJs = this.escapeJs(username);
                const escLastLogin = this.escapeHtml(lastLogin);
                const escConversions = this.escapeHtml(conversions);
                const escMessages = this.escapeHtml(messages);
                const escTotalLogins = this.escapeHtml(userData.totalLogins || 1);

                const encodedUser = encodeURIComponent(username);
                const actionBtn = userData.blocked ?
                    `<button data-action="unblock" data-user="${encodedUser}" class="btn-primary" style="padding: 8px 16px; font-size: 13px;">Blokdan chiqarish</button>` :
                    `<button data-action="block" data-user="${encodedUser}" class="btn-danger" style="padding: 8px 16px; font-size: 13px;">Bloklash</button>`;

                html += `
                    <div class="user-card" style="display:flex; gap:12px; align-items:flex-start;">
                        <div style="width:32px; margin-top:6px;">
                            <input type="checkbox" class="user-select-checkbox" data-username="${encodedUser}">
                        </div>
                        <div style="flex:1;">
                            <div style="display: flex; justify-content: space-between; align-items: start; gap: 20px;">
                                <div style="flex: 1;">
                                    <h3 style="margin-bottom: 10px; font-size: 20px;">👤 ${escName}</h3>
                                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin: 15px 0;">
                                        <div>
                                            <div style="color: var(--gray); font-size: 12px;">Status</div>
                                            <div style="font-weight: 600; margin-top: 3px;">${this.escapeHtml(statusText)}</div>
                                        </div>
                                        <div>
                                            <div style="color: var(--gray); font-size: 12px;">Oxirgi kirish</div>
                                            <div style="font-weight: 600; margin-top: 3px; font-size: 13px;">${escLastLogin}</div>
                                        </div>
                                        <div>
                                            <div style="color: var(--gray); font-size: 12px;">Konversiyalar</div>
                                            <div style="font-weight: 600; margin-top: 3px; color: #667eea;">${escConversions}</div>
                                        </div>
                                        <div>
                                            <div style="color: var(--gray); font-size: 12px;">Xabarlar</div>
                                            <div style="font-weight: 600; margin-top: 3px; color: #4facfe;">${escMessages}</div>
                                        </div>
                                        <div>
                                            <div style="color: var(--gray); font-size: 12px;">Jami kirishlar</div>
                                            <div style="font-weight: 600; margin-top: 3px; color: #00ff64;">${escTotalLogins}</div>
                                        </div>
                                    </div>
                                </div>
                                <div style="display: flex; flex-direction: column; gap: 10px;">
                                    ${actionBtn}
                                    <button data-action="viewStats" data-user="${encodedUser}" class="btn-primary" style="padding: 8px 16px; font-size: 13px;">📊 Statistika</button>
                                    <button data-action="deleteUser" data-user="${encodedUser}" class="btn-danger" style="padding: 8px 16px; font-size: 13px;">🗑️ O'chirish</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }
        }

        container.innerHTML = html;
    },

    searchUsers() {
        const searchTerm = $('userSearch').value.toLowerCase();
        const users = Storage.load('users', {});

        if (!searchTerm) {
            this.loadUsers();
            return;
        }

        const filtered = Object.entries(users).filter(([username]) => 
            username.toLowerCase().includes(searchTerm)
        );

        if (filtered.length === 0) {
            $('usersContainer').innerHTML = '<div style="text-align: center; padding: 50px; color: var(--gray);">🔍 Foydalanuvchi topilmadi</div>';
        } else {
            this.loadUsers();
        }
    },

    blockUser(username) {
        if (!confirm(`${username} ni bloklaysizmi?`)) return;

        const users = Storage.load('users', {});
        if (users[username]) {
            users[username].blocked = true;
            Storage.save('users', users);
            
            Utils.log('admin', `User bloklandi: ${username}`, 'admin');
            Utils.notify(`${username} bloklandi!`, 'success');
            
            this.loadUsers();
            this.loadDashboard();
        }
    },

    unblockUser(username) {
        if (!confirm(`${username} ni blokdan chiqarasizmi?`)) return;

        const users = Storage.load('users', {});
        if (users[username]) {
            users[username].blocked = false;
            Storage.save('users', users);
            
            Utils.log('admin', `User blokdan chiqarildi: ${username}`, 'admin');
            Utils.notify(`${username} blokdan chiqarildi!`, 'success');
            
            this.loadUsers();
            this.loadDashboard();
        }
    },

    deleteUser(username) {
        if (!confirm(`${username} ni o'chirasizmi? Bu amalni qaytarib bo'lmaydi!`)) return;

        const users = Storage.load('users', {});
        if (users[username]) {
            delete users[username];
            Storage.save('users', users);
            
            Storage.remove(`stats_${username}`);
            Storage.remove(`chat_${username}`);
            
            Utils.log('admin', `User o'chirildi: ${username}`, 'admin');
            Utils.notify(`${username} o'chirildi!`, 'success');
            
            this.loadUsers();
            this.loadDashboard();
        }
    },

    // Read selected checkboxes from usersContainer
    getSelectedUsersFromUsersContainer() {
        const container = $('usersContainer');
        if (!container) return [];
        const checked = container.querySelectorAll('.user-select-checkbox:checked');
        return Array.from(checked).map(cb => decodeURIComponent(cb.dataset.username));
    },

    // Bulk block selected users
    bulkBlockSelected() {
        const selected = this.getSelectedUsersFromUsersContainer();
        if (!selected || selected.length === 0) {
            Utils.notify('Hech kim tanlanmadi', 'error');
            return;
        }

        if (!confirm(`Tanlangan ${selected.length} foydalanuvchini bloklashni xohlaysizmi?`)) return;

        const users = Storage.load('users', {});
        selected.forEach(username => {
            if (users[username]) {
                users[username].blocked = true;
                Utils.log('admin', `User bloklandi (bulk): ${username}`, 'admin');
            }
        });
        Storage.save('users', users);

        Utils.notify(`${selected.length} foydalanuvchi bloklandi!`, 'success');
        this.loadUsers();
        this.loadDashboard();
    },

    // Bulk delete selected users
    bulkDeleteSelected() {
        const selected = this.getSelectedUsersFromUsersContainer();
        if (!selected || selected.length === 0) {
            Utils.notify('Hech kim tanlanmadi', 'error');
            return;
        }

        const confirmation = prompt(`DIQQAT! Tanlangan ${selected.length} foydalanuvchini o'chirasiz. Davom etish uchun "DELETE" deb yozing:`);
        if (confirmation !== 'DELETE') {
            Utils.notify('Bekor qilindi', 'error');
            return;
        }

        const users = Storage.load('users', {});
        selected.forEach(username => {
            if (users[username]) {
                delete users[username];
            }
            Storage.remove(`stats_${username}`);
            Storage.remove(`chat_${username}`);
            Utils.log('admin', `User o'chirildi (bulk): ${username}`, 'admin');
        });
        Storage.save('users', users);

        Utils.notify(`${selected.length} foydalanuvchi o'chirildi!`, 'success');
        this.loadUsers();
        this.loadDashboard();
    },

    viewUserStats(username) {
        const stats = Storage.load(`stats_${username}`, { files: 0, converts: 0, messages: 0 });
        const logs = Storage.load('logs', []).filter(log => log.user === username);

        alert(`📊 ${username} Statistikasi:\n\n` +
              `📁 Fayllar: ${stats.files}\n` +
              `🔄 Konvertlar: ${stats.converts}\n` +
              `💬 Xabarlar: ${stats.messages}\n` +
              `📋 Jami harakatlar: ${logs.length}`);
    },

    loadLogs() {
        const logs = Storage.load('logs', []);
        const container = $('logContainer');

        if (!container) return;

        if (logs.length === 0) {
            container.innerHTML = '<div style="text-align: center; padding: 50px; color: var(--gray);">📋 Hozircha loglar yo\'q</div>';
            return;
        }

        const sortedLogs = logs.slice().reverse();
        
        let html = '';
        sortedLogs.slice(0, 200).forEach(log => {
            const typeIcons = {
                'login': '🔐',
                'logout': '🚪',
                'convert': '🔄',
                'file': '📁',
                'message': '💬',
                'admin': '🛡️',
                'error': '❌',
                'chat': '💬'
            };

            const icon = typeIcons[log.type] || '📝';
            const escUser = this.escapeHtml(log.user);
            const escAction = this.escapeHtml(log.action);
            const escTime = this.escapeHtml(log.time);
            const escType = this.escapeHtml(log.type);

            html += `
                <div class="log-item">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 20px;">
                        <div style="display: flex; gap: 15px; align-items: center; flex: 1;">
                            <div style="font-size: 28px;">${icon}</div>
                            <div style="flex: 1;">
                                <div style="font-weight: 600; margin-bottom: 5px;">
                                    <span style="color: #667eea;">${escUser}</span> - ${escAction}
                                </div>
                                <div style="color: var(--gray); font-size: 13px;">${escTime}</div>
                            </div>
                        </div>
                        <div style="padding: 5px 12px; background: rgba(102, 126, 234, 0.1); border-radius: 6px; font-size: 12px; color: #667eea;">
                            ${escType}
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    },

    filterLogs() {
        const filter = $('logFilter').value;
        const logs = Storage.load('logs', []);

        let filtered = logs;
        if (filter !== 'all') {
            filtered = logs.filter(log => log.type === filter);
        }

        this.loadLogs();
    },

    clearLogs() {
        if (!confirm('Barcha loglarni o\'chirasizmi?')) return;

        Storage.save('logs', []);
        Utils.notify('Loglar tozalandi!', 'success');
        this.loadLogs();
        this.loadDashboard();
    },

    loadChats() {
        const chats = Storage.load('adminChats', {});
        const usersList = $('chatUsersList');
        const messagesArea = $('chatMessagesArea');

        if (!usersList || !messagesArea) return;

        if (Object.keys(chats).length === 0) {
            usersList.innerHTML = '<div style="text-align: center; padding: 30px; color: var(--gray);">💬 Chat yo\'q</div>';
            return;
        }

        let html = '';
        for (const [username, chatData] of Object.entries(chats)) {
            const unread = chatData.unread || 0;
            const lastMsg = chatData.messages[chatData.messages.length - 1];
            const isActive = this.selectedChatUser === username;

            const escUsername = this.escapeHtml(username);
            const escUsernameJs = this.escapeJs(username);
            const escUnread = this.escapeHtml(unread);
            const lastPreview = lastMsg ? String(lastMsg.text || '').substring(0, 30) + '...' : 'Xabar yo\'q';
            const escPreview = this.escapeHtml(lastPreview);

            const encodedUser = encodeURIComponent(username);
            html += `
                <div class="chat-user-item ${isActive ? 'active' : ''}" data-action="selectChat" data-user="${encodedUser}">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 5px;">
                        <strong>${escUsername}</strong>
                        ${unread > 0 ? `<span class="badge">${escUnread}</span>` : ''}
                    </div>
                    <div style="font-size: 13px; color: var(--gray); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                        ${escPreview}
                    </div>
                </div>
            `;
        }

        usersList.innerHTML = html;

        if (this.selectedChatUser) {
            this.loadChatMessages(this.selectedChatUser);
        }
    },

    selectChat(username) {
        this.selectedChatUser = username;
        this.loadChats();
        
        const chats = Storage.load('adminChats', {});
        if (chats[username]) {
            chats[username].unread = 0;
            Storage.save('adminChats', chats);
            this.loadDashboard();
        }
    },

    loadChatMessages(username) {
        const messagesArea = $('chatMessagesArea');
        if (!messagesArea) return;

        const chats = Storage.load('adminChats', {});
        const chatData = chats[username];

        if (!chatData || chatData.messages.length === 0) {
            messagesArea.innerHTML = `
                <div class="empty-chat">
                    <svg viewBox="0 0 24 24" width="60" height="60">
                        <path fill="currentColor" d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                    </svg>
                    <p>Xabarlar yo'q</p>
                </div>
            `;
            return;
        }

        let html = '<div class="chat-messages">';
        chatData.messages.forEach(msg => {
            const escFrom = this.escapeHtml(msg.from);
            const escText = this.escapeHtml(msg.text);
            const escTime = this.escapeHtml(msg.time);

            html += `
                <div class="chat-message ${escFrom}">
                    <div>${escText}</div>
                    <div style="font-size: 11px; opacity: 0.7; margin-top: 5px;">${escTime}</div>
                </div>
            `;
        });
        html += '</div>';

        html += `
            <div class="admin-chat-input">
                <input type="text" id="adminMessageInput" placeholder="Javob yozing...">
                <button data-action="sendAdmin" class="btn-send">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                        <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                    </svg>
                </button>
            </div>
        `;

        messagesArea.innerHTML = html;

        const chatMessages = messagesArea.querySelector('.chat-messages');
        if (chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    },

    sendAdminMessage() {
        const input = $('adminMessageInput');
        if (!input || !this.selectedChatUser) return;

        const message = input.value.trim();
        if (!message) return;

        const chats = Storage.load('adminChats', {});
        const time = new Date().toLocaleString('uz-UZ', {
            hour: '2-digit',
            minute: '2-digit',
            day: '2-digit',
            month: '2-digit'
        });

        chats[this.selectedChatUser].messages.push({
            from: 'admin',
            text: message,
            time: time,
            timestamp: new Date().toISOString(),
            read: false
        });

        Storage.save('adminChats', chats);

        input.value = '';
        this.loadChatMessages(this.selectedChatUser);
        this.loadChats();

        Utils.log('admin', `${this.selectedChatUser} ga javob: ${message.substring(0, 30)}...`, 'admin');
        Utils.notify('Xabar yuborildi!', 'success');
    },

    loadSettings() {
        this.loadSystemStats();
    },

    exportData() {
        const data = {
            users: Storage.load('users', {}),
            logs: Storage.load('logs', []),
            chats: Storage.load('adminChats', {}),
            exported: new Date().toISOString(),
            version: '2.0'
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai-converter-backup-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);

        Utils.log('admin', 'Ma\'lumotlar eksport qilindi', 'admin');
        Utils.notify('Ma\'lumotlar yuklab olindi!', 'success');
    },

    clearAllData() {
        const confirmation = prompt('DIQQAT! Barcha ma\'lumotlar o\'chadi. Davom etish uchun "DELETE" deb yozing:');
        
        if (confirmation === 'DELETE') {
            Storage.clearAll();
            Utils.notify('Barcha ma\'lumotlar o\'chirildi!', 'success');
            
            setTimeout(() => {
                location.reload();
            }, 1500);
        } else {
            Utils.notify('Bekor qilindi', 'error');
        }
    },

    refreshAll() {
        this.loadDashboard();
        
        switch (this.currentTab) {
            case 'users':
                this.loadUsers();
                break;
            case 'logs':
                this.loadLogs();
                break;
            case 'chats':
                this.loadChats();
                break;
            case 'settings':
                this.loadSettings();
                break;
        }

        Utils.notify('Yangilandi!', 'success');
    },

    startAutoRefresh() {
        this.refreshInterval = setInterval(() => {
            this.loadDashboard();
            if (this.currentTab === 'chats') {
                this.loadChats();
            }
        }, 30000);
    },

    stopAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
    }
};

window.addEventListener('DOMContentLoaded', () => {
    // Admin will be initialized on login
});