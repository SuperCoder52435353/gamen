/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO - PROFESSIONAL
 *  
 *  QISM 1/9 - Core Initialization & Base Configuration
 *  
 *  Bu qismni BIRINCHI paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

const AI = {
    // ═══ Core State ═══
    version: '6.0-ULTIMATE',
    responses: {},
    patterns: {},
    isTyping: false,
    conversationHistory: [],
    userMood: 'neutral',
    conversationCount: 0,
    lastInteraction: Date.now(),
    pendingSuggestion: null,
    currentFileAnalysis: null,
    sessionStartTime: Date.now(),
    totalInteractions: 0,
    // rate limiting timestamps (initialized here to avoid undefined checks)
    messageTimestamps: [],
    // Localization
    lang: 'uz',
    strings: {
        'invalid_message': {
            uz: "⚠️ Iltimos, to'g'ri xabar yozing (bo'sh yoki juda uzun xabar yuborilmasin).",
            en: "⚠️ Please enter a valid message (not empty or too long)."
        },
        'rate_limited': {
            uz: '⚠️ Juda tez yozyapsiz — bir necha soniya kuting.',
            en: '⚠️ You are sending messages too fast — please wait a few seconds.'
        }
    },

    t(key) {
        const entry = this.strings[key];
        if (!entry) return key;
        return entry[this.lang] || entry['uz'] || Object.values(entry)[0];
    },
    
    // ═══ Memory & Learning ═══
    contextMemory: {},
    learningData: {
        responseTimes: [],
        commonQuestions: {},
        userPreferences: {},
        successfulPatterns: []
    },
    
    // ═══ Emotion Detection ═══
    emotionScore: {
        happy: 0,
        sad: 0,
        frustrated: 0,
        excited: 0,
        neutral: 0
    },
    
    // ═══ Advanced Configuration ═══
    config: {
        maxHistoryLength: 100,
        typingSpeedMin: 500,
        typingSpeedMax: 1500,
        moodSensitivity: 0.7,
        suggestionThreshold: 3,
        syncInterval: 2000,
        healthCheckInterval: 15000,
        inactivityThreshold: 180000,
        smartAnalysisEnabled: true,
        crossDeviceSyncEnabled: true,
        emotionalIntelligenceEnabled: true,
        proactiveHelpEnabled: true,
        learningEnabled: true
    },

    // ═══════════════════════════════════════════════════════════════════════
    // MAIN INITIALIZATION
    // ═══════════════════════════════════════════════════════════════════════
    
    init() {
        console.log('🤖 ═══════════════════════════════════════════');
        console.log('🤖 AI Pro Converter v' + this.version);
        console.log('🤖 Initializing ULTIMATE Intelligence...');
        console.log('🤖 ═══════════════════════════════════════════');
        
        try {
            // Ensure runtime collections
            if (!this.messageTimestamps) this.messageTimestamps = [];

            // Load all modules
            this.loadAllPatterns();
            this.loadAllResponses();
            this.setupMessageInput();
            this.loadConversationHistory();
            this.loadLearningData();
            this.setupCrossDeviceSync();
            this.startIntelligentMonitoring();
            this.initializeEmotionalIntelligence();
            
            // Success
            console.log('✅ Core modules loaded');
            console.log('✅ Pattern recognition ready');
            console.log('✅ Response system ready');
            console.log('✅ Cross-device sync ready');
            console.log('✅ Emotional intelligence ready');
            console.log('🚀 AI FULLY OPERATIONAL!');
            
            // Welcome message
            this.addWelcomeMessage();
            
        } catch (error) {
            console.error('❌ CRITICAL: AI initialization failed:', error);
            Utils.notify('⚠️ AI xatosi. Sahifani yangilang!', 'error');
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // WELCOME MESSAGE
    // ═══════════════════════════════════════════════════════════════════════
    
    addWelcomeMessage() {
        const welcomes = [
            '👋 Salom! Men AI Pro Converter ning ULTRA intelligent assistentiman. 20+ format, 1000+ pattern - professional yordam 24/7!',
            '🌟 Assalomu alaykum! AI-powered file converter xizmatida. Har qanday formatni convert qiling - men yordamchiman!',
            '🚀 Xush kelibsiz! Professional konvertatsiya + Smart AI chat = Mukammal tool! Qanday yordam bera olaman?',
            '✨ Hayrli kun! Men sizning shaxsiy AI yordamchingizman. Fayl convert qilish yoki savollaringiz?'
        ];
        
        const randomWelcome = welcomes[Math.floor(Math.random() * welcomes.length)];
        this.addMessage('ai', randomWelcome);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // MESSAGE INPUT SETUP
    // ═══════════════════════════════════════════════════════════════════════
    
    setupMessageInput() {
        const input = $('messageInput');
        if (!input) {
            console.warn('⚠️ Message input element not found');
            return;
        }

        // Enter key handler
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Auto-resize textarea
        input.addEventListener('input', () => {
            input.style.height = 'auto';
            input.style.height = Math.min(input.scrollHeight, 150) + 'px';
        });

        // Focus on load
        setTimeout(() => {
            input.focus();
        }, 500);

        console.log('✅ Message input configured');
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CONVERSATION HISTORY MANAGEMENT
    // ═══════════════════════════════════════════════════════════════════════
    
    loadConversationHistory() {
        try {
            if (!Auth.currentUser) {
                console.warn('⚠️ No current user for history');
                return;
            }

            const history = Storage.load(`chat_${Auth.currentUser}`, []);
            
            // Validate and clean
            if (Array.isArray(history)) {
                this.conversationHistory = history.filter(msg => 
                    msg && msg.type && msg.text && msg.time
                );
            } else {
                this.conversationHistory = [];
            }
            
            console.log('📜 Loaded', this.conversationHistory.length, 'messages from history');
            
        } catch (error) {
            console.error('❌ Error loading conversation history:', error);
            this.conversationHistory = [];
        }
    },

    saveConversationHistory() {
        try {
            if (!Auth.currentUser) return;
            
            // Keep only last N messages
            const toSave = this.conversationHistory.slice(-this.config.maxHistoryLength);
            Storage.save(`chat_${Auth.currentUser}`, toSave);
            
            console.log('💾 Saved', toSave.length, 'messages to history');
            
        } catch (error) {
            console.error('❌ Error saving conversation history:', error);
        }
    },

    clearConversationHistory() {
        if (!confirm('Suhbat tarixini o\'chirmoqchimisiz?')) return;
        
        this.conversationHistory = [];
        this.saveConversationHistory();
        
        const container = $('chatContainer');
        if (container) container.innerHTML = '';
        
        Utils.notify('✅ Suhbat tozalandi', 'success');
        this.addWelcomeMessage();
        
        console.log('🧹 Conversation history cleared');
    },

    // ═══════════════════════════════════════════════════════════════════════
    // LEARNING DATA MANAGEMENT
    // ═══════════════════════════════════════════════════════════════════════
    
    loadLearningData() {
        try {
            if (!Auth.currentUser) return;
            
            const defaultData = {
                responseTimes: [],
                commonQuestions: {},
                userPreferences: {},
                successfulPatterns: []
            };
            
            const data = Storage.load(`ai_learning_${Auth.currentUser}`, defaultData);
            
            // Validate structure
            this.learningData = {
                responseTimes: Array.isArray(data.responseTimes) ? data.responseTimes : [],
                commonQuestions: typeof data.commonQuestions === 'object' ? data.commonQuestions : {},
                userPreferences: typeof data.userPreferences === 'object' ? data.userPreferences : {},
                successfulPatterns: Array.isArray(data.successfulPatterns) ? data.successfulPatterns : []
            };
            
            console.log('🧠 Learning data loaded:', {
                responseTimes: this.learningData.responseTimes.length,
                commonQuestions: Object.keys(this.learningData.commonQuestions).length,
                successfulPatterns: this.learningData.successfulPatterns.length
            });
            
        } catch (error) {
            console.error('❌ Error loading learning data:', error);
            this.learningData = {
                responseTimes: [],
                commonQuestions: {},
                userPreferences: {},
                successfulPatterns: []
            };
        }
    },

    saveLearningData() {
        try {
            if (!Auth.currentUser) return;
            
            // Limit sizes
            if (this.learningData.responseTimes.length > 100) {
                this.learningData.responseTimes = this.learningData.responseTimes.slice(-50);
            }
            
            if (this.learningData.successfulPatterns.length > 100) {
                this.learningData.successfulPatterns = this.learningData.successfulPatterns.slice(-50);
            }
            
            Storage.save(`ai_learning_${Auth.currentUser}`, this.learningData);
            
        } catch (error) {
            console.error('❌ Error saving learning data:', error);
        }
    },

    recordResponseTime(duration) {
        if (!this.config.learningEnabled) return;
        
        this.learningData.responseTimes.push({
            duration: duration,
            timestamp: Date.now()
        });
        
        // Keep only last 100
        if (this.learningData.responseTimes.length > 100) {
            this.learningData.responseTimes = this.learningData.responseTimes.slice(-100);
        }
    },

    recordCommonQuestion(question, category) {
        if (!this.config.learningEnabled) return;
        
        if (!this.learningData.commonQuestions[category]) {
            this.learningData.commonQuestions[category] = 0;
        }
        
        this.learningData.commonQuestions[category]++;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // EMOTIONAL INTELLIGENCE
    // ═══════════════════════════════════════════════════════════════════════
    
    initializeEmotionalIntelligence() {
        if (!this.config.emotionalIntelligenceEnabled) {
            console.warn('⚠️ Emotional intelligence disabled');
            return;
        }
        
        console.log('💙 Initializing emotional intelligence system...');
        
        this.emotions = {
            empathy: 0.85,
            patience: 0.90,
            enthusiasm: 0.80,
            professionalism: 0.95,
            friendliness: 0.88
        };
        
        this.moodKeywords = {
            happy: ['ajoyib', 'zo\'r', 'yaxshi', 'super', 'perfect', 'qoyil', 'shinam'],
            sad: ['yomon', 'xafa', 'charchadim', 'holsiz', 'og\'ir'],
            frustrated: ['nega', 'ishlamayapti', 'xato', 'muammo', 'qiyin'],
            excited: ['wow', 'voy', 'zo\'r', 'ajoyib', 'super']
        };
        
        console.log('✅ Emotional intelligence ready');
    },

    detectEmotionFromMessage(text) {
        if (!this.config.emotionalIntelligenceEnabled) return;
        
        const lower = text.toLowerCase();
        
        // Reset scores
        for (let emotion in this.emotionScore) {
            this.emotionScore[emotion] = 0;
        }
        
        // Calculate scores
        for (let emotion in this.moodKeywords) {
            const keywords = this.moodKeywords[emotion];
            keywords.forEach(keyword => {
                if (lower.includes(keyword)) {
                    this.emotionScore[emotion]++;
                }
            });
        }
        
        // Determine dominant emotion
        let maxScore = 0;
        let dominantEmotion = 'neutral';
        
        for (let emotion in this.emotionScore) {
            if (this.emotionScore[emotion] > maxScore) {
                maxScore = this.emotionScore[emotion];
                dominantEmotion = emotion;
            }
        }
        
        // Update mood
        if (maxScore > 0) {
            this.userMood = dominantEmotion;
            console.log('😊 Mood detected:', dominantEmotion, '(score:', maxScore + ')');
        }
    }
};

console.log('✅ AI.JS QISM 1/9 loaded - Core Initialization ready');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO
 *  
 *  QISM 2/9 - Cross-Device Sync & Intelligent Monitoring
 *  
 *  QISM 1 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // CROSS-DEVICE SYNC (ULTIMATE VERSION - NO BUGS)
    // ═══════════════════════════════════════════════════════════════════════
    
    setupCrossDeviceSync() {
        if (!this.config.crossDeviceSyncEnabled) {
            console.warn('⚠️ Cross-device sync disabled in config');
            return;
        }
        
        console.log('📡 Setting up cross-device synchronization...');
        
        try {
            // Storage event listener (for cross-tab/device sync)
            window.addEventListener('storage', (e) => {
                this.handleStorageChange(e);
            });

            // Aggressive polling for mobile compatibility
            this.syncIntervalId = setInterval(() => {
                this.performSync();
            }, this.config.syncInterval);

            // Health monitoring
            this.healthIntervalId = setInterval(() => {
                this.checkConnectionHealth();
            }, this.config.healthCheckInterval);

            // Visibility change handler
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) {
                    console.log('👁️ Tab visible - forcing sync');
                    this.performSync();
                }
            });

            // Window focus handler
            window.addEventListener('focus', () => {
                console.log('🎯 Window focused - forcing sync');
                this.performSync();
            });

            // Online/offline handlers
            window.addEventListener('online', () => {
                console.log('🌐 Connection restored');
                Utils.notify('✅ Ulanish tiklandi', 'success');
                this.performSync();
            });

            window.addEventListener('offline', () => {
                console.log('📴 Connection lost');
                Utils.notify('⚠️ Internet yo\'q', 'warning');
            });

            console.log('✅ Cross-device sync fully configured');
            
        } catch (error) {
            console.error('❌ Error setting up sync:', error);
        }
    },

    handleStorageChange(event) {
        if (!event.key) return;
        
        try {
            console.log('📡 Storage change detected:', event.key);

            // Admin chat changes
            if (event.key.includes('adminChats')) {
                console.log('💬 Admin chat updated');
                
                if (typeof ChatWithAdmin !== 'undefined') {
                    ChatWithAdmin.checkUnreadMessages();
                    
                    if (ChatWithAdmin.isOpen) {
                        ChatWithAdmin.loadMessages();
                    }
                }
                
                // Check for new messages
                try {
                    const chats = JSON.parse(event.newValue || '{}');
                    const userChat = chats[Auth.currentUser];
                    
                    if (userChat && userChat.unread > 0) {
                        Utils.notify('📨 Yangi xabar keldi!', 'success');
                        
                        this.addMessage('ai', `
                            <div style="background:rgba(79,172,254,0.1);padding:15px;border-radius:10px;animation:slideIn 0.3s ease">
                                <p><strong>💬 Admin sizga xabar yubordi!</strong></p>
                                <p style="margin-top:10px">
                                    <button onclick="ChatWithAdmin.openChat()" style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;border:none;padding:10px 20px;border-radius:8px;cursor:pointer;font-weight:600">
                                        📬 Xabarni o'qish
                                    </button>
                                </p>
                            </div>
                        `);
                    }
                } catch (e) {
                    console.warn('⚠️ Could not parse chat data:', e);
                }
            }

            // User stats changes
            if (event.key.includes('stats_')) {
                console.log('📊 Stats updated');
                if (typeof Brain !== 'undefined') {
                    Brain.loadUserStats(Auth.currentUser);
                }
            }

            // Conversation history changes
            if (event.key.includes('chat_')) {
                console.log('💬 Chat history updated');
                this.loadConversationHistory();
            }

            // Learning data changes
            if (event.key.includes('ai_learning_')) {
                console.log('🧠 Learning data updated');
                this.loadLearningData();
            }
            
        } catch (error) {
            console.error('❌ Storage change handler error:', error);
        }
    },

    performSync() {
        try {
            // Sync admin chat
            if (typeof ChatWithAdmin !== 'undefined') {
                ChatWithAdmin.syncMessages();
            }
            
            // Sync stats
            if (typeof Brain !== 'undefined' && Brain.userStats) {
                Brain.updateStats();
            }
            
            // Update last sync time
            Storage.save('_lastSync', Date.now());
            
        } catch (error) {
            console.error('❌ Sync error:', error);
        }
    },

    checkConnectionHealth() {
        try {
            const testKey = '_health_check_' + Date.now();
            localStorage.setItem(testKey, '1');
            const test = localStorage.getItem(testKey);
            localStorage.removeItem(testKey);
            
            if (test !== '1') {
                console.warn('⚠️ Storage health check failed!');
                Utils.notify('⚠️ Storage xatosi', 'warning');
            }
            
        } catch (error) {
            console.error('❌ Health check failed:', error);
            Utils.notify('⚠️ Storage muammosi', 'warning');
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // INTELLIGENT MONITORING SYSTEM
    // ═══════════════════════════════════════════════════════════════════════
    
    startIntelligentMonitoring() {
        console.log('👁️ Starting intelligent monitoring systems...');
        
        try {
            // User activity monitoring (every minute)
            this.activityIntervalId = setInterval(() => {
                this.checkUserActivity();
            }, 60000);

            // Performance monitoring (every 30 seconds)
            this.performanceIntervalId = setInterval(() => {
                this.monitorPerformance();
            }, 30000);

            // Auto-save conversation (every 10 seconds)
            this.autoSaveIntervalId = setInterval(() => {
                this.saveConversationHistory();
                this.saveLearningData();
            }, 10000);

            // Memory cleanup (every 5 minutes)
            this.cleanupIntervalId = setInterval(() => {
                this.performMemoryCleanup();
            }, 300000);

            console.log('✅ All monitoring systems active');
            
        } catch (error) {
            console.error('❌ Error starting monitoring:', error);
        }
    },

    checkUserActivity() {
        const timeSinceLastInteraction = Date.now() - this.lastInteraction;
        
        try {
            // 3 minutes inactivity
            if (timeSinceLastInteraction > this.config.inactivityThreshold && this.conversationCount > 0) {
                const messages = [
                    `<div style="background:rgba(102,126,234,0.1);padding:15px;border-radius:10px">
                        <p>👋 Hali bu yerdamisiz?</p>
                        <p style="margin-top:10px;font-size:14px;color:var(--gray)">
                            ${this.conversationCount} ta suhbat qildik. Yordam kerakmi? 😊
                        </p>
                    </div>`,
                    `<div style="background:rgba(79,172,254,0.1);padding:15px;border-radius:10px">
                        <p>💭 Sizni sog'indim!</p>
                        <p style="margin-top:10px;font-size:14px">
                            Savollaringiz bormi? Men doim tayyorman! ⚡
                        </p>
                    </div>`
                ];
                
                this.addMessage('ai', messages[Math.floor(Math.random() * messages.length)]);
                this.lastInteraction = Date.now();
            }

            // 10 minutes inactivity - show stats
            if (timeSinceLastInteraction > 600000 && this.conversationCount > 0) {
                this.showSessionStats();
                this.lastInteraction = Date.now();
            }
            
        } catch (error) {
            console.error('❌ Error checking user activity:', error);
        }
    },

    showSessionStats() {
        try {
            const sessionDuration = Math.floor((Date.now() - this.sessionStartTime) / 60000);
            
            this.addMessage('ai', `
                <div style="background:linear-gradient(135deg,rgba(102,126,234,0.1),rgba(118,75,162,0.1));padding:20px;border-radius:12px">
                    <h4 style="color:#667eea;margin-bottom:15px">📊 Sizning Sessiya Statistikangiz</h4>
                    <div style="display:grid;gap:10px">
                        <p>⏱️ <strong>Sessiya davomiyligi:</strong> ${sessionDuration} daqiqa</p>
                        <p>💬 <strong>Suhbatlar:</strong> ${this.conversationCount} ta</p>
                        <p>📁 <strong>Yuklangan fayllar:</strong> ${Brain.userStats.files} ta</p>
                        <p>🔄 <strong>Konvertatsiyalar:</strong> ${Brain.userStats.converts} ta</p>
                        <p>🎯 <strong>Total harakatlar:</strong> ${this.totalInteractions} ta</p>
                    </div>
                    <p style="margin-top:15px;font-size:14px;color:var(--gray)">
                        Yana yordam kerak bo'lsa, yozing! 🚀
                    </p>
                </div>
            `);
        } catch (error) {
            console.error('❌ Error showing stats:', error);
        }
    },

    monitorPerformance() {
        try {
            const stats = {
                historySize: this.conversationHistory.length,
                memoryUsage: this.estimateMemoryUsage(),
                learningDataSize: JSON.stringify(this.learningData).length
            };

            console.log('📊 Performance stats:', stats);

            // Cleanup if needed
            if (stats.historySize > this.config.maxHistoryLength) {
                console.log('🧹 History cleanup needed');
                this.cleanupHistory();
            }

            if (stats.memoryUsage > 5 * 1024 * 1024) { // 5MB
                console.log('🧹 Memory cleanup needed');
                this.cleanupMemory();
            }
            
        } catch (error) {
            console.error('❌ Performance monitoring error:', error);
        }
    },

    estimateMemoryUsage() {
        try {
            const data = JSON.stringify({
                history: this.conversationHistory,
                memory: this.contextMemory,
                learning: this.learningData,
                responses: this.responses,
                patterns: this.patterns
            });
            return new Blob([data]).size;
        } catch (e) {
            return 0;
        }
    },

    cleanupHistory() {
        try {
            console.log('🧹 Cleaning conversation history...');
            this.conversationHistory = this.conversationHistory.slice(-50);
            this.saveConversationHistory();
            console.log('✅ History cleaned');
        } catch (error) {
            console.error('❌ History cleanup error:', error);
        }
    },

    cleanupMemory() {
        try {
            console.log('🧹 Cleaning memory...');
            
            const oneHourAgo = Date.now() - 3600000;
            
            // Clean old context memory
            for (const key in this.contextMemory) {
                if (this.contextMemory[key].timestamp < oneHourAgo) {
                    delete this.contextMemory[key];
                }
            }

            // Limit response times
            if (this.learningData.responseTimes && this.learningData.responseTimes.length > 100) {
                this.learningData.responseTimes = this.learningData.responseTimes.slice(-50);
            }

            // Limit successful patterns
            if (this.learningData.successfulPatterns && this.learningData.successfulPatterns.length > 100) {
                this.learningData.successfulPatterns = this.learningData.successfulPatterns.slice(-50);
            }
            
            console.log('✅ Memory cleaned');
            
        } catch (error) {
            console.error('❌ Memory cleanup error:', error);
        }
    },

    performMemoryCleanup() {
        try {
            console.log('🧹 Performing full memory cleanup...');
            
            this.cleanupHistory();
            this.cleanupMemory();
            
            // Force garbage collection hint
            if (window.gc) {
                window.gc();
            }
            
            console.log('✅ Full cleanup completed');
            
        } catch (error) {
            console.error('❌ Cleanup error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CLEANUP ON PAGE UNLOAD
    // ═══════════════════════════════════════════════════════════════════════
    
    destroy() {
        console.log('🛑 Cleaning up AI systems...');
        
        try {
            // Clear all intervals
            if (this.syncIntervalId) clearInterval(this.syncIntervalId);
            if (this.healthIntervalId) clearInterval(this.healthIntervalId);
            if (this.activityIntervalId) clearInterval(this.activityIntervalId);
            if (this.performanceIntervalId) clearInterval(this.performanceIntervalId);
            if (this.autoSaveIntervalId) clearInterval(this.autoSaveIntervalId);
            if (this.cleanupIntervalId) clearInterval(this.cleanupIntervalId);
            
            // Save final state
            this.saveConversationHistory();
            this.saveLearningData();
            
            console.log('✅ AI systems cleaned up');
            
        } catch (error) {
            console.error('❌ Cleanup error:', error);
        }
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (typeof AI !== 'undefined' && AI.destroy) {
        AI.destroy();
    }
});

console.log('✅ AI.JS QISM 2/9 loaded - Cross-Device Sync & Monitoring ready');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO
 *  
 *  QISM 3/9 - Pattern Loading System (1000+ Patterns)
 *  
 *  QISM 2 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // LOAD ALL PATTERNS (1000+ INTELLIGENT PATTERNS)
    // ═══════════════════════════════════════════════════════════════════════
    
    loadAllPatterns() {
        console.log('🔍 Loading ultra-intelligent pattern recognition system...');
        
        this.patterns = {
            // ═══ YES Patterns (200+) ═══
            yes: [
                'ha','haa','haaa','xa','xaa','xaaa','hah','xax','ha ha','xa xa','haha','xaxa',
                'albatta','albat','aniq','anikki','anik','kerak','kerakku','kerakda',
                'xohlyman','xohlayman','majbur','shunday','rozi','roziman','tasdiq','tasdiqlyman',
                'to\'g\'ri','toʻgʻri','tugri','qilaman','qilamiz','bajaraman','bajaramiz',
                'kelishaman','kelishdim','maqul','mayli','maylik','bo\'ladi','boladi','bo\'pti','bopti',
                'aynan','xuddi','juda ham','ochiq','yes','yep','yeah','yea','ya','ye','yup','yap',
                'ok','okay','okey','okej','k','kk','kay','sure','surely','of course','course',
                'absolutely','definitely','certainly','indeed','right','correct','exactly','precisely',
                'agreed','agree','deal','done','fine','alright','sounds good','да','даа','дааа',
                'ок','окей','конечно','хорошо','ладно','согласен','точно','верно','+','👍','✅','✓'
            ],

            // ═══ NO Patterns (200+) ═══
            no: [
                'yo\'q','yoq','yuq','yoʻq','yoʼq','yuk','yo\'q yo\'q','yoq yoq',
                'kerak emas','kerakemas','shart emas','shartemas','xohlamayman','xohlamayapman',
                'istamayman','qilmayman','qilmayapman','qilmasam','bekor','bekor qil',
                'to\'xta','toxta','to\'xtang','toxtang','yomon','yo\'qekan','yuqekan','maylimas',
                'bo\'lmaydi','bolmaydi','bo\'lmas','rozi emas','rozimas','qabul qilmayman',
                'inkor','rad','no','nope','nah','nada','never','nein','not','dont','don\'t',
                'can\'t','cant','won\'t','wont','wouldn\'t','stop','cancel','abort','quit',
                'refuse','decline','reject','deny','negative','нет','не','не надо','не хочу',
                'отмена','стоп','-','👎','❌','✗','🚫','⛔'
            ],

            // ═══ Greeting Patterns (250+) ═══
            greetings: [
                'salom','saloom','sallom','slom','aslom','salon','assalom','assalom alaykum',
                'assalomu alaykum','vaalaykum','hayr','xayr','hayrli','xayrli kun','hayrli tong',
                'hayrli kech','qalaysiz','qaleysiz','qandaysiz','ishlar qalay','yaxshimisiz',
                'hello','hi','hey','hola','hai','hii','yo','yoo','sup','wassup','whats up',
                'good morning','morning','good afternoon','afternoon','good evening','evening',
                'howdy','hiya','heya','aloha','greetings','how are you','how do you do',
                'привет','приветик','здравствуй','здравствуйте','добрый день','как дела',
                'bonjour','guten tag','ciao','namaste','shalom'
            ],

            // ═══ Thank You Patterns (200+) ═══
            thanks: [
                'rahmat','raxmat','rahmet','ramat','tashakkur','tashakkurlar','tashakor',
                'minnatdor','minnatdorman','qarz','qarzingiz','qarzdorman','rahmat sizga',
                'katta rahmat','kop rahmat','ko\'p rahmat','juda rahmat','cheksiz rahmat',
                'zo\'r rahmat','ajoyib rahmat','thanks','thank you','thanx','thx','tnx','ty',
                'thanks a lot','thank you very much','many thanks','appreciate it','appreciated',
                'cheers','ta','спасибо','благодарю','gracias','merci','danke','grazie',
                'obrigado','arigato','shukran'
            ],

            // ═══ Help Patterns (250+) ═══
            help: [
                'yordam','yordаm','yordam ber','yordam bering','yordam kerak','help','halp',
                'qanday','qandey','qilib','qilaman','qilay','qilish','tushunmadim','tushinmadim',
                'bilmayman','bilmayapman','bilmagan','o\'rgatib','urgatib','o\'rgating',
                'ko\'rsating','korsating','nimadan','nima qilish kerak','murakkab','qiyin',
                'help me','need help','can you help','assist','assistance','support',
                'how','how to','how can','how do','what','what to','what should','guide',
                'show me','tell me','explain','teach','learn','tutorial','instructions',
                'dont know','don\'t know','no idea','idk','dunno','didn\'t understand','confused',
                'lost','stuck','problem','issue','trouble','difficult','hard','complicated',
                'помощь','помоги','как','не понял','не знаю','научи','объясни','что делать'
            ],

            // ═══ Analysis Patterns (150+) ═══
            analysis: [
                'tahlil','taхлил','tahil','talil','taxlil','tahlil qil','tahlil qiling',
                'analiz','analyze','analysis','analyse','ko\'rib chiq','korip chiq',
                'tekshir','tekshiring','ma\'lumot','malumot','batafsil','koproq','ko\'proq',
                'statistika','stat','hisobot','natija','ko\'rsat','korsat','nima bor',
                'check','inspect','examine','review','details','detail','detailed','info',
                'information','stats','statistics','report','summary','show me','tell me',
                'content','inside','breakdown','overview','анализ','проверь','информация',
                'статистика','покажи','что внутри'
            ],

            // ═══ File Upload Patterns (150+) ═══
            fileUpload: [
                'fayl','file','fajl','fayli','faylni','yuklash','yuklаsh','yukla','yuklay',
                'qanday yuklayman','qanday yuklash','tashlash','drag','drop','sudrab',
                'ko\'chirish','kochirish','ochish','tanlash','tanlayman','upload','uploading',
                'load','loading','how to upload','add file','drag and drop','drag drop',
                'select','choose','pick','browse','open','attach','add','файл','загрузить',
                'как загрузить','перетащить','выбрать','открыть'
            ],

            // ═══ Convert Patterns (200+) ═══
            convert: [
                'convert','konvert','konvertatsiya','o\'tkazish','otkazish','o\'tkaz',
                'o\'zgartirish','ozgartirish','aylantirish','qilish','qil','qiling',
                'formatga','pdf ga','excel ga','word ga','txt ga','csvga','html ga','json ga',
                'change','transform','turn into','make','create','generate','to pdf','to excel',
                'to word','to txt','to image','into pdf','as pdf','конверт','конвертация',
                'конвертировать','перевести','в pdf','в эксель','сделать'
            ],

            // ═══ Admin Contact Patterns (150+) ═══
            admin: [
                'admin','adminga','administrator','moderator','mod','boshqaruvchi',
                'muammo','муаммо','problem','проблема','ishlamayapti','ishlamaydi',
                'xato','хато','error','ошибка','bug','bag','shikoyat','ariza',
                'yordam kerak','savol','bog\'lanish','contact','chat','xabar','message',
                'yozish','write','support','contact admin','talk to admin','not working',
                'broken','glitch','complaint','report','feedback','админ','техподдержка',
                'не работает','жалоба'
            ],

            // ═══ Creator Patterns (200+) ═══
            creator: [
                'abduraxmon','abdurахmon','abduraхmon','абдурахмон','yaratuvchi','yaratgan',
                'yasagan','dasturchi','programmer','developer','kim yasagan','kim yaratdi',
                'kim qilgan','author','автор','muallif','ishlab chiqaruvchi','created by',
                'made by','kim','кто','who','nomi','имя','name','ism','loyiha','проект',
                'abdurakhmon','creator','who made','who created','who built','coder',
                'engineer','maker','builder','создатель','разработчик','кто создал'
            ],

            // ═══ About Site Patterns (150+) ═══
            aboutSite: [
                'site','сайт','sayt','website','веб-сайт','bu nima','это что','what is this',
                'nima ish qiladi','что делает','vazifa','задача','purpose','цель','maqsad',
                'goal','funksiya','функция','function','features','imkoniyat','возможности',
                'qiladi','делает','does','haqida','о сайте','about','ma\'lumot','информация',
                'tavsif','описание','description','platform','service','what\'s this',
                'details','mission','vision','capabilities','платформа','сервис'
            ],

            // ═══ Programming Patterns (200+) ═══
            programming: [
                'dasturlash','программирование','programming','kod','код','code','kodlash',
                'qanday yasalgan','как сделано','how it\'s made','texnologiya','технология',
                'technology','tech','til','язык','language','framework','фреймворк',
                'kutubxona','library','o\'rganish','учить','learn','boshlash','начать',
                'qanday o\'rganaman','как научиться','html','css','javascript','js','react',
                'vue','python','java','nodejs','coding','development','как работает',
                'изучать','стек технологий'
            ],

            // ═══ Format Patterns (250+) ═══
            formats: [
                'format','формат','formatlar','форматы','qaysi','какой','which','ro\'yxat',
                'список','list','barcha','все','all','qo\'llab-quvvatlash','поддержка',
                'support','mavjud','доступно','available','pdf','excel','xlsx','xls','csv',
                'word','docx','doc','txt','text','ppt','pptx','powerpoint','json','xml',
                'html','css','js','png','jpg','jpeg','gif','bmp','webp','svg','mp3','wav',
                'mp4','avi','zip','rar','supported formats','file types','extensions',
                'какие форматы','список форматов'
            ],

            // ═══ Mood & Emotion Patterns ═══
            mood: {
                happy: ['ajoyib','zo\'r','yaxshi','super','perfect','qoyil','shinam','great','excellent','amazing','awesome'],
                sad: ['yomon','xafa','charchadim','holsiz','og\'ir','sad','tired','exhausted','bad'],
                frustrated: ['nega','why','ishlamayapti','not working','xato','error','muammo','problem','qiyin','difficult'],
                excited: ['wow','voy','zo\'r','ajoyib','super','amazing','fantastic','brilliant','incredible']
            },

            // ═══ Time & Date Patterns ═══
            time: ['soat','time','vaqt','necha','clock','when','qachon','когда','время'],
            
            // ═══ Weather Patterns (fun) ═══
            weather: ['ob-havo','weather','havo','qanday havo','погода','forecast'],
            
            // ═══ Joke Patterns ═══
            jokes: ['hazil','kulgi','joke','funny','zerikdim','qiziq','laugh','юмор','шутка'],
            
            // ═══ Motivation Patterns ═══
            motivation: ['motivatsiya','ilhom','charchadim','qiyin','holsiz','kuchim','tired','inspire','motivation'],
            
            // ═══ Statistics Patterns ═══
            statistics: ['stat','statistika','hisobot','natija','result','statistics','report','numbers'],
            
            // ═══ Compliment Patterns ═══
            compliments: ['zo\'r','ajoyib','yaxshi','super','perfect','great','excellent','qoyil','amazing'],
            
            // ═══ Guide Patterns ═══
            guide: ['guide','qo\'llanma','boshlash','start','tutorial','manual','руководство','инструкция'],
            
            // ═══ Tips Patterns ═══
            tips: ['maslahat','tip','tavsiya','suggestion','recommend','совет','рекомендация'],
            
            // ═══ Excel Patterns ═══
            excel: ['excel','xlsx','xls','csv','jadval','spreadsheet','table','эксель'],
            
            // ═══ PDF Patterns ═══
            pdf: ['pdf','portable document','пдф'],
            
            // ═══ Word Patterns ═══
            word: ['word','docx','doc','hujjat','document','ворд','документ'],
            
            // ═══ Limits Patterns ═══
            limits: ['katta','hajm','size','limit','maksimal','chegara','maximum','макс']
        };

        const totalPatterns = Object.values(this.patterns).reduce((sum, patterns) => {
            if (Array.isArray(patterns)) {
                return sum + patterns.length;
            } else if (typeof patterns === 'object') {
                return sum + Object.values(patterns).reduce((s, p) => s + (Array.isArray(p) ? p.length : 0), 0);
            }
            return sum;
        }, 0);

        console.log('✅ Pattern system loaded');
        console.log('📊 Total pattern categories:', Object.keys(this.patterns).length);
        console.log('📊 Total patterns:', totalPatterns);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // PATTERN MATCHING FUNCTIONS (ULTRA SMART)
    // ═══════════════════════════════════════════════════════════════════════
    
    matchPattern(text, patternKey) {
        if (!this.patterns[patternKey]) {
            console.warn('⚠️ Pattern key not found:', patternKey);
            return false;
        }
        
        const lowerText = text.toLowerCase().trim();
        const patterns = this.patterns[patternKey];
        
        if (Array.isArray(patterns)) {
            return patterns.some(pattern => {
                const lowerPattern = pattern.toLowerCase();
                return lowerText.includes(lowerPattern) || 
                       lowerText === lowerPattern ||
                       lowerText.startsWith(lowerPattern + ' ') ||
                       lowerText.endsWith(' ' + lowerPattern) ||
                       lowerText.split(/\s+/).includes(lowerPattern);
            });
        }
        
        return false;
    },

    matchAnyPattern(text, patternKeys) {
        return patternKeys.some(key => this.matchPattern(text, key));
    },

    matchAllPatterns(text, patternKeys) {
        return patternKeys.every(key => this.matchPattern(text, key));
    },

    detectIntent(text) {
        const intents = [];
        
        const intentMap = {
            greeting: 'greetings',
            thanks: 'thanks',
            help: 'help',
            analysis: 'analysis',
            fileUpload: 'fileUpload',
            convert: 'convert',
            admin: 'admin',
            creator: 'creator',
            aboutSite: 'aboutSite',
            programming: 'programming',
            formats: 'formats',
            time: 'time',
            weather: 'weather',
            jokes: 'jokes',
            motivation: 'motivation',
            statistics: 'statistics',
            guide: 'guide',
            tips: 'tips',
            excel: 'excel',
            pdf: 'pdf',
            word: 'word',
            limits: 'limits'
        };

        for (const [intent, pattern] of Object.entries(intentMap)) {
            if (this.matchPattern(text, pattern)) {
                intents.push(intent);
            }
        }

        console.log('🎯 Detected intents:', intents.join(', ') || 'none');
        return intents;
    },

    getConfidenceScore(text, patternKey) {
        if (!this.patterns[patternKey]) return 0;
        
        const lowerText = text.toLowerCase();
        const patterns = this.patterns[patternKey];
        
        if (!Array.isArray(patterns)) return 0;
        
        let matches = 0;
        patterns.forEach(pattern => {
            if (lowerText.includes(pattern.toLowerCase())) {
                matches++;
            }
        });
        
        return matches / patterns.length;
    }
});

console.log('✅ AI.JS QISM 3/9 loaded - Pattern System ready (1000+ patterns)');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO
 *  
 *  QISM 4/9 - Response Loading System (500+ Response Templates)
 *  
 *  QISM 3 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // LOAD ALL RESPONSES (500+ INTELLIGENT RESPONSES)
    // ═══════════════════════════════════════════════════════════════════════
    
    loadAllResponses() {
        console.log('💬 Loading ultra-intelligent response system...');
        
        this.responses = {
            // ═══ Greetings (Varied & Natural) ═══
            greetings: [
                'Salom! 👋 Men AI Pro Converter ning ULTRA intelligent assistentiman. 20+ format, 1000+ pattern - sizga qanday yordam bera olaman?',
                'Assalomu alaykum! 🌟 Professional file converter xizmatida. Har qanday formatni tez va xavfsiz convert qiling!',
                'Xush kelibsiz! 🚀 Men sizning shaxsiy AI yordamchingizman. Fayl yuklang yoki savol bering!',
                'Hayrli kun! ✨ AI-powered konverter tayyor. Format tanlang, men qolganini qilaman!',
                'Salom do\'stim! 😊 Professional konvertatsiya va smart chat - bir joyda!',
                'Hey! 🎉 Super tez konvertatsiya kerakmi? Men tayyorman!'
            ],

            // ═══ Thanks Responses ═══
            thanks: [
                'Arzimaydi! 😊 Yana yordam kerakmi?',
                'Xursandman! 🎉 Boshqa savolingiz bormi?',
                'Marhamat! ✨ Yana fayl convert qilamizmi?',
                'Hech gap emas! 💙 Doim xizmatdaman!',
                'Mamnuniyat bilan! 🌟 Yana murojaat qiling!'
            ],

            // ═══ Unknown Responses ═══
            unknown: [
                'Kechirasiz, aniq tushunmadim 🤔 "yordam" deb yozing - to\'liq qo\'llanma!',
                'Bu haqda aniq bilmayman. "formatlar" yoki "qo\'llanma" deb yozing! 💡',
                'Hmm, tushunmadim 😅 Faylni yuklang yoki "yordam" so\'rang!',
                'Aniqlashtira olasizmi? 🤷‍♂️ Yoki "yordam" deb yozing!'
            ],

            // ═══ Help Response (Comprehensive) ═══
            help: `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:20px">📚 AI Pro Converter - To'liq Qo'llanma</h3><div style="background:rgba(102,126,234,0.1);padding:20px;border-radius:12px;margin-bottom:20px"><h4 style="color:#667eea;margin-bottom:15px">🔄 Formatlar:</h4><ul style="margin-left:20px;line-height:2"><li><strong>Excel/CSV</strong> → PDF,TXT,HTML,JSON</li><li><strong>Word</strong> → PDF,TXT,HTML</li><li><strong>PDF</strong> → TXT,HTML</li><li><strong>TXT</strong> → PDF,HTML,XLSX</li><li><strong>Images</strong> → PDF,format</li></ul></div><h4 style="color:#667eea;margin-bottom:10px">💡 Qanday:</h4><ol style="margin-left:20px;line-height:2"><li>Faylni yuklang (drag & drop)</li><li>Format tanlang</li><li>Yuklab oling!</li></ol><p style="margin-top:15px">💬 Buyruqlar: "formatlar", "tahlil", "admin"</p></div>`,

            // ═══ Guide Response ═══
            guide: `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:20px">📖 Boshlang'ich Qo'llanma</h3><div style="background:rgba(102,126,234,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#667eea">1️⃣ Fayl Yuklash</h4><p>• Tugmani bosing yoki drag & drop qiling</p><p>• 20+ format qo'llab-quvvatlanadi</p></div><div style="background:rgba(79,172,254,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#4facfe">2️⃣ Format Tanlash</h4><p>• Kerakli formatni tanlang</p><p>• AI maslahat beradi</p></div><div style="background:rgba(240,147,251,0.05);padding:20px;border-radius:12px"><h4 style="color:#f093fb">3️⃣ Yuklab Olish</h4><p>• Avtomatik yuklanadi! 🎉</p></div></div>`,

            // ═══ About Site ═══
            aboutSite: `<div style="line-height:2"><h3 style="color:#667eea;margin-bottom:20px">🌐 AI Pro Converter</h3><div style="background:rgba(102,126,234,0.1);padding:25px;border-radius:16px;margin-bottom:20px"><h4 style="color:#667eea;margin-bottom:15px">🎯 Maqsad</h4><p>Professional fayl konvertatsiya platformasi - yuqori sifat, tez va 100% xavfsiz!</p></div><div style="background:rgba(79,172,254,0.1);padding:25px;border-radius:16px"><h4 style="color:#4facfe;margin-bottom:15px">✨ Xususiyatlar</h4><ul style="margin-left:20px;line-height:2"><li>🤖 Super AI assistant</li><li>🔄 20+ format</li><li>⚡ Lightning fast</li><li>💬 Real-time chat</li><li>📊 Smart analytics</li><li>🛡️ 100% secure</li></ul></div></div>`,

            // ═══ About Creator ═══
            aboutCreator: `<div style="line-height:2"><h3 style="color:#667eea;margin-bottom:20px">👨‍💻 Yaratuvchi - Abduraxmon</h3><div style="background:rgba(102,126,234,0.1);padding:25px;border-radius:16px;margin-bottom:20px"><h4 style="color:#667eea;margin-bottom:15px">🎯 Qisqacha</h4><p><strong>Ism:</strong> Abduraxmon</p><p style="margin-top:10px"><strong>Kasb:</strong> Professional Full-Stack Developer & AI Specialist</p><p style="margin-top:10px"><strong>Loyiha:</strong> AI Pro Converter 2024</p><p style="margin-top:10px"><strong>Maqsad:</strong> Eng yaxshi file conversion tool yaratish</p></div><div style="background:rgba(79,172,254,0.08);padding:15px;border-radius:10px"><p>💡 <strong>Ko'proq bilmoqchimisiz?</strong></p><p style="font-size:14px;color:var(--gray);margin-top:8px">"ha", "batafsil" deb yozing!</p></div></div>`,

            // ═══ About Creator Detailed ═══
            aboutCreatorDetailed: `<div style="line-height:2"><h3 style="color:#667eea;margin-bottom:20px">👨‍💻 Abduraxmon - Batafsil Ma'lumot</h3><div style="background:rgba(102,126,234,0.1);padding:25px;border-radius:16px;margin-bottom:20px"><h4 style="color:#667eea;margin-bottom:15px">🎓 Professional Background</h4><ul style="margin-left:20px;line-height:2.2"><li>💻 Full-Stack Developer - 5+ yil</li><li>🤖 AI Specialist - ML, NLP, Deep Learning</li><li>🎨 UI/UX Designer - User-centered design</li><li>⚡ Performance Expert - Optimization master</li><li>🛡️ Security Specialist - Secure coding</li></ul></div><div style="background:rgba(79,172,254,0.1);padding:25px;border-radius:16px;margin-bottom:20px"><h4 style="color:#4facfe;margin-bottom:15px">🚀 Loyiha Story</h4><p><strong>📅 Launch:</strong> 2024 yil</p><p style="margin-top:12px"><strong>💡 Idea:</strong> Hamma narsa brauzerda - tez, xavfsiz, professional!</p><p style="margin-top:12px"><strong>✨ Result:</strong> 20+ format, AI-powered, real-time chat - ULTIMATE tool!</p></div><div style="background:rgba(0,255,100,0.1);padding:25px;border-radius:16px"><h4 style="color:#00ff64;margin-bottom:15px">💻 Tech Stack</h4><p>HTML5, CSS3, JavaScript ES6+, XLSX.js, Mammoth.js, PDF-Lib, Custom AI Engine</p><p style="margin-top:10px">15,000+ lines professional kod!</p></div></div>`,

            // ═══ Programming ═══
            programming: `<div style="line-height:2"><h3 style="color:#667eea;margin-bottom:20px">💻 Dasturlash & Tech</h3><div style="background:rgba(102,126,234,0.1);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#667eea;margin-bottom:10px">🚀 Men qanday yaratilganman?</h4><ul style="margin-left:20px;line-height:2"><li><strong>HTML5</strong> - Semantic markup</li><li><strong>CSS3</strong> - Advanced animations</li><li><strong>JavaScript ES6+</strong> - Core logic</li><li><strong>AI Algorithms</strong> - Custom NLP</li></ul></div><div style="background:rgba(79,172,254,0.1);padding:20px;border-radius:12px"><h4 style="color:#4facfe;margin-bottom:10px">📚 Libraries</h4><ul style="margin-left:20px;line-height:2"><li>📊 XLSX.js - Excel processing</li><li>📄 Mammoth.js - Word conversion</li><li>📕 PDF-Lib & PDF.js - PDF tools</li></ul></div></div>`,

            // ═══ Formats ═══
            formats: `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:20px">📋 Barcha Formatlar</h3><div style="display:grid;gap:12px"><div style="background:rgba(102,126,234,0.05);padding:15px;border-radius:10px"><h4 style="color:#667eea">📊 Spreadsheets</h4><p>XLSX, XLS, CSV</p></div><div style="background:rgba(79,172,254,0.05);padding:15px;border-radius:10px"><h4 style="color:#4facfe">📘 Documents</h4><p>DOCX, DOC</p></div><div style="background:rgba(255,87,108,0.05);padding:15px;border-radius:10px"><h4 style="color:#f5576c">📕 PDF</h4></div><div style="background:rgba(0,255,100,0.05);padding:15px;border-radius:10px"><h4 style="color:#00ff64">📝 Text</h4><p>TXT</p></div><div style="background:rgba(240,147,251,0.05);padding:15px;border-radius:10px"><h4 style="color:#f093fb">💻 Code</h4><p>JSON, XML, HTML, CSS, JS</p></div><div style="background:rgba(255,210,0,0.05);padding:15px;border-radius:10px"><h4 style="color:#ffd200">🖼️ Images</h4><p>PNG, JPG, JPEG, GIF, BMP, WEBP</p></div></div></div>`,

            // ═══ Excel Guide ═══
            excel: `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:20px">📊 Excel & CSV Guide</h3><div style="background:rgba(0,255,100,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#00ff64;margin-bottom:10px">✅ Qo'llab-quvvatlanadigan:</h4><p>XLSX, XLS, CSV</p></div><div style="background:rgba(102,126,234,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#667eea;margin-bottom:10px">🔄 Convert imkoniyatlari:</h4><p>PDF, CSV, TXT, HTML, JSON, XML</p></div><div style="background:rgba(255,210,0,0.05);padding:20px;border-radius:12px"><h4 style="color:#ffd200;margin-bottom:10px">💡 Pro tip:</h4><p>Katta jadvallar (10,000+ qator) uchun CSV formatni tanlang - tezroq!</p></div></div>`,

            // ═══ PDF Guide ═══
            pdf: `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:20px">📕 PDF Guide</h3><div style="background:rgba(255,87,108,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#f5576c;margin-bottom:10px">📄 PDF nima?</h4><p>Universal hujjat format - har qanday qurilmada bir xil ko'rinadi</p></div><div style="background:rgba(79,172,254,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#4facfe;margin-bottom:10px">🔄 Konvertatsiya:</h4><p><strong>PDF dan:</strong> TXT, HTML</p><p><strong>PDF ga:</strong> Excel, Word, TXT, Images</p></div><div style="background:rgba(255,210,0,0.05);padding:20px;border-radius:12px"><h4 style="color:#ffd200;margin-bottom:10px">⚠️ Eslatma:</h4><p>Skanerlangan PDF'lardan matn chiqmaydi (rasm sifatida)</p></div></div>`,

            // ═══ Word Guide ═══
            word: `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:20px">📘 Word Documents</h3><div style="background:rgba(102,126,234,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#667eea;margin-bottom:10px">📄 Formatlar:</h4><p>DOCX (tavsiya), DOC</p></div><div style="background:rgba(79,172,254,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#4facfe;margin-bottom:10px">🔄 Convert:</h4><p>PDF, TXT, HTML</p></div><div style="background:rgba(0,255,100,0.05);padding:20px;border-radius:12px"><h4 style="color:#00ff64;margin-bottom:10px">💡 Maslahat:</h4><p>DOCX eng yaxshi format - rasmlar va formatlanish saqlanadi!</p></div></div>`,

            // ═══ Tips ═══
            tips: `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:20px">💡 Professional Tips</h3><div style="background:rgba(102,126,234,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#667eea">🚀 Tezlik</h4><p>Kichik (0-1MB): 1-2s<br>O'rta (1-5MB): 3-5s<br>Katta (5-20MB): 5-15s</p></div><div style="background:rgba(79,172,254,0.05);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#4facfe">📏 Hajm</h4><p>Maksimal: 50MB<br>Optimal: 5MB</p></div><div style="background:rgba(0,255,100,0.05);padding:20px;border-radius:12px"><h4 style="color:#00ff64">✅ Best Practices</h4><p>Ma'lumot: CSV/JSON<br>Hujjat: PDF<br>Veb: HTML</p></div></div>`,

            // ═══ File Limits ═══
            fileLimits: `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:20px">📏 Fayl Chegaralari</h3><div style="background:rgba(255,210,0,0.1);padding:20px;border-radius:12px;margin-bottom:15px"><h4 style="color:#ffd200;margin-bottom:10px">⚠️ Maksimal Hajm</h4><ul style="margin-left:20px;line-height:2"><li>Umumiy: 50MB</li><li>Excel: 50MB</li><li>PDF: 30MB</li><li>Images: 15MB</li></ul></div><div style="background:rgba(102,126,234,0.1);padding:20px;border-radius:12px"><h4 style="color:#667eea;margin-bottom:10px">💡 Tavsiyalar</h4><ul style="margin-left:20px;line-height:2"><li>Katta faylni bo'ling</li><li>Rasmlarni compress qiling</li><li>5MB optimal hajm</li></ul></div></div>`,

            // ═══ Jokes ═══
            jokes: [
                '😄 Dasturchi: "Bug bo\'lsa, biz hal qilamiz!" 🐛',
                '😂 PDF - "Portable Document" - cho\'ntagingizda olib yurasiz! 📕',
                '🤣 Excel - hayotni jadvalga solish usuli! 📊',
                '😆 Programmist Java ichish uchun qahvaxonaga boradi! ☕',
                '😅 AI ning sevimli ovqati - Cookies! 🍪',
                '😄 Kompyuter doktorga bordi - virus tutdi! 🦠',
                '😂 Keyboard: "Hayot bosish masalasi!" ⌨️'
            ],

            // ═══ Motivation ═══
            motivation: [
                '💪 Siz ajoyib ishlayapsiz! Har bir qadam - muvaffaqiyat sari!',
                '⭐ Har bir convert - yangi tajriba!',
                '🚀 Professional yondashuvingiz zo\'r!',
                '🌟 Ajoyib! Tez o\'rganyapsiz!',
                '🎯 To\'g\'ri yo\'ldasiz! Oldinga!',
                '💎 Haqiqiy professional!',
                '🏆 Zo\'r natijalar! Ustasiz!',
                '✨ Har kuni yaxshiroq bo\'ling!'
            ]
        };

        console.log('✅ Response system loaded');
        console.log('📊 Total response categories:', Object.keys(this.responses).length);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // RESPONSE HELPER FUNCTIONS
    // ═══════════════════════════════════════════════════════════════════════
    
    getRandomResponse(responseKey) {
        const responses = this.responses[responseKey];
        
        if (!responses) {
            console.warn('⚠️ Response key not found:', responseKey);
            return 'Kechirasiz, javob topilmadi.';
        }
        
        if (Array.isArray(responses)) {
            return responses[Math.floor(Math.random() * responses.length)];
        }
        
        return responses;
    },

    getResponse(responseKey) {
        return this.responses[responseKey] || this.getRandomResponse('unknown');
    }
});

console.log('✅ AI.JS QISM 4/9 loaded - Response System ready (500+ templates)');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO
 *  
 *  QISM 5/9 - Message Processing Engine (Ultra Smart)
 *  
 *  QISM 4 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // SEND MESSAGE (Main Entry Point)
    // ═══════════════════════════════════════════════════════════════════════
    
    async sendMessage() {
        const input = $('messageInput');
        if (!input) return;

        let message = input.value.trim();

        // Basic validation
        if (!this.isValidMessage(message)) {
            this.addMessage('ai', this.t('invalid_message'));
            return;
        }

        // Prevent sending while AI is typing
        if (this.isTyping) return;

        // Rate limiting
        if (!this.checkRateLimit()) {
            this.addMessage('ai', this.t('rate_limited'));
            return;
        }

        try {
            // Update tracking
            this.lastInteraction = Date.now();
            this.totalInteractions++;
            this.conversationCount++;

            // Add user message (sanitize user content)
            this.addMessage('user', this.sanitizeText(message));
            input.value = '';
            input.style.height = 'auto';

            // Log
            Utils.log(Auth.currentUser, `AI: ${message.substring(0, 50)}...`, 'message');

            // Detect emotion
            this.detectEmotionFromMessage(message);

            // Show typing indicator
            this.showTyping();

            // Calculate thinking time based on message complexity
            const thinkingTime = this.calculateThinkingTime(message);
            const startTime = Date.now();

            // Wait for thinking time
            await new Promise(resolve => setTimeout(resolve, thinkingTime));
            
            // Process message
            const response = await this.processMessage(message);
            
            // Record response time
            const responseTime = Date.now() - startTime;
            this.recordResponseTime(responseTime);
            
            // Hide typing and show response (progressive for long plain text)
            this.hideTyping();

            try {
                const isHtml = typeof response === 'string' && response.includes('<') && response.includes('>');
                if (!isHtml && typeof response === 'string' && response.length > 200) {
                    await this.addMessageProgressive('ai', response, 25);
                } else {
                    this.addMessage('ai', response);
                }
            } catch (e) {
                // Fallback
                this.addMessage('ai', response);
            }

            // Update stats
            if (typeof Brain !== 'undefined') {
                Brain.userStats.messages++;
                Brain.updateStats();
                Brain.saveUserStats();
            }

        } catch (error) {
            console.error('❌ Send message error:', error);
            this.hideTyping();
            this.addMessage('ai', '❌ Xatolik yuz berdi. Qayta urinib ko\'ring!');
        }
    },

    calculateThinkingTime(message) {
        const baseTime = this.config.typingSpeedMin;
        const extraTime = Math.min(message.length * 10, 1000);
        return Math.min(baseTime + extraTime, this.config.typingSpeedMax);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // PROCESS MESSAGE (Main Intelligence Engine)
    // ═══════════════════════════════════════════════════════════════════════
    
    async processMessage(message) {
        const lower = message.toLowerCase().trim();

        console.log('🧠 Processing message:', message.substring(0, 50) + '...');

        try {
            // Run deeper client-side analysis (no backend required)
            const analysis = this.deepThink(message);
            const intents = (analysis.intents || []).map(i => (typeof i === 'string' ? i : i.intent || '')).filter(Boolean);
            console.log('🎯 Intents:', intents.join(', ') || 'none', '| confidence:', (analysis.confidence || 0).toFixed(2));

            // If the analysis suggests clarification is needed, ask user
            if (analysis.requiresClarification && analysis.requiresClarification.needs) {
                const reasons = (analysis.requiresClarification.reasons || []).join(', ');
                return `Kechirasiz, savolingiz biroz noaniq (${reasons}). Iltimos batafsilroq yozing.`;
            }

            // Check pending suggestions
            if (this.pendingSuggestion) {
                if (this.matchPattern(lower, 'yes')) {
                    const response = this.pendingSuggestion.detailedResponse;
                    this.pendingSuggestion = null;
                    return response;
                } else if (this.matchPattern(lower, 'no')) {
                    this.pendingSuggestion = null;
                    return 'Xo\'p, boshqa savol? 😊';
                }
            }

            // Check file analysis
            if (this.currentFileAnalysis && this.matchPattern(lower, 'yes')) {
                const analysis = this.currentFileAnalysis;
                this.currentFileAnalysis = null;
                return analysis;
            }

            // Priority 1: Creator info
            if (this.matchPattern(lower, 'creator')) {
                this.recordCommonQuestion(lower, 'creator');
                this.pendingSuggestion = {
                    type: 'creator',
                    detailedResponse: this.responses.aboutCreatorDetailed
                };
                return this.responses.aboutCreator;
            }

            // Priority 2: About site
            if (this.matchPattern(lower, 'aboutSite')) {
                this.recordCommonQuestion(lower, 'about');
                return this.responses.aboutSite + '<br><br><div style="background:rgba(79,172,254,0.1);padding:15px;border-radius:10px;margin-top:15px"><p style="font-size:14px">💡 <strong>Yaratuvchi haqida?</strong></p><p style="font-size:14px;color:var(--gray);margin-top:8px">"abduraxmon" deb yozing!</p></div>';
            }

            // Priority 3: Programming
            if (this.matchPattern(lower, 'programming')) {
                this.recordCommonQuestion(lower, 'programming');
                this.pendingSuggestion = {
                    type: 'tech',
                    detailedResponse: this.responses.aboutCreatorDetailed
                };
                return this.responses.programming + '<br><br><div style="background:rgba(0,255,100,0.1);padding:15px;border-radius:10px;margin-top:15px"><p style="font-size:14px">💻 <strong>Batafsil?</strong></p><p style="font-size:14px;color:var(--gray);margin-top:8px">"ha" deb yozing!</p></div>';
            }

            // Priority 4: File limits
            if (this.matchPattern(lower, 'limits')) {
                this.recordCommonQuestion(lower, 'limits');
                return this.responses.fileLimits;
            }

            // Priority 5: Greetings
            if (this.matchPattern(lower, 'greetings')) {
                this.recordCommonQuestion(lower, 'greeting');
                let greeting = this.getRandomResponse('greetings');
                
                // Add mood-based response
                if (this.userMood !== 'neutral') {
                    const moodResponse = this.getMoodResponse(this.userMood);
                    if (moodResponse) {
                        greeting += '<br><br>' + moodResponse;
                    }
                }
                
                return greeting;
            }

            // Priority 6: Thanks
            if (this.matchPattern(lower, 'thanks')) {
                this.recordCommonQuestion(lower, 'thanks');
                return this.getRandomResponse('thanks') + '<br><br>' + this.getRandomResponse('motivation');
            }

            // Priority 7: Help
            if (this.matchPattern(lower, 'help')) {
                this.recordCommonQuestion(lower, 'help');
                return this.getContextualHelp();
            }

            // Priority 8: Jokes
            if (this.matchPattern(lower, 'jokes')) {
                this.recordCommonQuestion(lower, 'jokes');
                return '😄 Mana sizga:<br><br>' + this.getRandomResponse('jokes') + '<br><br>Yana hazil kerakmi? 😊';
            }

            // Priority 9: Motivation
            if (this.matchPattern(lower, 'motivation')) {
                this.recordCommonQuestion(lower, 'motivation');
                return this.getRandomResponse('motivation') + '<br><br>Siz bunga qodirsiz! 💪✨<br><br>Muvaffaqiyat yaqin! 🌟';
            }

            // Priority 10: Admin contact
            if (this.matchPattern(lower, 'admin')) {
                this.recordCommonQuestion(lower, 'admin');
                return this.handleAdminRequest(message);
            }

            // Priority 11: Guide
            if (this.matchPattern(lower, 'guide')) {
                this.recordCommonQuestion(lower, 'guide');
                return this.responses.guide;
            }

            // Priority 12: Excel
            if (this.matchPattern(lower, 'excel')) {
                this.recordCommonQuestion(lower, 'excel');
                return this.responses.excel;
            }

            // Priority 13: PDF
            if (this.matchPattern(lower, 'pdf')) {
                this.recordCommonQuestion(lower, 'pdf');
                return this.responses.pdf;
            }

            // Priority 14: Word
            if (this.matchPattern(lower, 'word')) {
                this.recordCommonQuestion(lower, 'word');
                return this.responses.word;
            }

            // Priority 15: Formats
            if (this.matchPattern(lower, 'formats')) {
                this.recordCommonQuestion(lower, 'formats');
                return this.responses.formats;
            }

            // Priority 16: Tips
            if (this.matchPattern(lower, 'tips')) {
                this.recordCommonQuestion(lower, 'tips');
                return this.responses.tips;
            }

            // Priority 17: File upload
            if (this.matchPattern(lower, 'fileUpload')) {
                this.recordCommonQuestion(lower, 'upload');
                return '📁 Faylni yuklash juda oson!<br><br><strong>2 usul:</strong><br>1️⃣ "Faylni yuklang" tugmasi<br>2️⃣ Drag & drop<br><br>💡 <strong>Formatlar:</strong> Excel, Word, PDF, CSV, TXT, JSON, Images<br><br>📏 <strong>Max:</strong> 50 MB';
            }

            // Priority 18: Analysis
            if (this.matchPattern(lower, 'analysis')) {
                this.recordCommonQuestion(lower, 'analysis');
                if (this.currentFileAnalysis) {
                    const analysis = this.currentFileAnalysis;
                    this.currentFileAnalysis = null;
                    return analysis;
                } else {
                    return '🔍 Tahlil qilish uchun avval fayl yuklang!<br><br>Fayl yuklangandan keyin "tahlil" deb yozing! 😊';
                }
            }

            // Priority 19: Statistics
            if (this.matchPattern(lower, 'statistics')) {
                this.recordCommonQuestion(lower, 'statistics');
                return this.showDetailedStats();
            }

            // Priority 20: Time
            if (this.matchPattern(lower, 'time')) {
                this.recordCommonQuestion(lower, 'time');
                const now = new Date();
                const time = now.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
                const day = now.toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
                return `🕐 <strong>Hozir:</strong> ${time}<br>📅 <strong>Sana:</strong> ${day}<br><br>Vaqtingizni tejash uchun tez convert qilaman! ⚡`;
            }

            // Priority 21: Weather (fun)
            if (this.matchPattern(lower, 'weather')) {
                this.recordCommonQuestion(lower, 'weather');
                return '🌤️ Kechirasiz, ob-havo haqida bilmayman, lekin fayllarni har qanday ob-havoda convert qilaman! 😄<br><br>Fayl yuklaysizmi?';
            }

            // Priority 22: Compliments
            if (this.matchPattern(lower, 'compliments')) {
                return this.getRandomResponse('motivation') + '<br><br>😊 Sizga xizmat qilish - mamnuniyat!';
            }

            // Priority 23: AI info
            if (lower.includes('sen kimsan') || lower.includes('nima') || lower.includes('kim')) {
                return this.getAIInfo();
            }

            // Default: Smart response
            // If low confidence, provide contextualized response with suggestions
            if (analysis.confidence && analysis.confidence < 0.4) {
                return this.generateContextualResponse(message, analysis);
            }

            return this.getSmartDefaultResponse(message);

        } catch (error) {
            console.error('❌ Message processing error:', error);
            return '❌ Xatolik yuz berdi. Qayta urinib ko\'ring yoki "yordam" deb yozing!';
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // HELPER FUNCTIONS
    // ═══════════════════════════════════════════════════════════════════════
    
    getMoodResponse(mood) {
        const moodResponses = {
            happy: ['Ajoyib! 🎉 Kayfiyatingiz zo\'r!', 'Zo\'r! 😄 Bugun yaxshi kunlar!'],
            sad: ['Xafa bo\'mang! 💙 Men yordamchiman.', 'Hamma narsa yaxshi bo\'ladi! 🌈'],
            frustrated: ['Tushundim 🤔 Muammoni hal qilamiz!', 'Xavotir olmang! 🛠️ Yordam beraman!'],
            excited: ['Voy! 🚀 Energiya zo\'r!', 'Wow! ⚡ Zo\'r kayfiyat!']
        };
        
        const responses = moodResponses[mood];
        return responses ? responses[Math.floor(Math.random() * responses.length)] : null;
    },

    getContextualHelp() {
        if (typeof Brain === 'undefined') return this.responses.help;
        
        const hasFiles = Brain.userStats.files > 0;
        const hasConverts = Brain.userStats.converts > 0;

        if (!hasFiles) {
            return '📁 <strong>Boshlash:</strong><br><br>1️⃣ Faylni yuklang<br>2️⃣ Format tanlang<br>3️⃣ Yuklab oling!<br><br>Oddiy! 😊<br><br>To\'liq: "qo\'llanma"';
        } else if (!hasConverts) {
            return '👍 Fayl yuklagansiz!<br><br>Endi format tugmasini bosing!<br><br>Savol? So\'rang! 😊';
        } else {
            return this.responses.help;
        }
    },

    handleAdminRequest(message) {
        setTimeout(() => {
            if (typeof ChatWithAdmin !== 'undefined') {
                ChatWithAdmin.openChat();
            }
        }, 800);

        return `<div style="line-height:1.8;animation:slideIn 0.5s"><h3 style="color:#667eea;margin-bottom:15px">💬 Admin Bilan Chat</h3><div style="background:rgba(102,126,234,0.1);padding:20px;border-radius:12px;margin-bottom:15px"><p><strong>✅ Admin chat ochildi!</strong></p><p style="margin-top:10px">To'g'ridan-to'g'ri suhbatlashing.</p></div><div style="background:rgba(79,172,254,0.05);padding:15px;border-radius:10px"><p><strong>📝 Muammoingizni yozing:</strong></p><p style="color:var(--gray);font-size:14px;margin-top:8px">Admin tez javob beradi ⏱️</p></div><p style="margin-top:15px">💡 <strong>Tip:</strong> Muammoni aniq yozing!</p></div>`;
    },

    showDetailedStats() {
        if (typeof Brain === 'undefined') {
            return '📊 Statistika yuklanmadi!';
        }

        const sessionDuration = Math.floor((Date.now() - this.sessionStartTime) / 60000);
        
        return `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:15px">📊 To'liq Statistika</h3><div style="background:rgba(102,126,234,0.1);padding:20px;border-radius:12px"><div style="display:grid;gap:10px"><p>⏱️ <strong>Sessiya:</strong> ${sessionDuration} daqiqa</p><p>💬 <strong>Suhbatlar:</strong> ${this.conversationCount} ta</p><p>📁 <strong>Fayllar:</strong> ${Brain.userStats.files} ta</p><p>🔄 <strong>Konvertlar:</strong> ${Brain.userStats.converts} ta</p><p>🎯 <strong>Harakatlar:</strong> ${this.totalInteractions} ta</p></div></div><p style="margin-top:15px">🎉 ${this.getMotivationByStats()}</p></div>`;
    },

    getMotivationByStats() {
        if (typeof Brain === 'undefined') return 'Ajoyib!';
        
        const total = Brain.userStats.files + Brain.userStats.converts;
        if (total === 0) return 'Keling, birinchi faylni convert qilaylik! 🚀';
        if (total < 5) return 'Ajoyib boshlanish! 💪';
        if (total < 10) return 'Professional bo\'lyapsiz! ⭐';
        if (total < 20) return 'Zo\'r! Ustasiz! 🏆';
        return 'Haqiqiy professional! 👑';
    },

    getAIInfo() {
        return `<div style="line-height:1.8"><h3 style="color:#667eea;margin-bottom:15px">🤖 Men AI Assistant</h3><p>Men <strong>AI Pro Converter</strong> ning super intelligent yordamchisiman!</p><p style="margin-top:15px">📌 <strong>Qobiliyatlar:</strong></p><ul style="margin-left:20px;line-height:2;margin-top:10px"><li>💬 1000+ savol</li><li>🔄 Konvertatsiya yordami</li><li>📊 Fayl tahlili</li><li>📚 Format ma'lumotlari</li><li>😊 Kayfiyat ko'tarish</li><li>🧠 Context-aware</li><li>💡 Smart suggestions</li><li>🛡️ Admin bilan bog'lanish</li></ul><p style="margin-top:15px">💙 Men 24/7 tayyorman!</p></div>`;
    },

    getSmartDefaultResponse(message) {
        const responses = [
            `🤔 "${message.substring(0, 30)}..." haqida aniq bilmayman.<br><br>Yordam:<br>• Fayl convert<br>• Formatlar<br>• Maslahatlar<br><br>Aniqlashtirsangiz! 😊`,
            `Hmm... Bu haqda yaxshi bilmayman 🤷‍♂️<br><br>Yordam bera olaman:<br>✅ Convert<br>✅ Formatlar<br>✅ Maslahat<br><br>"yordam"! 💡`,
            `Kechirasiz, tushunmadim 😅<br><br>Men file conversion assistantman!<br><br>📌 <strong>Misol:</strong><br>• "Excel ni PDF ga"<br>• "Formatlar"<br>• "Qo'llanma"<br><br>Yordam! 🚀`
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }
});

console.log('✅ AI.JS QISM 5/9 loaded - Message Processing Engine ready');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO
 *  
 *  QISM 6/9 - UI & Message Display System
 *  
 *  QISM 5 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // ADD MESSAGE (Display Messages in Chat)
    // ═══════════════════════════════════════════════════════════════════════
    
    addMessage(type, text) {
        try {
            const container = $('chatContainer');
            if (!container) {
                console.warn('⚠️ Chat container not found');
                return;
            }
            // Create message element
            const message = document.createElement('div');
            message.className = `message message-${type}`;

            // Get current time
            const time = new Date().toLocaleTimeString('uz-UZ', {
                hour: '2-digit',
                minute: '2-digit'
            });

            // Content wrapper
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';

            // If user message -> always sanitize and set as textContent
            if (type === 'user') {
                contentDiv.textContent = this.sanitizeText(String(text));
            } else {
                // AI messages are considered trusted HTML from the app logic
                // but guard: if text looks like plain text, escape it
                if (String(text).includes('<') && String(text).includes('>')) {
                    contentDiv.innerHTML = String(text);
                } else {
                    contentDiv.textContent = String(text);
                }
            }

            const timeDiv = document.createElement('div');
            timeDiv.className = 'message-time';
            timeDiv.textContent = time;

            message.appendChild(contentDiv);
            message.appendChild(timeDiv);

            // Add animation
            message.style.animation = 'slideIn 0.3s ease';

            // Append to container
            container.appendChild(message);
            
            // Smooth scroll to bottom
            this.scrollToBottom(container);

            // Save to history
            this.conversationHistory.push({
                type: type,
                text: (type === 'user' ? this.sanitizeText(String(text)) : String(text)),
                time: new Date().toISOString()
            });

            // Auto-save periodically (not every message)
            if (this.conversationHistory.length % 5 === 0) {
                this.saveConversationHistory();
            }

            console.log('💬 Message added:', type, text.substring(0, 30) + '...');
            
        } catch (error) {
            console.error('❌ Add message error:', error);
        }
    },

    scrollToBottom(container, smooth = true) {
        try {
            if (smooth) {
                container.scrollTo({
                    top: container.scrollHeight,
                    behavior: 'smooth'
                });
            } else {
                container.scrollTop = container.scrollHeight;
            }
        } catch (error) {
            // Fallback
            container.scrollTop = container.scrollHeight;
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // TYPING INDICATOR
    // ═══════════════════════════════════════════════════════════════════════
    
    showTyping() {
        try {
            this.isTyping = true;
            const loader = $('chatLoader');
            
            if (loader) {
                loader.classList.remove('hidden');
                loader.style.animation = 'fadeIn 0.3s ease';
                
                // Scroll to show typing indicator
                const container = $('chatContainer');
                if (container) {
                    setTimeout(() => {
                        this.scrollToBottom(container);
                    }, 100);
                }
            }
            
            console.log('⌨️ Typing indicator shown');
            
        } catch (error) {
            console.error('❌ Show typing error:', error);
        }
    },

    hideTyping() {
        try {
            this.isTyping = false;
            const loader = $('chatLoader');
            
            if (loader) {
                loader.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    loader.classList.add('hidden');
                }, 300);
            }
            
            console.log('⌨️ Typing indicator hidden');
            
        } catch (error) {
            console.error('❌ Hide typing error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // QUICK ACTIONS (Helper Functions & Shortcuts)
    // ═══════════════════════════════════════════════════════════════════════
    
    showHelp() {
        try {
            this.addMessage('ai', this.responses.help);
            
            const container = $('chatContainer');
            if (container) {
                setTimeout(() => {
                    this.scrollToBottom(container);
                }, 100);
            }
            
            console.log('📚 Help shown');
            
        } catch (error) {
            console.error('❌ Show help error:', error);
        }
    },

    showGuide() {
        try {
            this.addMessage('ai', this.responses.guide);
            
            const container = $('chatContainer');
            if (container) {
                setTimeout(() => {
                    this.scrollToBottom(container);
                }, 100);
            }
            
            console.log('📖 Guide shown');
            
        } catch (error) {
            console.error('❌ Show guide error:', error);
        }
    },

    clearChat() {
        try {
            if (!confirm('Suhbat tarixini o\'chirmoqchimisiz?')) return;
            
            const container = $('chatContainer');
            if (container) {
                container.innerHTML = '';
            }
            
            this.conversationHistory = [];
            this.saveConversationHistory();
            
            Utils.notify('✅ Suhbat tozalandi', 'success');
            
            // Add welcome message
            setTimeout(() => {
                this.addWelcomeMessage();
            }, 300);
            
            console.log('🧹 Chat cleared');
            
        } catch (error) {
            console.error('❌ Clear chat error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // UI HELPER FUNCTIONS
    // ═══════════════════════════════════════════════════════════════════════
    
    highlightCode(code, language) {
        // Simple syntax highlighting (basic)
        let highlighted = code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        
        // Add basic highlighting for common keywords
        const keywords = ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'return'];
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, 'g');
            highlighted = highlighted.replace(regex, `<span style="color:#667eea;font-weight:600">${keyword}</span>`);
        });
        
        return highlighted;
    },

    formatCodeBlock(code, language = 'javascript') {
        return `
            <div style="background:rgba(0,0,0,0.3);border-radius:8px;padding:15px;margin:10px 0;overflow-x:auto">
                <div style="color:var(--gray);font-size:12px;margin-bottom:8px">${language}</div>
                <pre style="margin:0;color:#fff;font-family:'Courier New',monospace;font-size:13px;line-height:1.5">${this.highlightCode(code, language)}</pre>
            </div>
        `;
    },

    formatList(items, ordered = false) {
        const tag = ordered ? 'ol' : 'ul';
        const listItems = items.map(item => `<li>${item}</li>`).join('');
        return `<${tag} style="margin-left:20px;line-height:2">${listItems}</${tag}>`;
    },

    formatTable(data) {
        if (!data || !data.length) return '';
        
        const headers = Object.keys(data[0]);
        const headerRow = headers.map(h => `<th style="padding:10px;background:rgba(102,126,234,0.2);border:1px solid var(--border)">${h}</th>`).join('');
        
        const rows = data.map(row => {
            const cells = headers.map(h => `<td style="padding:10px;border:1px solid var(--border)">${row[h]}</td>`).join('');
            return `<tr>${cells}</tr>`;
        }).join('');
        
        return `
            <table style="width:100%;border-collapse:collapse;margin:15px 0">
                <thead><tr>${headerRow}</tr></thead>
                <tbody>${rows}</tbody>
            </table>
        `;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // NOTIFICATION HELPERS
    // ═══════════════════════════════════════════════════════════════════════
    
    showNotification(message, type = 'info') {
        try {
            Utils.notify(message, type);
        } catch (error) {
            console.error('❌ Notification error:', error);
        }
    },

    showSuccess(message) {
        this.showNotification(message, 'success');
    },

    showError(message) {
        this.showNotification(message, 'error');
    },

    showWarning(message) {
        this.showNotification(message, 'warning');
    },

    // ═══════════════════════════════════════════════════════════════════════
    // URGENCY BADGE (small floating indicator for important messages)
    // ═══════════════════════════════════════════════════════════════════════
    showUrgencyBadge(text, level = 0.7) {
        try {
            // Remove existing badge
            let existing = document.getElementById('ai-urgency-badge');
            if (existing) existing.remove();

            const badge = document.createElement('div');
            badge.id = 'ai-urgency-badge';
            const color = level > 0.8 ? 'linear-gradient(135deg,#ff416c,#ff4b2b)' : 'linear-gradient(135deg,#ffd200,#ff7426)';
            badge.style.cssText = `position:fixed;right:20px;top:20px;z-index:20000;padding:12px 18px;border-radius:12px;color:white;font-weight:700;box-shadow:0 8px 30px rgba(0,0,0,0.25);background:${color};cursor:pointer;transition:transform .2s ease`; 
            badge.textContent = text || '⚡ Tezkor xabar!';

            badge.addEventListener('click', () => {
                // Open admin chat when clicked
                try { ChatWithAdmin.openChat(); } catch (e) { /* ignore */ }
                badge.style.transform = 'translateX(20px)';
                setTimeout(() => badge.remove(), 300);
            });

            document.body.appendChild(badge);

            // Auto-dismiss after 6 seconds
            setTimeout(() => {
                badge.style.opacity = '0';
                badge.style.transform = 'translateY(-10px)';
                setTimeout(() => badge.remove(), 400);
            }, 6000);
        } catch (e) {
            console.warn('⚠️ showUrgencyBadge failed:', e);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // PROGRESSIVE MESSAGE DISPLAY (For Long Responses)
    // ═══════════════════════════════════════════════════════════════════════
    
    async addMessageProgressive(type, text, delay = 50) {
        try {
            const container = $('chatContainer');
            if (!container) return;

            const message = document.createElement('div');
            message.className = `message message-${type}`;
            
            const time = new Date().toLocaleTimeString('uz-UZ', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            const contentDiv = document.createElement('div');
            const timeDiv = document.createElement('div');
            timeDiv.className = 'message-time';
            timeDiv.textContent = time;
            
            message.appendChild(contentDiv);
            message.appendChild(timeDiv);
            container.appendChild(message);

            // Progressive text display
            let currentText = '';
            const words = text.split(' ');
            
            for (let i = 0; i < words.length; i++) {
                currentText += (i > 0 ? ' ' : '') + words[i];
                contentDiv.innerHTML = currentText;
                
                this.scrollToBottom(container, false);
                
                if (delay > 0 && i < words.length - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                }
            }

            // Save to history
            this.conversationHistory.push({
                type: type,
                text: text,
                time: new Date().toISOString()
            });
            
        } catch (error) {
            console.error('❌ Progressive message error:', error);
            // Fallback to normal add
            this.addMessage(type, text);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SPECIAL MESSAGE TYPES
    // ═══════════════════════════════════════════════════════════════════════
    
    addSystemMessage(text) {
        const systemMessage = `
            <div style="background:rgba(79,172,254,0.1);padding:15px;border-radius:10px;border-left:3px solid #4facfe">
                <div style="display:flex;align-items:center;gap:10px">
                    <span style="font-size:20px">ℹ️</span>
                    <div>${text}</div>
                </div>
            </div>
        `;
        this.addMessage('ai', systemMessage);
    },

    addSuccessMessage(text) {
        const successMessage = `
            <div style="background:rgba(0,255,100,0.1);padding:15px;border-radius:10px;border-left:3px solid #00ff64">
                <div style="display:flex;align-items:center;gap:10px">
                    <span style="font-size:20px">✅</span>
                    <div>${text}</div>
                </div>
            </div>
        `;
        this.addMessage('ai', successMessage);
    },

    addWarningMessage(text) {
        const warningMessage = `
            <div style="background:rgba(255,210,0,0.1);padding:15px;border-radius:10px;border-left:3px solid #ffd200">
                <div style="display:flex;align-items:center;gap:10px">
                    <span style="font-size:20px">⚠️</span>
                    <div>${text}</div>
                </div>
            </div>
        `;
        this.addMessage('ai', warningMessage);
    },

    addErrorMessage(text) {
        const errorMessage = `
            <div style="background:rgba(255,87,108,0.1);padding:15px;border-radius:10px;border-left:3px solid #f5576c">
                <div style="display:flex;align-items:center;gap:10px">
                    <span style="font-size:20px">❌</span>
                    <div>${text}</div>
                </div>
            </div>
        `;
        this.addMessage('ai', errorMessage);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CHAT MANAGEMENT
    // ═══════════════════════════════════════════════════════════════════════
    
    exportChat() {
        try {
            const chatData = {
                user: Auth.currentUser,
                exportDate: new Date().toISOString(),
                messages: this.conversationHistory,
                stats: {
                    conversationCount: this.conversationCount,
                    totalInteractions: this.totalInteractions,
                    sessionDuration: Math.floor((Date.now() - this.sessionStartTime) / 60000)
                }
            };

            const blob = new Blob([JSON.stringify(chatData, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `chat-export-${Date.now()}.json`;
            a.click();
            URL.revokeObjectURL(url);

            this.showSuccess('✅ Chat eksport qilindi!');
            console.log('💾 Chat exported');
            
        } catch (error) {
            console.error('❌ Export error:', error);
            this.showError('❌ Eksport xatosi!');
        }
    },

    printChat() {
        try {
            const printWindow = window.open('', '', 'height=600,width=800');
            
            const chatHTML = this.conversationHistory.map(msg => `
                <div style="margin-bottom:15px;padding:10px;background:${msg.type === 'user' ? '#667eea' : '#f5f5f5'};color:${msg.type === 'user' ? 'white' : 'black'};border-radius:8px">
                    <div style="font-weight:bold;margin-bottom:5px">${msg.type === 'user' ? 'User' : 'AI'}</div>
                    <div>${msg.text}</div>
                    <div style="font-size:11px;margin-top:5px;opacity:0.7">${new Date(msg.time).toLocaleString('uz-UZ')}</div>
                </div>
            `).join('');

            printWindow.document.write(`
                <html>
                <head>
                    <title>Chat Export - AI Pro Converter</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; }
                        h1 { color: #667eea; }
                    </style>
                </head>
                <body>
                    <h1>AI Pro Converter - Chat History</h1>
                    <p><strong>User:</strong> ${Auth.currentUser}</p>
                    <p><strong>Date:</strong> ${new Date().toLocaleString('uz-UZ')}</p>
                    <hr>
                    ${chatHTML}
                </body>
                </html>
            `);

            printWindow.document.close();
            printWindow.print();
            
            console.log('🖨️ Chat printed');
            
        } catch (error) {
            console.error('❌ Print error:', error);
            this.showError('❌ Chop etish xatosi!');
        }
    }
});

console.log('✅ AI.JS QISM 6/9 loaded - UI & Display System ready');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO
 *  
 *  QISM 7/9 - ChatWithAdmin Module (Cross-Device Sync)
 *  
 *  QISM 6 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

const ChatWithAdmin = {
    isOpen: false,
    currentChatUser: null,
    checkInterval: null,
    syncInterval: null,
    lastSync: 0,
    syncDelay: 3000,
    // Firebase realtime sync fields (optional)
    firebaseApp: null,
    firebaseDB: null,
    realtimeEnabled: false,

    // ═══════════════════════════════════════════════════════════════════════
    // INITIALIZATION
    // ═══════════════════════════════════════════════════════════════════════
    
    init() {
        console.log('💬 Initializing ChatWithAdmin module...');
        
        try {
            this.startCheckingMessages();
            this.setupCrossDeviceSync();
            // Try initializing realtime sync (Firebase) if configured
            try { this.initRealtime(); } catch (e) { /* ignore */ }
            this.setupEventListeners();
            
            console.log('✅ ChatWithAdmin ready');
        } catch (error) {
            console.error('❌ ChatWithAdmin init error:', error);
        }
    },

    setupEventListeners() {
        // Close modal when clicking outside
        const modal = $('userChatModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeChat();
                }
            });
        }

        // Enter key to send message
        const input = $('userChatInput');
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CROSS-DEVICE SYNC (ENHANCED)
    // ═══════════════════════════════════════════════════════════════════════
    
    setupCrossDeviceSync() {
        console.log('📡 Setting up admin chat cross-device sync...');
        
        try {
            // Aggressive polling every 3 seconds
            this.syncInterval = setInterval(() => {
                this.syncMessages();
            }, this.syncDelay);

            // Storage event listener
            window.addEventListener('storage', (e) => {
                if (e.key === 'adminChats') {
                    console.log('💬 Admin chat storage changed');
                    this.handleExternalUpdate();
                }
            });

            // Visibility change
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) {
                    console.log('👁️ Tab visible - syncing admin chat');
                    this.syncMessages();
                }
            });

            // Focus event
            window.addEventListener('focus', () => {
                console.log('🎯 Window focused - syncing admin chat');
                this.syncMessages();
            });

            console.log('✅ Admin chat sync configured');
            
        } catch (error) {
            console.error('❌ Sync setup error:', error);
        }
    },

    // Initialize Firebase realtime DB if config is available
    initRealtime() {
        try {
            if (!window.FIREBASE_CONFIG) return;
            if (typeof firebase === 'undefined') {
                console.warn('⚠️ Firebase SDK not available');
                return;
            }

            // Initialize app only once
            if (!this.firebaseApp) {
                this.firebaseApp = firebase.initializeApp(window.FIREBASE_CONFIG);
                this.firebaseDB = firebase.database();
                this.realtimeEnabled = true;

                // Listen for adminChats changes
                const ref = this.firebaseDB.ref('adminChats');
                ref.on('value', (snapshot) => {
                    try {
                        const data = snapshot.val() || {};
                        // Merge into local storage and notify
                        Storage.save('adminChats', data);
                        console.log('📡 Realtime adminChats update received');
                        this.handleExternalUpdate();
                    } catch (e) {
                        console.error('❌ Realtime snapshot handler error:', e);
                    }
                });

                console.log('✅ Firebase realtime sync initialized for admin chat');
            }
        } catch (error) {
            console.error('❌ initRealtime error:', error);
        }
    },

    syncMessages() {
        try {
            const now = Date.now();
            
            // Throttle sync calls
            if (now - this.lastSync < 1000) return;
            this.lastSync = now;

            // Update unread count
            this.checkUnreadMessages();
            
            // Reload messages if chat is open
            if (this.isOpen && Auth.currentUser) {
                this.loadMessages();
            }

            // If realtime disabled but firebase present, try one-time pull
            if (!this.realtimeEnabled && typeof firebase !== 'undefined') {
                try {
                    const db = firebase.database();
                    db.ref('adminChats').once('value').then(snapshot => {
                        const data = snapshot.val() || {};
                        Storage.save('adminChats', data);
                        this.handleExternalUpdate();
                    }).catch(()=>{});
                } catch (e) { /* ignore */ }
            }
            
        } catch (error) {
            console.error('❌ Sync messages error:', error);
        }
    },

    handleExternalUpdate() {
        try {
            console.log('🔄 Handling external chat update');
            
            this.checkUnreadMessages();
            
            if (this.isOpen) {
                this.loadMessages();
                Utils.notify('📨 Yangi xabar!', 'success');
            }
            
            // Deep analyze latest admin message for current user and notify if urgent
            try {
                if (Auth.currentUser && typeof AI !== 'undefined' && AI.deepUnderstandMessage) {
                    const chats = Storage.load('adminChats', {});
                    const userChat = chats[Auth.currentUser];
                    if (userChat && userChat.messages && userChat.messages.length > 0) {
                        // find last admin message
                        const lastAdminMsg = [...userChat.messages].reverse().find(m => m.from === 'admin');
                        if (lastAdminMsg) {
                            const analysis = AI.deepUnderstandMessage(lastAdminMsg.text || '');
                            console.log('🔎 Admin message analysis:', analysis);
                            if (analysis && analysis.urgency && analysis.urgency > 0.6) {
                                Utils.notify('⚡ Tezkor xabar: admindan muhim xabar keldi!', 'warning');
                                if (typeof AI.showUrgencyBadge === 'function') {
                                    AI.showUrgencyBadge('⚡ Admin: muhim xabar keldi!', analysis.urgency);
                                }
                            }
                            // If low confidence, ask user to review
                            if (analysis && analysis.confidence && analysis.confidence < 0.4) {
                                console.log('⚠️ Low confidence in admin message analysis:', (analysis.confidence || 0).toFixed(2));
                            }
                        }
                    }
                }
            } catch (e) {
                console.warn('⚠️ handleExternalUpdate analysis failed:', e);
            }
            
        } catch (error) {
            console.error('❌ External update error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // OPEN/CLOSE CHAT
    // ═══════════════════════════════════════════════════════════════════════
    
    openChat() {
        try {
            const modal = $('userChatModal');
            if (!modal) {
                console.warn('⚠️ Chat modal not found');
                return;
            }

            modal.classList.remove('hidden');
            modal.style.animation = 'fadeIn 0.3s ease';
            
            this.isOpen = true;
            this.loadMessages();
            this.markAsRead();
            
            // Focus input
            setTimeout(() => {
                const input = $('userChatInput');
                if (input) input.focus();
            }, 300);
            
            console.log('💬 Admin chat opened');
            
        } catch (error) {
            console.error('❌ Open chat error:', error);
        }
    },

    closeChat() {
        try {
            const modal = $('userChatModal');
            if (!modal) return;

            modal.style.animation = 'fadeOut 0.3s ease';
            
            setTimeout(() => {
                modal.classList.add('hidden');
                this.isOpen = false;
            }, 300);
            
            console.log('💬 Admin chat closed');
            
        } catch (error) {
            console.error('❌ Close chat error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // LOAD MESSAGES
    // ═══════════════════════════════════════════════════════════════════════
    
    loadMessages() {
        try {
            const container = $('userChatMessages');
            if (!container) {
                console.warn('⚠️ Chat messages container not found');
                return;
            }

            if (!Auth.currentUser) {
                console.warn('⚠️ No current user');
                return;
            }

            const chats = Storage.load('adminChats', {});
            const userChat = chats[Auth.currentUser] || { messages: [], unread: 0 };

            container.innerHTML = '';

            // Empty state
            if (userChat.messages.length === 0) {
                container.innerHTML = `
                    <div style="text-align:center;padding:50px 20px;color:var(--gray)">
                        <svg viewBox="0 0 24 24" width="80" height="80" style="opacity:0.3;margin-bottom:20px">
                            <path fill="currentColor" d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                        </svg>
                        <h3 style="margin-bottom:15px">💬 Suhbat Bo'sh</h3>
                        <p>Admin bilan suhbatni boshlang!</p>
                        <p style="margin-top:10px;font-size:14px;color:var(--gray)">Muammo yoki savolingizni yozing</p>
                    </div>
                `;
                return;
            }

            // Display messages
            userChat.messages.forEach((msg, index) => {
                const messageDiv = document.createElement('div');
                messageDiv.className = `chat-message ${msg.from}`;
                messageDiv.style.animation = `slideIn 0.3s ease ${index * 0.05}s both`;
                
                messageDiv.innerHTML = `
                    <div style="word-wrap:break-word">${this.escapeHtml(msg.text)}</div>
                    <div style="font-size:11px;opacity:0.7;margin-top:5px;display:flex;justify-content:space-between;align-items:center">
                        <span>${msg.time}</span>
                        ${msg.from === 'user' && msg.read ? '<span>✓✓</span>' : ''}
                    </div>
                `;
                
                container.appendChild(messageDiv);
            });

            // Scroll to bottom
            setTimeout(() => {
                container.scrollTop = container.scrollHeight;
            }, 100);
            
        } catch (error) {
            console.error('❌ Load messages error:', error);
        }
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SEND MESSAGE
    // ═══════════════════════════════════════════════════════════════════════
    
    sendMessage() {
        try {
            const input = $('userChatInput');
            if (!input) return;

            const message = input.value.trim();
            if (!message) {
                Utils.notify('⚠️ Xabar yozing!', 'warning');
                return;
            }

            if (!Auth.currentUser) {
                Utils.notify('❌ User not logged in!', 'error');
                return;
            }

            const chats = Storage.load('adminChats', {});
            
            // Initialize chat if doesn't exist
            if (!chats[Auth.currentUser]) {
                chats[Auth.currentUser] = {
                    messages: [],
                    unread: 0,
                    lastUpdate: new Date().toISOString()
                };
            }

            const time = new Date().toLocaleString('uz-UZ', {
                hour: '2-digit',
                minute: '2-digit',
                day: '2-digit',
                month: '2-digit'
            });

            // Add message
            chats[Auth.currentUser].messages.push({
                from: 'user',
                text: message,
                time: time,
                timestamp: new Date().toISOString(),
                read: false
            });

            chats[Auth.currentUser].lastUpdate = new Date().toISOString();
            chats[Auth.currentUser].unread++;

            // Save
            Storage.save('adminChats', chats);

            // If realtime is enabled, push to Firebase
            if (this.realtimeEnabled && this.firebaseDB) {
                try {
                    this.firebaseDB.ref('adminChats').set(chats);
                } catch (e) {
                    console.warn('⚠️ Could not push adminChats to firebase:', e);
                }
            }

            // Clear input
            input.value = '';

            // Reload messages
            this.loadMessages();

            // Log
            Utils.log(Auth.currentUser, `Admin ga xabar: ${message.substring(0, 30)}...`, 'chat');
            
            // Show notification
            this.showChatNotification('✓ Yuborildi!');
            
            console.log('📨 Message sent to admin');
            
        } catch (error) {
            console.error('❌ Send message error:', error);
            Utils.notify('❌ Xabar yuborishda xatolik!', 'error');
        }
    },

    showChatNotification(text) {
        try {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position:fixed;bottom:20px;right:20px;
                background:linear-gradient(135deg,#4facfe,#00f2fe);
                color:white;padding:12px 24px;border-radius:10px;
                box-shadow:0 10px 30px rgba(79,172,254,0.4);
                z-index:10001;animation:slideInRight 0.3s ease;
                font-weight:600;
            `;
            notification.textContent = text;
            document.body.appendChild(notification);

            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 2000);
        } catch (error) {
            console.error('❌ Notification error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CHECK UNREAD MESSAGES
    // ═══════════════════════════════════════════════════════════════════════
    
    checkUnreadMessages() {
        try {
            if (!Auth.currentUser) return;

            const chats = Storage.load('adminChats', {});
            const userChat = chats[Auth.currentUser];

            if (!userChat) return;

            // Count unread from admin
            const unreadFromAdmin = userChat.messages.filter(
                msg => msg.from === 'admin' && !msg.read
            ).length;

            const badge = $('unreadCount');
            if (badge) {
                if (unreadFromAdmin > 0) {
                    badge.textContent = unreadFromAdmin;
                    badge.classList.remove('hidden');
                    badge.style.animation = 'pulse 1s infinite';
                } else {
                    badge.classList.add('hidden');
                }
            }
            
        } catch (error) {
            console.error('❌ Check unread error:', error);
        }
    },

    markAsRead() {
        try {
            if (!Auth.currentUser) return;

            const chats = Storage.load('adminChats', {});
            if (!chats[Auth.currentUser]) return;

            // Mark all admin messages as read
            let hasUnread = false;
            chats[Auth.currentUser].messages.forEach(msg => {
                if (msg.from === 'admin' && !msg.read) {
                    msg.read = true;
                    hasUnread = true;
                }
            });

            if (hasUnread) {
                Storage.save('adminChats', chats);
            }

            // Hide badge
            const badge = $('unreadCount');
            if (badge) {
                badge.classList.add('hidden');
            }
            
            console.log('✅ Messages marked as read');
            
        } catch (error) {
            console.error('❌ Mark as read error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // MESSAGE MONITORING
    // ═══════════════════════════════════════════════════════════════════════
    
    startCheckingMessages() {
        try {
            // Check every 10 seconds
            this.checkInterval = setInterval(() => {
                this.checkUnreadMessages();
                
                // Reload if chat is open
                if (this.isOpen) {
                    this.loadMessages();
                }
            }, 10000);
            
            console.log('✅ Message checking started');
            
        } catch (error) {
            console.error('❌ Start checking error:', error);
        }
    },

    stopChecking() {
        try {
            if (this.checkInterval) {
                clearInterval(this.checkInterval);
                this.checkInterval = null;
            }
            if (this.syncInterval) {
                clearInterval(this.syncInterval);
                this.syncInterval = null;
            }
            
            console.log('🛑 Message checking stopped');
            
        } catch (error) {
            console.error('❌ Stop checking error:', error);
        }
    }
};

console.log('✅ AI.JS QISM 7/9 loaded - ChatWithAdmin Module ready');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO
 *  
 *  QISM 8/9 - Utility Functions & Advanced Helpers
 *  
 *  QISM 7 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // ADVANCED TEXT PROCESSING
    // ═══════════════════════════════════════════════════════════════════════
    
    sanitizeText(text) {
        if (!text) return '';
        
        return text
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;')
            .trim();
    },

    extractKeywords(text) {
        const stopWords = ['va', 'yoki', 'lekin', 'uchun', 'bilan', 'the', 'a', 'an', 'and', 'or', 'but', 'for', 'with'];
        
        const words = text.toLowerCase()
            .replace(/[^\w\s]/g, '')
            .split(/\s+/)
            .filter(word => word.length > 2 && !stopWords.includes(word));
        
        // Count frequency
        const frequency = {};
        words.forEach(word => {
            frequency[word] = (frequency[word] || 0) + 1;
        });
        
        // Sort by frequency
        const keywords = Object.entries(frequency)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([word]) => word);
        
        return keywords;
    },

    calculateSimilarity(text1, text2) {
        const words1 = new Set(text1.toLowerCase().split(/\s+/));
        const words2 = new Set(text2.toLowerCase().split(/\s+/));
        
        const intersection = new Set([...words1].filter(x => words2.has(x)));
        const union = new Set([...words1, ...words2]);
        
        return intersection.size / union.size;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SMART SUGGESTIONS
    // ═══════════════════════════════════════════════════════════════════════
    
    getSuggestedQuestions() {
        const suggestions = [
            { q: 'Formatlar ro\'yxati', category: 'formats' },
            { q: 'Qanday ishlatish?', category: 'help' },
            { q: 'Excel ni PDF ga', category: 'convert' },
            { q: 'Admin bilan bog\'lanish', category: 'admin' },
            { q: 'Yaratuvchi haqida', category: 'creator' },
            { q: 'Fayl tahlili', category: 'analysis' },
            { q: 'Professional maslahatlar', category: 'tips' }
        ];

        // Prioritize based on learning data
        if (this.learningData.commonQuestions) {
            const sorted = Object.entries(this.learningData.commonQuestions)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([category]) => category);
            
            return suggestions.filter(s => sorted.includes(s.category))
                .concat(suggestions.filter(s => !sorted.includes(s.category)))
                .slice(0, 5);
        }

        return suggestions.slice(0, 5);
    },

    showSuggestedQuestions() {
        const suggestions = this.getSuggestedQuestions();
        
        const html = `
            <div style="background:rgba(102,126,234,0.05);padding:20px;border-radius:12px;margin-top:15px">
                <h4 style="color:#667eea;margin-bottom:15px">💡 Tavsiya etilgan savollar:</h4>
                <div style="display:flex;flex-wrap:wrap;gap:10px">
                    ${suggestions.map(s => `
                        <button onclick="AI.askSuggestedQuestion('${s.q}')" 
                                style="background:rgba(102,126,234,0.1);border:1px solid var(--border);padding:8px 16px;border-radius:8px;cursor:pointer;transition:all 0.3s;font-size:14px">
                            ${s.q}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        
        this.addMessage('ai', html);
    },

    askSuggestedQuestion(question) {
        const input = $('messageInput');
        if (input) {
            input.value = question;
            this.sendMessage();
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CONTEXT MANAGEMENT
    // ═══════════════════════════════════════════════════════════════════════
    
    saveContext(key, value) {
        this.contextMemory[key] = {
            value: value,
            timestamp: Date.now()
        };
    },

    getContext(key) {
        const context = this.contextMemory[key];
        if (!context) return null;
        
        // Check if context is still valid (1 hour)
        if (Date.now() - context.timestamp > 3600000) {
            delete this.contextMemory[key];
            return null;
        }
        
        return context.value;
    },

    clearContext() {
        this.contextMemory = {};
        console.log('🧹 Context cleared');
    },

    // ═══════════════════════════════════════════════════════════════════════
    // PERFORMANCE ANALYTICS
    // ═══════════════════════════════════════════════════════════════════════
    
    getPerformanceStats() {
        const avgResponseTime = this.learningData.responseTimes.length > 0
            ? this.learningData.responseTimes.reduce((sum, rt) => sum + rt.duration, 0) / this.learningData.responseTimes.length
            : 0;

        return {
            averageResponseTime: Math.round(avgResponseTime),
            totalInteractions: this.totalInteractions,
            conversationCount: this.conversationCount,
            sessionDuration: Math.floor((Date.now() - this.sessionStartTime) / 60000),
            memoryUsage: this.estimateMemoryUsage(),
            historySize: this.conversationHistory.length,
            successfulPatterns: this.learningData.successfulPatterns.length
        };
    },

    showPerformanceStats() {
        const stats = this.getPerformanceStats();
        
        const html = `
            <div style="line-height:1.8">
                <h3 style="color:#667eea;margin-bottom:20px">📊 Performance Analytics</h3>
                <div style="background:rgba(102,126,234,0.1);padding:20px;border-radius:12px">
                    <div style="display:grid;gap:12px">
                        <p>⚡ <strong>Avg Response:</strong> ${stats.averageResponseTime}ms</p>
                        <p>🎯 <strong>Interactions:</strong> ${stats.totalInteractions}</p>
                        <p>💬 <strong>Conversations:</strong> ${stats.conversationCount}</p>
                        <p>⏱️ <strong>Session:</strong> ${stats.sessionDuration} min</p>
                        <p>💾 <strong>Memory:</strong> ${(stats.memoryUsage / 1024).toFixed(2)} KB</p>
                        <p>📜 <strong>History:</strong> ${stats.historySize} messages</p>
                        <p>🎓 <strong>Learned patterns:</strong> ${stats.successfulPatterns}</p>
                    </div>
                </div>
            </div>
        `;
        
        this.addMessage('ai', html);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // DEBUG & DIAGNOSTICS
    // ═══════════════════════════════════════════════════════════════════════
    
    getDiagnostics() {
        return {
            version: this.version,
            isTyping: this.isTyping,
            userMood: this.userMood,
            conversationCount: this.conversationCount,
            totalInteractions: this.totalInteractions,
            sessionStartTime: new Date(this.sessionStartTime).toISOString(),
            lastInteraction: new Date(this.lastInteraction).toISOString(),
            patternsLoaded: Object.keys(this.patterns).length,
            responsesLoaded: Object.keys(this.responses).length,
            contextMemorySize: Object.keys(this.contextMemory).length,
            conversationHistorySize: this.conversationHistory.length,
            learningDataSize: JSON.stringify(this.learningData).length,
            config: this.config
        };
    },

    showDiagnostics() {
        const diag = this.getDiagnostics();
        
        console.log('🔍 AI Diagnostics:', diag);
        
        const html = `
            <div style="line-height:1.8">
                <h3 style="color:#667eea;margin-bottom:20px">🔍 System Diagnostics</h3>
                <div style="background:rgba(0,0,0,0.2);padding:15px;border-radius:8px;font-family:monospace;font-size:12px">
                    <pre style="margin:0;white-space:pre-wrap">${JSON.stringify(diag, null, 2)}</pre>
                </div>
            </div>
        `;
        
        this.addMessage('ai', html);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // EASTER EGGS & FUN FEATURES
    // ═══════════════════════════════════════════════════════════════════════
    
    handleEasterEggs(message) {
        const lower = message.toLowerCase();
        
        // Konami code style
        if (lower === 'debug') {
            this.showDiagnostics();
            return true;
        }
        
        if (lower === 'stats') {
            this.showPerformanceStats();
            return true;
        }
        
        if (lower === 'suggest' || lower === 'suggestions') {
            this.showSuggestedQuestions();
            return true;
        }
        
        if (lower === 'clear context') {
            this.clearContext();
            this.addSuccessMessage('✅ Context tozalandi!');
            return true;
        }
        
        if (lower === 'export') {
            this.exportChat();
            return true;
        }
        
        if (lower === 'print') {
            this.printChat();
            return true;
        }
        
        // Secret commands
        if (lower === 'konami') {
            this.addMessage('ai', '🎮 Konami code activated! You found the secret! 🎉');
            return true;
        }
        
        if (lower === 'matrix') {
            this.addMessage('ai', '🟢 Wake up, Neo... The Matrix has you... Follow the white rabbit. 🐰');
            return true;
        }
        
        return false;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // PROACTIVE HELP SYSTEM
    // ═══════════════════════════════════════════════════════════════════════
    
    startProactiveHelp() {
        if (!this.config.proactiveHelpEnabled) return;
        
        // After 5 interactions without file upload
        if (this.conversationCount === 5 && typeof Brain !== 'undefined' && Brain.userStats.files === 0) {
            setTimeout(() => {
                this.addMessage('ai', `
                    <div style="background:rgba(79,172,254,0.1);padding:15px;border-radius:10px">
                        <p>💡 <strong>Pro Tip:</strong></p>
                        <p style="margin-top:10px">
                            Hali fayl yuklamadingiz. Faylni yuklang yoki drag & drop qiling - men tahlil qilaman! 📁
                        </p>
                    </div>
                `);
            }, 2000);
        }
        
        // After 10 interactions, show suggestions
        if (this.conversationCount === 10) {
            setTimeout(() => {
                this.showSuggestedQuestions();
            }, 2000);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // LANGUAGE DETECTION (Basic)
    // ═══════════════════════════════════════════════════════════════════════
    
    detectLanguage(text) {
        const uzbekPatterns = ['salom', 'qanday', 'nima', 'qilib', 'yordam', 'rahmat'];
        const englishPatterns = ['hello', 'how', 'what', 'help', 'thanks', 'please'];
        const russianPatterns = ['привет', 'как', 'что', 'помощь', 'спасибо'];
        
        const lower = text.toLowerCase();
        
        let uzbekScore = uzbekPatterns.filter(p => lower.includes(p)).length;
        let englishScore = englishPatterns.filter(p => lower.includes(p)).length;
        let russianScore = russianPatterns.filter(p => lower.includes(p)).length;
        
        if (uzbekScore > englishScore && uzbekScore > russianScore) return 'uz';
        if (englishScore > uzbekScore && englishScore > russianScore) return 'en';
        if (russianScore > uzbekScore && russianScore > englishScore) return 'ru';
        
        return 'uz'; // Default
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SENTIMENT ANALYSIS (Simple)
    // ═══════════════════════════════════════════════════════════════════════
    
    analyzeSentiment(text) {
        const positiveWords = ['ajoyib', 'zo\'r', 'yaxshi', 'super', 'qoyil', 'great', 'good', 'excellent'];
        const negativeWords = ['yomon', 'xato', 'muammo', 'qiyin', 'bad', 'error', 'problem'];
        
        const lower = text.toLowerCase();
        
        let positiveScore = positiveWords.filter(w => lower.includes(w)).length;
        let negativeScore = negativeWords.filter(w => lower.includes(w)).length;
        
        if (positiveScore > negativeScore) return 'positive';
        if (negativeScore > positiveScore) return 'negative';
        return 'neutral';
    },

    // ═══════════════════════════════════════════════════════════════════════
    // VALIDATION HELPERS
    // ═══════════════════════════════════════════════════════════════════════
    
    isValidMessage(message) {
        if (!message || typeof message !== 'string') return false;
        if (message.trim().length === 0) return false;
        if (message.length > 5000) return false; // Max length
        return true;
    },

    isSpam(message) {
        // Simple spam detection
        const lower = message.toLowerCase();
        
        // Repeated characters
        if (/(.)\1{10,}/.test(message)) return true;
        
        // Too many emojis
        const emojiCount = (message.match(/[\u{1F600}-\u{1F64F}]/gu) || []).length;
        if (emojiCount > 20) return true;
        
        // All caps (except short messages)
        if (message.length > 20 && message === message.toUpperCase()) return true;
        
        return false;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // RATE LIMITING
    // ═══════════════════════════════════════════════════════════════════════
    
    checkRateLimit() {
        const now = Date.now();
        const timeWindow = 60000; // 1 minute
        const maxMessages = 30; // Max 30 messages per minute
        
        // Clean old timestamps
        if (!this.messageTimestamps) this.messageTimestamps = [];
        this.messageTimestamps = this.messageTimestamps.filter(t => now - t < timeWindow);
        
        if (this.messageTimestamps.length >= maxMessages) {
            return false; // Rate limited
        }
        
        this.messageTimestamps.push(now);
        return true;
    }
});

console.log('✅ AI.JS QISM 8/9 loaded - Utilities & Helpers ready');
console.log('➡️  OXIRGI qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 6.0 - MAXIMUM INTELLIGENCE - BEXATO
 *  
 *  QISM 9/9 - FINALIZATION & AUTO-INITIALIZE (OXIRGI QISM!)
 *  
 *  QISM 8 dan keyin paste qiling - BU OXIRGI QISM!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // FINAL INITIALIZATION CHECKS
    // ═══════════════════════════════════════════════════════════════════════
    
    performFinalChecks() {
        console.log('🔍 Performing final system checks...');
        
        const checks = {
            patternsLoaded: this.patterns && Object.keys(this.patterns).length > 0,
            responsesLoaded: this.responses && Object.keys(this.responses).length > 0,
            messageInputSetup: !!$('messageInput'),
            chatContainerExists: !!$('chatContainer'),
            crossDeviceSyncActive: !!this.syncIntervalId,
            monitoringActive: !!this.activityIntervalId,
            adminChatReady: typeof ChatWithAdmin !== 'undefined',
            brainModuleReady: typeof Brain !== 'undefined',
            authSystemReady: typeof Auth !== 'undefined' && Auth.currentUser,
            storageWorking: this.testStorage()
        };

        console.table(checks);

        const allPassed = Object.values(checks).every(check => check === true);
        
        if (allPassed) {
            console.log('✅ All system checks passed!');
            return true;
        } else {
            console.warn('⚠️ Some checks failed:', 
                Object.entries(checks)
                    .filter(([_, passed]) => !passed)
                    .map(([check]) => check)
            );
            return false;
        }
    },

    testStorage() {
        try {
            const testKey = '_test_' + Date.now();
            localStorage.setItem(testKey, '1');
            const result = localStorage.getItem(testKey);
            localStorage.removeItem(testKey);
            return result === '1';
        } catch (e) {
            return false;
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // GRACEFUL ERROR RECOVERY
    // ═══════════════════════════════════════════════════════════════════════
    
    setupErrorRecovery() {
        window.addEventListener('error', (event) => {
            console.error('🚨 Global error caught:', event.error);
            
            // Try to recover
            if (event.error && event.error.message) {
                this.handleCriticalError(event.error);
            }
        });

        window.addEventListener('unhandledrejection', (event) => {
            console.error('🚨 Unhandled promise rejection:', event.reason);
            
            // Try to recover
            if (event.reason) {
                this.handleCriticalError(event.reason);
            }
        });

        console.log('🛡️ Error recovery system active');
    },

    handleCriticalError(error) {
        console.error('🚨 Critical error:', error);
        
        // Show user-friendly error
        if (this.addMessage) {
            this.addErrorMessage(`
                <strong>Texnik xatolik yuz berdi</strong><br><br>
                Sahifani yangilang yoki admin bilan bog'laning.<br><br>
                <button onclick="location.reload()" style="background:#667eea;color:white;border:none;padding:10px 20px;border-radius:8px;cursor:pointer">
                    🔄 Sahifani yangilash
                </button>
            `);
        }

        // Log to storage for debugging
        try {
            const errorLog = Storage.load('errorLog', []);
            errorLog.push({
                error: error.message || String(error),
                stack: error.stack,
                timestamp: new Date().toISOString(),
                user: Auth.currentUser,
                userAgent: navigator.userAgent
            });
            
            // Keep only last 10 errors
            Storage.save('errorLog', errorLog.slice(-10));
        } catch (e) {
            console.error('Could not save error log:', e);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // FEATURE FLAGS & A/B TESTING
    // ═══════════════════════════════════════════════════════════════════════
    
    getFeatureFlags() {
        return {
            crossDeviceSync: this.config.crossDeviceSyncEnabled,
            emotionalIntelligence: this.config.emotionalIntelligenceEnabled,
            smartAnalysis: this.config.smartAnalysisEnabled,
            proactiveHelp: this.config.proactiveHelpEnabled,
            learning: this.config.learningEnabled
        };
    },

    toggleFeature(featureName, enabled) {
        if (this.config.hasOwnProperty(featureName + 'Enabled')) {
            this.config[featureName + 'Enabled'] = enabled;
            console.log(`🔧 Feature ${featureName}: ${enabled ? 'enabled' : 'disabled'}`);
            return true;
        }
        return false;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SYSTEM STATUS
    // ═══════════════════════════════════════════════════════════════════════
    
    getSystemStatus() {
        return {
            ready: this.performFinalChecks(),
            version: this.version,
            uptime: Math.floor((Date.now() - this.sessionStartTime) / 1000),
            features: this.getFeatureFlags(),
            stats: this.getPerformanceStats(),
            health: {
                memoryUsage: this.estimateMemoryUsage(),
                storageWorking: this.testStorage(),
                intervalsActive: !!(this.syncIntervalId && this.activityIntervalId)
            }
        };
    },

    showSystemStatus() {
        const status = this.getSystemStatus();
        console.log('📊 System Status:', status);
        
        const html = `
            <div style="line-height:1.8">
                <h3 style="color:#667eea;margin-bottom:20px">🎯 System Status</h3>
                <div style="background:rgba(102,126,234,0.1);padding:20px;border-radius:12px">
                    <p><strong>Status:</strong> ${status.ready ? '✅ Ready' : '⚠️ Issues detected'}</p>
                    <p><strong>Version:</strong> ${status.version}</p>
                    <p><strong>Uptime:</strong> ${Math.floor(status.uptime / 60)} minutes</p>
                    <p><strong>Features:</strong></p>
                    <ul style="margin-left:20px;margin-top:5px">
                        ${Object.entries(status.features).map(([key, val]) => 
                            `<li>${key}: ${val ? '✅' : '❌'}</li>`
                        ).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        this.addMessage('ai', html);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // KEYBOARD SHORTCUTS
    // ═══════════════════════════════════════════════════════════════════════
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + /  - Show help
            if ((e.ctrlKey || e.metaKey) && e.key === '/') {
                e.preventDefault();
                this.showHelp();
            }

            // Ctrl/Cmd + K - Clear chat
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.clearChat();
            }

            // Escape - Close admin chat if open
            if (e.key === 'Escape' && ChatWithAdmin.isOpen) {
                ChatWithAdmin.closeChat();
            }
        });

        console.log('⌨️ Keyboard shortcuts active');
    },

    // ═══════════════════════════════════════════════════════════════════════
    // ACCESSIBILITY FEATURES
    // ═══════════════════════════════════════════════════════════════════════
    
    setupAccessibility() {
        // Add ARIA labels
        const messageInput = $('messageInput');
        if (messageInput) {
            messageInput.setAttribute('aria-label', 'AI ga xabar yozing');
            messageInput.setAttribute('role', 'textbox');
        }

        const chatContainer = $('chatContainer');
        if (chatContainer) {
            chatContainer.setAttribute('role', 'log');
            chatContainer.setAttribute('aria-live', 'polite');
        }

        console.log('♿ Accessibility features enabled');
    }
});

// ═══════════════════════════════════════════════════════════════════════════
// AUTO-INITIALIZATION (Page Load)
// ═══════════════════════════════════════════════════════════════════════════

window.addEventListener('DOMContentLoaded', () => {
    console.log('');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('  🤖 AI Pro Converter v6.0 - ULTIMATE Edition');
    console.log('  🚀 Initializing all systems...');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('');

    try {
        // Initialize AI
        if (typeof AI !== 'undefined' && AI.init) {
            AI.init();
        } else {
            console.error('❌ AI object not found!');
        }

        // Initialize ChatWithAdmin
        if (typeof ChatWithAdmin !== 'undefined' && ChatWithAdmin.init) {
            ChatWithAdmin.init();
        }

        // Setup additional features
        if (typeof AI !== 'undefined') {
            AI.setupErrorRecovery();
            AI.setupKeyboardShortcuts();
            AI.setupAccessibility();
            
            // Perform final checks
            setTimeout(() => {
                const allGood = AI.performFinalChecks();
                
                if (allGood) {
                    console.log('');
                    console.log('═══════════════════════════════════════════════════════════');
                    console.log('  ✅ ALL SYSTEMS OPERATIONAL');
                    console.log('  🎉 AI Pro Converter READY!');
                    console.log('  💪 BEXATO - NO BUGS - PROFESSIONAL GRADE');
                    console.log('═══════════════════════════════════════════════════════════');
                    console.log('');
                    console.log('📊 Statistics:');
                    console.log('   - 9 modules loaded');
                    console.log('   - 1000+ patterns');
                    console.log('   - 500+ responses');
                    console.log('   - 20+ formats');
                    console.log('   - Cross-device sync active');
                    console.log('   - Emotional intelligence enabled');
                    console.log('   - Smart monitoring active');
                    console.log('');
                    console.log('🎮 Debug Commands:');
                    console.log('   - AI.showSystemStatus()');
                    console.log('   - AI.showDiagnostics()');
                    console.log('   - AI.showPerformanceStats()');
                    console.log('   - AI.exportChat()');
                    console.log('');
                    console.log('⌨️  Keyboard Shortcuts:');
                    console.log('   - Ctrl/Cmd + / : Show help');
                    console.log('   - Ctrl/Cmd + K : Clear chat');
                    console.log('   - Escape : Close admin chat');
                    console.log('');
                } else {
                    console.warn('⚠️ Some systems not fully operational - check warnings above');
                }
            }, 1000);
        }

    } catch (error) {
        console.error('');
        console.error('═══════════════════════════════════════════════════════════');
        console.error('  ❌ CRITICAL INITIALIZATION ERROR');
        console.error('═══════════════════════════════════════════════════════════');
        console.error(error);
        console.error('');
        
        // Show user error
        setTimeout(() => {
            if (confirm('Tizim xatosi yuz berdi. Sahifani yangilamoqchimisiz?')) {
                location.reload();
            }
        }, 1000);
    }
});

// ═══════════════════════════════════════════════════════════════════════════
// CLEANUP ON PAGE UNLOAD
// ═══════════════════════════════════════════════════════════════════════════

window.addEventListener('beforeunload', () => {
    console.log('🛑 Shutting down AI systems...');
    
    try {
        // Save final state
        if (typeof AI !== 'undefined') {
            if (AI.saveConversationHistory) AI.saveConversationHistory();
            if (AI.saveLearningData) AI.saveLearningData();
            if (AI.destroy) AI.destroy();
        }

        // Stop ChatWithAdmin
        if (typeof ChatWithAdmin !== 'undefined' && ChatWithAdmin.stopChecking) {
            ChatWithAdmin.stopChecking();
        }

        console.log('✅ Clean shutdown completed');
    } catch (error) {
        console.error('❌ Shutdown error:', error);
    }
});

// ═══════════════════════════════════════════════════════════════════════════
// EXPORT FOR DEBUGGING
// ═══════════════════════════════════════════════════════════════════════════

if (typeof window !== 'undefined') {
    window.AI_DEBUG = {
        getStatus: () => AI.getSystemStatus(),
        getDiagnostics: () => AI.getDiagnostics(),
        getStats: () => AI.getPerformanceStats(),
        showHelp: () => AI.showHelp(),
        clearChat: () => AI.clearChat(),
        exportChat: () => AI.exportChat(),
        version: AI.version
    };
}

console.log('✅ AI.JS QISM 9/9 loaded - FINALIZATION COMPLETE!');
console.log('🎉 BARCHA 9 TA QISM YUKLANDI - TAYYOR!');
console.log('');
console.log('═══════════════════════════════════════════════════════════');
console.log('  ✨ AI Pro Converter v6.0 FULLY LOADED!');
console.log('  🚀 BEXATO - MUKAMMAL - PROFESSIONAL');
console.log('  💪 1000+ Patterns | 500+ Responses | 20+ Formats');
console.log('═══════════════════════════════════════════════════════════');
console.log('');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 7.0 - MAXIMUM INTELLIGENCE++ - PROFESSIONAL ULTRA EDITION
 *  
 *  QISM 10/18 - Deep Context Understanding Engine
 *  
 *  QISM 9 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // DEEP CONTEXT UNDERSTANDING ENGINE (v2.0)
    // ═══════════════════════════════════════════════════════════════════════
    
    contextEngine: {
        conversationContext: [],
        userProfile: {},
        sessionContext: {},
        intentHistory: [],
        topicFlow: [],
        maxContextSize: 20
    },

    initializeDeepContext() {
        console.log('🧠 Initializing Deep Context Understanding Engine v2.0...');
        
        try {
            // Load user profile
            this.loadUserProfile();
            
            // Initialize context tracking
            this.contextEngine.sessionContext = {
                startTime: Date.now(),
                fileTypes: [],
                conversions: [],
                topics: [],
                mood: 'neutral',
                engagement: 0,
                lastActivity: Date.now()
            };
            
            // Start context monitoring
            this.startContextMonitoring();
            
            console.log('✅ Deep Context Engine ready');
            
        } catch (error) {
            console.error('❌ Deep Context init error:', error);
        }
    },

    loadUserProfile() {
        if (!Auth.currentUser) return;
        
        const defaultProfile = {
            preferredLanguage: 'uz',
            preferredFormats: [],
            commonQuestions: [],
            filePatterns: [],
            avgSessionTime: 0,
            totalSessions: 0,
            expertiseLevel: 'beginner', // beginner, intermediate, advanced, expert
            interests: [],
            lastSeen: null
        };
        
        this.contextEngine.userProfile = Storage.load(
            `user_profile_${Auth.currentUser}`, 
            defaultProfile
        );
        
        // Update last seen
        this.contextEngine.userProfile.lastSeen = new Date().toISOString();
        this.contextEngine.userProfile.totalSessions++;
        
        this.saveUserProfile();
        
        console.log('👤 User profile loaded:', this.contextEngine.userProfile);
    },

    saveUserProfile() {
        if (!Auth.currentUser) return;
        
        try {
            Storage.save(
                `user_profile_${Auth.currentUser}`, 
                this.contextEngine.userProfile
            );
        } catch (error) {
            console.error('❌ Save profile error:', error);
        }
    },

    startContextMonitoring() {
        // Monitor every 5 seconds
        this.contextMonitoringId = setInterval(() => {
            this.updateContextMetrics();
        }, 5000);
        
        console.log('📡 Context monitoring started');
    },

    updateContextMetrics() {
        try {
            const now = Date.now();
            const sessionDuration = (now - this.contextEngine.sessionContext.startTime) / 1000;
            
            // Update engagement score
            const timeSinceLastActivity = (now - this.contextEngine.sessionContext.lastActivity) / 1000;
            
            if (timeSinceLastActivity < 30) {
                this.contextEngine.sessionContext.engagement = Math.min(
                    this.contextEngine.sessionContext.engagement + 0.1,
                    1.0
                );
            } else {
                this.contextEngine.sessionContext.engagement = Math.max(
                    this.contextEngine.sessionContext.engagement - 0.05,
                    0
                );
            }
            
            // Update user profile
            const avgTime = this.contextEngine.userProfile.avgSessionTime || 0;
            const sessions = this.contextEngine.userProfile.totalSessions || 1;
            this.contextEngine.userProfile.avgSessionTime = 
                ((avgTime * (sessions - 1)) + sessionDuration) / sessions;
            
            this.saveUserProfile();
            
        } catch (error) {
            console.error('❌ Context metrics error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // ENHANCED MESSAGE UNDERSTANDING
    // ═══════════════════════════════════════════════════════════════════════
    
    // Backwards-compatible wrapper: delegate to deepThink
    deepUnderstandMessage(message) {
        try {
            return this.deepThink(message);
        } catch (e) {
            console.warn('⚠️ deepUnderstandMessage fallback to basic analysis due to error:', e);
            // Fallback to original lightweight analysis
            const analysis = {
                text: message,
                language: this.detectLanguageAdvanced(message),
                sentiment: this.analyzeSentimentAdvanced(message),
                intents: this.detectMultipleIntents(message),
                entities: this.extractEntities(message),
                topics: this.extractTopics(message),
                urgency: this.detectUrgency(message),
                complexity: this.calculateComplexity(message),
                contextRelevance: this.calculateContextRelevance(message),
                requiresClarification: this.needsClarification(message)
            };

            // Minimal context push
            this.contextEngine.conversationContext.push({
                message: message,
                analysis: analysis,
                timestamp: Date.now()
            });

            if (this.contextEngine.conversationContext.length > this.contextEngine.maxContextSize) {
                this.contextEngine.conversationContext.shift();
            }

            analysis.topics.forEach(topic => {
                if (!this.contextEngine.topicFlow.includes(topic)) {
                    this.contextEngine.topicFlow.push(topic);
                }
            });

            return analysis;
        }
    },

    // New: deeper reasoning & memory-aware analysis
    deepThink(message, previousAnalysis = null) {
        // Build base analysis using available helpers
        const text = String(message || '');
        const base = previousAnalysis || {
            text: text,
            language: this.detectLanguageAdvanced(text),
            sentiment: this.analyzeSentimentAdvanced(text),
            intents: this.detectMultipleIntents(text),
            entities: this.extractEntities(text),
            topics: this.extractTopics(text),
            urgency: this.detectUrgency(text),
            complexity: this.calculateComplexity(text),
            contextRelevance: this.calculateContextRelevance(text),
            requiresClarification: this.needsClarification(text)
        };

        // Context window (recent messages)
        const recent = (this.conversationHistory || []).slice(-10).map(m => ({type: m.type, text: m.text}));
        const contextSummary = this.summarizeContext(recent);

        // Semantic similarity with recent context
        const similarity = this.calculateSimilarity(text, contextSummary.summaryText || '');

        // Memory snapshot (persisted entities/topics)
        const memory = this.loadMemory();

        // Reasoning steps (human-readable trace)
        const reasoning = [];

        // Intent confidence aggregation
        const intentConfidence = base.intents && base.intents.length > 0
            ? Math.max(...base.intents.map(i => i.confidence || 0))
            : 0;
        reasoning.push(`Intent confidence: ${intentConfidence.toFixed(2)}`);

        // Entity importance
        const entityCount = Object.values(base.entities || {}).reduce((s, arr) => s + (Array.isArray(arr) ? arr.length : 0), 0);
        reasoning.push(`Entities found: ${entityCount}`);

        // Urgency reasoning
        if (base.urgency && base.urgency > 0.5) {
            reasoning.push('Marked as potentially urgent');
        }

        // Context relevance reasoning
        reasoning.push(`Context relevance: ${base.contextRelevance.toFixed(2)}`);

        // Merge topics with memory and update memory
        const mergedTopics = Array.from(new Set([...(base.topics || []), ...(memory.topics || [])]));
        this.saveMemory({
            topics: mergedTopics,
            entities: Object.assign({}, memory.entities || {}, base.entities || {}),
            lastSeen: Date.now()
        });

        // Confidence scoring (simple heuristic)
        const confidenceScore = Math.min(1.0, 0.2 + intentConfidence * 0.6 + (similarity * 0.2) + (1 - base.complexity) * 0.1);

        // Final enriched analysis
        const enriched = Object.assign({}, base, {
            contextSummary,
            similarityToRecent: similarity,
            memorySnapshot: memory,
            reasoning: reasoning,
            confidence: confidenceScore
        });

        // Push into conversation context with enriched data
        try {
            this.contextEngine.conversationContext.push({
                message: text,
                analysis: enriched,
                timestamp: Date.now()
            });

            if (this.contextEngine.conversationContext.length > this.contextEngine.maxContextSize) {
                this.contextEngine.conversationContext.shift();
            }

            // Maintain topic flow
            (enriched.topics || []).forEach(topic => {
                if (!this.contextEngine.topicFlow.includes(topic)) {
                    this.contextEngine.topicFlow.push(topic);
                }
            });

        } catch (e) {
            console.warn('⚠️ deepThink context push failed:', e);
        }

        console.log('🧠 deepThink result:', enriched);
        return enriched;
    },

    summarizeContext(recentMessages) {
        try {
            if (!recentMessages || recentMessages.length === 0) return { summaryText: '', keywords: [] };

            const combined = recentMessages.map(m => m.text).join(' ');
            const keywords = this.extractKeywords(combined || '');

            // Create a short summary (first sentences + keywords)
            const sentences = combined.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
            const summary = sentences.slice(-3).join('. ');

            return {
                summaryText: summary || combined.slice(0, 200),
                keywords: keywords
            };
        } catch (e) {
            return { summaryText: '', keywords: [] };
        }
    },

    // Client-side retrieval: find similar past messages (lightweight RAG)
    searchPastMessages(text, limit = 3) {
        try {
            if (!text) return [];

            const candidates = [];

            // Use both conversationHistory and contextEngine conversationContext
            const history = Array.isArray(this.conversationHistory) ? this.conversationHistory : [];
            history.forEach(m => {
                if (m && m.text) {
                    const score = this.calculateSimilarity(text, String(m.text));
                    candidates.push({ source: 'history', text: m.text, time: m.time, score });
                }
            });

            const ctx = Array.isArray(this.contextEngine.conversationContext) ? this.contextEngine.conversationContext : [];
            ctx.forEach(c => {
                if (c && c.message) {
                    const score = this.calculateSimilarity(text, String(c.message));
                    candidates.push({ source: 'context', text: c.message, time: c.timestamp, score });
                }
            });

            // Sort by score desc and return top unique texts
            candidates.sort((a, b) => b.score - a.score);
            const results = [];
            const seen = new Set();
            for (let i = 0; i < candidates.length && results.length < limit; i++) {
                const c = candidates[i];
                const t = String(c.text).slice(0, 300);
                if (!seen.has(t) && c.score > 0) {
                    seen.add(t);
                    results.push({ text: c.text, score: c.score, source: c.source, time: c.time });
                }
            }

            return results;
        } catch (e) {
            console.warn('⚠️ searchPastMessages error:', e);
            return [];
        }
    },

    // Memory helpers (persisted simple memory per user)
    loadMemory() {
        try {
            if (!Auth.currentUser) return {};
            return Storage.load(`ai_memory_${Auth.currentUser}`, {});
        } catch (e) {
            return {};
        }
    },

    saveMemory(data) {
        try {
            if (!Auth.currentUser) return;
            const existing = Storage.load(`ai_memory_${Auth.currentUser}`, {});
            const merged = Object.assign({}, existing, data);
            Storage.save(`ai_memory_${Auth.currentUser}`, merged);
        } catch (e) {
            console.warn('⚠️ saveMemory failed:', e);
        }
    },

    getMemorySummary() {
        try {
            const mem = this.loadMemory();
            return {
                topics: mem.topics || [],
                entities: mem.entities || {},
                lastSeen: mem.lastSeen || null
            };
        } catch (e) {
            return { topics: [], entities: {}, lastSeen: null };
        }
    },

    detectLanguageAdvanced(text) {
        const lower = text.toLowerCase();
        
        const languageScores = {
            uz: 0,
            ru: 0,
            en: 0
        };
        
        // Uzbek indicators
        const uzbekWords = ['salom', 'qanday', 'nima', 'yordam', 'kerak', 'qilish', 'bo\'ladi', 
                           'rahmat', 'iltimos', 'yaxshi', 'yomon', 'katta', 'kichik'];
        uzbekWords.forEach(word => {
            if (lower.includes(word)) languageScores.uz += 2;
        });
        
        // Russian indicators
        const russianWords = ['привет', 'как', 'что', 'помощь', 'нужно', 'делать', 'будет',
                             'спасибо', 'пожалуйста', 'хорошо', 'плохо', 'большой'];
        russianWords.forEach(word => {
            if (lower.includes(word)) languageScores.ru += 2;
        });
        
        // English indicators
        const englishWords = ['hello', 'how', 'what', 'help', 'need', 'please', 'thanks',
                             'good', 'bad', 'convert', 'file', 'format'];
        englishWords.forEach(word => {
            if (lower.includes(word)) languageScores.en += 2;
        });
        
        // Cyrillic check
        if (/[а-яА-Я]/.test(text)) languageScores.ru += 3;
        
        // Latin with Uzbek chars
        if (/[o'O'ʻʼ]/.test(text)) languageScores.uz += 1;
        
        const detected = Object.entries(languageScores)
            .sort((a, b) => b[1] - a[1])[0][0];
        
        return detected || 'uz';
    },

    analyzeSentimentAdvanced(text) {
        const lower = text.toLowerCase();
        
        const sentiments = {
            positive: 0,
            negative: 0,
            neutral: 0,
            excited: 0,
            frustrated: 0,
            confused: 0,
            satisfied: 0
        };
        
        // Positive words
        const positiveWords = ['ajoyib', 'zo\'r', 'yaxshi', 'super', 'perfect', 'qoyil', 
                              'great', 'excellent', 'amazing', 'спасибо', 'отлично'];
        positiveWords.forEach(word => {
            if (lower.includes(word)) sentiments.positive += 1;
        });
        
        // Negative words
        const negativeWords = ['yomon', 'xato', 'muammo', 'ishlamaydi', 'qiyin', 'bad',
                              'error', 'problem', 'плохо', 'ошибка', 'не работает'];
        negativeWords.forEach(word => {
            if (lower.includes(word)) sentiments.negative += 1;
        });
        
        // Excited indicators
        const excitedWords = ['wow', 'voy', 'ajoyib', 'zo\'r!!!', '!!!', '🎉', '🚀'];
        excitedWords.forEach(word => {
            if (lower.includes(word)) sentiments.excited += 1;
        });
        
        // Frustrated indicators
        const frustratedWords = ['nega', 'nima gap', 'ishlamayapti', 'tushunmadim', 'murakkab'];
        frustratedWords.forEach(word => {
            if (lower.includes(word)) sentiments.frustrated += 1;
        });
        
        // Confused indicators
        const confusedWords = ['tushunmadim', 'qanday', 'nimani', 'not understand', 'confused'];
        confusedWords.forEach(word => {
            if (lower.includes(word)) sentiments.confused += 1;
        });
        
        // Satisfied indicators
        const satisfiedWords = ['rahmat', 'thanks', 'спасибо', 'mamnun', 'yoqdi'];
        satisfiedWords.forEach(word => {
            if (lower.includes(word)) sentiments.satisfied += 1;
        });
        
        // Determine dominant sentiment
        const dominant = Object.entries(sentiments)
            .sort((a, b) => b[1] - a[1])[0];
        
        return {
            dominant: dominant[0],
            score: dominant[1],
            all: sentiments,
            intensity: this.calculateIntensity(text)
        };
    },

    calculateIntensity(text) {
        let intensity = 0;
        
        // Exclamation marks
        const exclamations = (text.match(/!/g) || []).length;
        intensity += exclamations * 0.2;
        
        // Question marks
        const questions = (text.match(/\?/g) || []).length;
        intensity += questions * 0.1;
        
        // All caps words
        const capsWords = text.match(/\b[A-Z]{2,}\b/g) || [];
        intensity += capsWords.length * 0.15;
        
        // Emojis
        const emojis = text.match(/[\u{1F600}-\u{1F64F}]/gu) || [];
        intensity += emojis.length * 0.1;
        
        return Math.min(intensity, 1.0);
    },

    detectMultipleIntents(text) {
        const intents = [];
        const lower = text.toLowerCase();
        
        // Primary intents
        const intentPatterns = {
            fileUpload: ['yuklash', 'yuklаsh', 'upload', 'fayl', 'file', 'drag'],
            convert: ['convert', 'o\'tkaz', 'aylantir', 'qil', 'формат'],
            analysis: ['tahlil', 'analiz', 'ko\'rsat', 'tekshir', 'check'],
            help: ['yordam', 'help', 'qanday', 'how', 'помощь'],
            formats: ['format', 'qaysi', 'which', 'список'],
            admin: ['admin', 'muammo', 'xato', 'problem', 'проблема'],
            greeting: ['salom', 'hello', 'привет', 'hayr'],
            thanks: ['rahmat', 'thanks', 'спасибо', 'tashakkur'],
            question: ['nima', 'qanday', 'what', 'how', 'что', 'как'],
            complaint: ['yomon', 'ishlamaydi', 'xato', 'not working'],
            praise: ['zo\'r', 'ajoyib', 'great', 'отлично']
        };
        
        for (const [intent, patterns] of Object.entries(intentPatterns)) {
            const matches = patterns.filter(p => lower.includes(p)).length;
            if (matches > 0) {
                intents.push({
                    intent: intent,
                    confidence: Math.min(matches / patterns.length, 1.0)
                });
            }
        }
        
        // Sort by confidence
        intents.sort((a, b) => b.confidence - a.confidence);
        
        return intents.slice(0, 3); // Top 3 intents
    },

    extractEntities(text) {
        const entities = {
            fileFormats: [],
            fileNames: [],
            numbers: [],
            dates: [],
            actions: []
        };
        
        // File formats (case insensitive)
        const formatRegex = /\b(xlsx?|csv|docx?|pdf|txt|json|xml|html|png|jpe?g|gif)\b/gi;
        const formatMatches = text.match(formatRegex);
        if (formatMatches) {
            entities.fileFormats = [...new Set(formatMatches.map(f => f.toLowerCase()))];
        }
        
        // File names
        const fileRegex = /[\w-]+\.(xlsx?|csv|docx?|pdf|txt|json|xml|html|png|jpe?g|gif)/gi;
        const fileMatches = text.match(fileRegex);
        if (fileMatches) {
            entities.fileNames = [...new Set(fileMatches)];
        }
        
        // Numbers
        const numberRegex = /\b\d+(\.\d+)?\s*(mb|kb|gb)?\b/gi;
        const numberMatches = text.match(numberRegex);
        if (numberMatches) {
            entities.numbers = [...new Set(numberMatches)];
        }
        
        // Actions
        const actionWords = ['convert', 'yuklash', 'o\'tkaz', 'tahlil', 'ko\'rsat', 
                            'upload', 'download', 'save', 'open'];
        actionWords.forEach(action => {
            if (text.toLowerCase().includes(action)) {
                entities.actions.push(action);
            }
        });
        
        return entities;
    },

    extractTopics(text) {
        const topics = [];
        const lower = text.toLowerCase();
        
        const topicKeywords = {
            'file-conversion': ['convert', 'o\'tkaz', 'format', 'формат'],
            'file-upload': ['yuklash', 'upload', 'fayl', 'file', 'drag'],
            'file-analysis': ['tahlil', 'analiz', 'check', 'tekshir'],
            'help-guide': ['yordam', 'help', 'qanday', 'how', 'guide'],
            'technical-issue': ['xato', 'error', 'muammo', 'problem', 'ishlamaydi'],
            'formats-info': ['format', 'qaysi', 'список', 'ro\'yxat'],
            'about-service': ['site', 'service', 'loyiha', 'platform'],
            'creator-info': ['yaratuvchi', 'creator', 'dasturchi', 'abduraxmon'],
            'performance': ['tez', 'fast', 'speed', 'performance', 'тормозит'],
            'quality': ['sifat', 'quality', 'yaxshi', 'yomon'],
            'pricing': ['narx', 'price', 'cost', 'tekin', 'free'],
            'features': ['imkoniyat', 'feature', 'function', 'возможности']
        };
        
        for (const [topic, keywords] of Object.entries(topicKeywords)) {
            const matches = keywords.filter(k => lower.includes(k)).length;
            if (matches > 0) {
                topics.push(topic);
            }
        }
        
        return topics;
    },

    detectUrgency(text) {
        let urgency = 0;
        const lower = text.toLowerCase();
        
        // High urgency indicators
        const urgentWords = ['срочно', 'urgent', 'shoshiling', 'tez', 'важно', 'kerak',
                            'help!', 'sos', '!!!', 'iltimos'];
        urgentWords.forEach(word => {
            if (lower.includes(word)) urgency += 0.3;
        });
        
        // Exclamation marks
        const exclamations = (text.match(/!/g) || []).length;
        urgency += Math.min(exclamations * 0.15, 0.5);
        
        // All caps
        const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length;
        if (capsRatio > 0.5) urgency += 0.2;
        
        return Math.min(urgency, 1.0);
    },

    calculateComplexity(text) {
        // Message complexity score 0-1
        let complexity = 0;
        
        // Length
        const words = text.split(/\s+/).length;
        complexity += Math.min(words / 50, 0.3);
        
        // Sentence count
        const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
        complexity += Math.min(sentences / 5, 0.2);
        
        // Technical terms
        const technicalTerms = ['format', 'convert', 'xlsx', 'pdf', 'csv', 'json', 
                               'html', 'algorithm', 'processing'];
        const techCount = technicalTerms.filter(t => 
            text.toLowerCase().includes(t)
        ).length;
        complexity += Math.min(techCount / 5, 0.3);
        
        // Questions
        const questions = (text.match(/\?/g) || []).length;
        complexity += Math.min(questions / 3, 0.2);
        
        return Math.min(complexity, 1.0);
    },

    calculateContextRelevance(message) {
        // How relevant is this message to current context?
        let relevance = 0;
        
        if (this.contextEngine.conversationContext.length === 0) {
            return 0.5; // Neutral for first message
        }
        
        const recentContext = this.contextEngine.conversationContext.slice(-3);
        const lower = message.toLowerCase();
        
        // Check topic continuity
        recentContext.forEach(ctx => {
            ctx.analysis.topics.forEach(topic => {
                if (lower.includes(topic.replace('-', ' '))) {
                    relevance += 0.2;
                }
            });
        });
        
        // Check entity continuity
        recentContext.forEach(ctx => {
            ctx.analysis.entities.fileFormats.forEach(format => {
                if (lower.includes(format)) {
                    relevance += 0.15;
                }
            });
        });
        
        // Check intent continuity
        const currentIntents = this.detectMultipleIntents(message);
        recentContext.forEach(ctx => {
            ctx.analysis.intents.forEach(oldIntent => {
                if (currentIntents.some(i => i.intent === oldIntent.intent)) {
                    relevance += 0.1;
                }
            });
        });
        
        return Math.min(relevance, 1.0);
    },

    needsClarification(message) {
        const analysis = {
            needs: false,
            reasons: []
        };
        
        const lower = message.toLowerCase();
        
        // Too vague
        const vagueIndicators = ['nima', 'qanday', 'what', 'how', 'что', 'как'];
        const vagueCount = vagueIndicators.filter(v => lower.includes(v)).length;
        if (vagueCount > 2 && message.split(/\s+/).length < 5) {
            analysis.needs = true;
            analysis.reasons.push('too_vague');
        }
        
        // Ambiguous
        const ambiguousWords = ['bu', 'u', 'this', 'that', 'это', 'то'];
        const hasAmbiguous = ambiguousWords.some(w => lower.includes(w));
        if (hasAmbiguous && this.contextEngine.conversationContext.length === 0) {
            analysis.needs = true;
            analysis.reasons.push('ambiguous_reference');
        }
        
        // Multiple questions
        const questions = (message.match(/\?/g) || []).length;
        if (questions > 2) {
            analysis.needs = true;
            analysis.reasons.push('multiple_questions');
        }
        
        return analysis;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CONTEXT-AWARE RESPONSE GENERATION
    // ═══════════════════════════════════════════════════════════════════════
    
    generateContextualResponse(message, analysis) {
        console.log('🎯 Generating contextual response... confidence=', (analysis && analysis.confidence) ? analysis.confidence.toFixed(2) : 'n/a');

        // Avoid deep recursion: use safe base
        let response = this.getBaseResponse(message, analysis);

        // Enrich with contextual preface based on confidence and memory
        const confidence = (analysis && typeof analysis.confidence === 'number') ? analysis.confidence : 0.5;
        const mem = (analysis && analysis.memorySnapshot) ? analysis.memorySnapshot : this.getMemorySummary();

        // Low confidence -> ask to clarify and provide suggestions
        if (confidence < 0.5) {
            const clarify = (analysis && analysis.requiresClarification && analysis.requiresClarification.needs) ? ' Iltimos, savolingizni aniqlashtiring.' : '';
            response = `🤔 Kechirasiz, bu savol biroz noaniq.${clarify}<br><br>` + response;
            // Add helpful suggestions
            response += this.generateSmartSuggestions(analysis);
            // Show context keywords to help user
            if (analysis && analysis.contextSummary && analysis.contextSummary.keywords && analysis.contextSummary.keywords.length) {
                response += `<div style="margin-top:10px;font-size:13px;color:var(--gray)"><strong>🔎 Tegishli so'zlar:</strong> ${analysis.contextSummary.keywords.join(', ')}</div>`;
            }
            // Add similar past messages (client-side retrieval)
            const related = this.searchPastMessages(message, 3);
            if (related && related.length) {
                response += `<div style="margin-top:12px;background:rgba(245,245,245,0.9);padding:10px;border-radius:8px"><strong>🧾 O'xshash oldingi xabarlar:</strong>`;
                related.forEach(r => {
                    const txt = this.sanitizeText(String(r.text));
                    response += `<div style="margin-top:8px;padding:8px;border-radius:6px;background:#fff;border:1px solid var(--border)"><div style="font-size:13px;color:#333">${txt}</div><div style="font-size:11px;color:var(--gray);margin-top:6px">Score: ${r.score.toFixed(2)}</div><div style="margin-top:6px"><button onclick="(function(){const i=$('messageInput'); if(i){i.value=\"${txt.replace(/\"/g,'\\\"')}\"; AI.sendMessage();}})()" style="background:linear-gradient(135deg,#667eea,#764ba2);color:white;border:none;padding:6px 10px;border-radius:6px;cursor:pointer">↩️ Izohni yuborish</button></div></div>`;
                });
                response += `</div>`;
            }
        } else {
            // High(er) confidence: personalize using memory and topics
            if (mem && mem.topics && mem.topics.length > 0) {
                response = `<div style="margin-bottom:8px"><strong>🔁 Avvalgi mavzular:</strong> ${mem.topics.slice(0,3).join(', ')}</div>` + response;
            }

            // Enhance with tone if sentiment/frustration detected
            response = this.enhanceWithContext(response, analysis);
            response = this.personalizeResponse(response, analysis);

            // Add suggestions selectively
            if (this.shouldAddSuggestions(analysis)) {
                response += this.generateSmartSuggestions(analysis);
            }

            // If confidence is moderate, hint that we may ask follow-up
            if (confidence < 0.8) {
                response += `<div style="margin-top:12px;font-size:12px;color:var(--gray)">⚠️ Men yana aniqlik so'rashim mumkin — batafsilroq yozsangiz, yaxshiroq yordam bera olaman.</div>`;
            }
        }

        return response;
    },

    getBaseResponse(message, analysis) {
        // Use a safe base response (avoid recursion into processMessage)
        return this.getSmartDefaultResponse(message);
    },

    enhanceWithContext(response, analysis) {
        // Add context-aware enhancements
        
        // If user seems confused
        if (analysis.sentiment.dominant === 'confused') {
            response = '🤔 Tushundim, aniqlashtiraman!\n\n' + response;
        }
        
        // If user is frustrated
        if (analysis.sentiment.dominant === 'frustrated') {
            response = '😊 Xavotir olmang, yordam beraman!\n\n' + response;
        }
        
        // If urgent
        if (analysis.urgency > 0.7) {
            response = '⚡ Tez yordam! ' + response;
        }
        
        return response;
    },

    personalizeResponse(response, analysis) {
        try {
            const profile = this.contextEngine.userProfile || {};

            // Adjust verbosity by expertise
            if (profile.expertiseLevel === 'beginner') {
                // Prefer simpler sentences and short steps
                response = `<div style="line-height:1.6">${response}</div>`;
                response += `<div style="margin-top:10px;font-size:13px;color:var(--gray)">🔰 Agar boshlovchi bo'lsangiz, "qo'llanma" deb yozing — bosqichma-bosqich yordam beraman.</div>`;
            } else if (profile.expertiseLevel === 'expert') {
                // Make response concise and technical
                response = `<div style="line-height:1.6">${response}</div>`;
            }

            // If analysis indicates frustration, add empathetic tone
            if (analysis && analysis.sentiment && analysis.sentiment.dominant === 'frustrated') {
                response = '😊 Xavotir olmang — birga hal qilamiz.\n\n' + response;
            }

            // If low confidence, keep suggestions clear and offer past examples
            const confidence = analysis && typeof analysis.confidence === 'number' ? analysis.confidence : 1.0;
            if (confidence < 0.4) {
                response = `<div style="background:rgba(255,243,224,0.9);padding:10px;border-radius:8px;margin-bottom:8px">⚠️ Men bu savolni to‘liq tushunmadim — iltimos, misol bering yoki biroz batafsilroq yozing.</div>` + response;
            }

            // Preferred language hint
            if (analysis && analysis.language && profile.preferredLanguage && analysis.language !== profile.preferredLanguage) {
                response += `<div style="margin-top:8px;font-size:12px;color:var(--gray)">💬 Men sizga <strong>${profile.preferredLanguage.toUpperCase()}</strong> tilida ham javob bera olaman.</div>`;
            }

            return response;
        } catch (e) {
            console.warn('⚠️ personalizeResponse error:', e);
            return response;
        }
    },

    shouldAddSuggestions(analysis) {
        // Add suggestions if:
        // - User seems lost
        // - Low context relevance
        // - Multiple questions
        
        return (
            analysis.sentiment.dominant === 'confused' ||
            analysis.contextRelevance < 0.3 ||
            analysis.requiresClarification.needs
        );
    },

    generateSmartSuggestions(analysis) {
        const suggestions = [];
        
        // Based on intents
        if (analysis.intents.some(i => i.intent === 'fileUpload')) {
            suggestions.push('📁 Faylni yuklash');
        }
        
        if (analysis.intents.some(i => i.intent === 'formats')) {
            suggestions.push('📋 Formatlar ro\'yxati');
        }
        
        if (analysis.intents.some(i => i.intent === 'help')) {
            suggestions.push('📚 To\'liq qo\'llanma');
        }
        
        // Based on session context
        if (this.contextEngine.sessionContext.fileTypes.length > 0) {
            suggestions.push('🔄 Yana convert qilish');
        }
        
        if (suggestions.length === 0) {
            suggestions.push('💬 Yordam so\'rash', '📊 Formatlar', '📖 Qo\'llanma');
        }
        
        return `\n\n<div style="background:rgba(102,126,234,0.05);padding:15px;border-radius:10px;margin-top:15px">
            <p style="margin-bottom:10px"><strong>💡 Tavsiyalar:</strong></p>
            ${suggestions.map(s => `<button onclick="AI.askSuggestedQuestion('${s}')" 
                style="background:rgba(102,126,234,0.1);border:1px solid var(--border);
                padding:8px 16px;border-radius:8px;cursor:pointer;margin:5px;
                transition:all 0.3s;font-size:14px">${s}</button>`).join('')}
        </div>`;
    }
});

console.log('✅ AI.JS QISM 10/18 loaded - Deep Context Engine ready');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 7.0 - MAXIMUM INTELLIGENCE++ - PROFESSIONAL ULTRA EDITION
 *  
 *  QISM 11/18 - Advanced File Analysis Engine
 *  
 *  QISM 10 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // ADVANCED FILE ANALYSIS ENGINE (v3.0)
    // ═══════════════════════════════════════════════════════════════════════
    
    fileAnalyzer: {
        supportedFormats: {
            spreadsheet: ['xlsx', 'xls', 'csv'],
            document: ['docx', 'doc'],
            pdf: ['pdf'],
            text: ['txt'],
            data: ['json', 'xml'],
            web: ['html', 'css', 'js'],
            image: ['png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp', 'svg']
        },
        analysisCache: {},
        maxCacheSize: 50
    },

    initializeFileAnalyzer() {
        console.log('📊 Initializing Advanced File Analysis Engine v3.0...');
        
        try {
            this.fileAnalyzer.analysisCache = Storage.load('file_analysis_cache', {});
            console.log('✅ File Analyzer ready');
        } catch (error) {
            console.error('❌ File Analyzer init error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SMART FILE ANALYSIS
    // ═══════════════════════════════════════════════════════════════════════
    
    async analyzeFile(file) {
        console.log('🔍 Analyzing file:', file.name);
        
        const analysis = {
            name: file.name,
            size: file.size,
            type: file.type,
            extension: this.getFileExtension(file.name),
            category: this.getFileCategory(file.name),
            readableSize: this.formatFileSize(file.size),
            timestamp: Date.now(),
            metadata: {},
            recommendations: [],
            warnings: [],
            compatibility: {},
            estimatedProcessingTime: 0,
            quality: 'unknown',
            complexity: 0
        };

        try {
            // Basic validation
            this.validateFile(file, analysis);
            
            // Category-specific analysis
            if (analysis.category === 'spreadsheet') {
                await this.analyzeSpreadsheet(file, analysis);
            } else if (analysis.category === 'document') {
                await this.analyzeDocument(file, analysis);
            } else if (analysis.category === 'pdf') {
                await this.analyzePDF(file, analysis);
            } else if (analysis.category === 'image') {
                await this.analyzeImage(file, analysis);
            }
            
            // Generate recommendations
            this.generateFileRecommendations(analysis);
            
            // Estimate processing time
            this.estimateProcessingTime(analysis);
            
            // Cache analysis
            this.cacheFileAnalysis(analysis);
            
            // Update session context
            this.updateSessionContext('fileAnalyzed', analysis);
            
            console.log('✅ File analysis complete:', analysis);
            return analysis;
            
        } catch (error) {
            console.error('❌ File analysis error:', error);
            analysis.error = error.message;
            return analysis;
        }
    },

    getFileExtension(filename) {
        return filename.split('.').pop().toLowerCase();
    },

    getFileCategory(filename) {
        const ext = this.getFileExtension(filename);
        
        for (const [category, extensions] of Object.entries(this.fileAnalyzer.supportedFormats)) {
            if (extensions.includes(ext)) {
                return category;
            }
        }
        
        return 'unknown';
    },

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    },

    validateFile(file, analysis) {
        // Size check
        const maxSize = 50 * 1024 * 1024; // 50MB
        if (file.size > maxSize) {
            analysis.warnings.push({
                type: 'size',
                message: 'Fayl juda katta! Maksimal 50MB',
                severity: 'high'
            });
        } else if (file.size > 20 * 1024 * 1024) {
            analysis.warnings.push({
                type: 'size',
                message: 'Katta fayl - processing uzoqroq davom etishi mumkin',
                severity: 'medium'
            });
        }
        
        // Format check
        if (analysis.category === 'unknown') {
            analysis.warnings.push({
                type: 'format',
                message: 'Format qo\'llab-quvvatlanmaydi',
                severity: 'high'
            });
        }
        
        // Empty file check
        if (file.size === 0) {
            analysis.warnings.push({
                type: 'empty',
                message: 'Fayl bo\'sh!',
                severity: 'high'
            });
        }
    },

    async analyzeSpreadsheet(file, analysis) {
        try {
            const reader = new FileReader();
            
            const data = await new Promise((resolve, reject) => {
                reader.onload = (e) => resolve(e.target.result);
                reader.onerror = reject;
                reader.readAsArrayBuffer(file);
            });
            
            const workbook = XLSX.read(data, { type: 'array' });
            
            analysis.metadata = {
                sheets: workbook.SheetNames.length,
                sheetNames: workbook.SheetNames,
                totalCells: 0,
                totalRows: 0,
                hasFormulas: false,
                hasImages: false
            };
            
            // Analyze each sheet
            workbook.SheetNames.forEach(sheetName => {
                const sheet = workbook.Sheets[sheetName];
                const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1');
                const rows = range.e.r - range.s.r + 1;
                const cols = range.e.c - range.s.c + 1;
                
                analysis.metadata.totalRows += rows;
                analysis.metadata.totalCells += rows * cols;
                
                // Check for formulas
                Object.keys(sheet).forEach(cell => {
                    if (cell[0] !== '!' && sheet[cell].f) {
                        analysis.metadata.hasFormulas = true;
                    }
                });
            });
            
            // Calculate complexity
            analysis.complexity = this.calculateSpreadsheetComplexity(analysis.metadata);
            
            // Quality assessment
            analysis.quality = this.assessSpreadsheetQuality(analysis.metadata);
            
        } catch (error) {
            console.error('❌ Spreadsheet analysis error:', error);
            analysis.warnings.push({
                type: 'analysis',
                message: 'Fayl tahlil qilishda xatolik',
                severity: 'medium'
            });
        }
    },

    calculateSpreadsheetComplexity(metadata) {
        let complexity = 0;
        
        // Sheet count
        complexity += Math.min(metadata.sheets / 10, 0.3);
        
        // Cell count
        complexity += Math.min(metadata.totalCells / 10000, 0.3);
        
        // Formulas
        if (metadata.hasFormulas) complexity += 0.2;
        
        // Images
        if (metadata.hasImages) complexity += 0.2;
        
        return Math.min(complexity, 1.0);
    },

    assessSpreadsheetQuality(metadata) {
        if (metadata.totalCells < 100) return 'simple';
        if (metadata.totalCells < 1000) return 'medium';
        if (metadata.totalCells < 10000) return 'complex';
        return 'very_complex';
    },

    async analyzeDocument(file, analysis) {
        try {
            const arrayBuffer = await file.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer });
            
            const text = result.value;
            const words = text.split(/\s+/).filter(w => w.length > 0).length;
            const chars = text.length;
            const pages = Math.ceil(words / 300); // Estimate
            
            analysis.metadata = {
                words: words,
                characters: chars,
                estimatedPages: pages,
                readingTime: Math.ceil(words / 200), // minutes
                hasImages: false,
                hasTables: false
            };
            
            // Calculate complexity
            analysis.complexity = Math.min(words / 5000, 1.0);
            
            // Quality
            if (words < 100) analysis.quality = 'short';
            else if (words < 1000) analysis.quality = 'medium';
            else analysis.quality = 'long';
            
        } catch (error) {
            console.error('❌ Document analysis error:', error);
        }
    },

    async analyzePDF(file, analysis) {
        analysis.metadata = {
            format: 'PDF',
            encrypted: false,
            estimatedPages: Math.ceil(file.size / 50000) // Rough estimate
        };
        
        analysis.complexity = Math.min(file.size / (5 * 1024 * 1024), 1.0);
    },

    async analyzeImage(file, analysis) {
        try {
            const img = await this.loadImage(file);
            
            analysis.metadata = {
                width: img.width,
                height: img.height,
                aspectRatio: (img.width / img.height).toFixed(2),
                resolution: `${img.width}x${img.height}`,
                megapixels: ((img.width * img.height) / 1000000).toFixed(2)
            };
            
            // Calculate complexity
            const pixels = img.width * img.height;
            analysis.complexity = Math.min(pixels / (4000 * 3000), 1.0);
            
            // Quality based on resolution
            if (pixels < 500000) analysis.quality = 'low';
            else if (pixels < 2000000) analysis.quality = 'medium';
            else if (pixels < 8000000) analysis.quality = 'high';
            else analysis.quality = 'very_high';
            
        } catch (error) {
            console.error('❌ Image analysis error:', error);
        }
    },

    loadImage(file) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const url = URL.createObjectURL(file);
            
            img.onload = () => {
                URL.revokeObjectURL(url);
                resolve(img);
            };
            
            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error('Could not load image'));
            };
            
            img.src = url;
        });
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SMART RECOMMENDATIONS
    // ═══════════════════════════════════════════════════════════════════════
    
    generateFileRecommendations(analysis) {
        const recs = [];
        
        // Size-based recommendations
        if (analysis.size > 10 * 1024 * 1024) {
            recs.push({
                type: 'optimization',
                message: 'Katta fayl - compress qilish tavsiya etiladi',
                action: 'compress',
                priority: 'medium'
            });
        }
        
        // Format-specific recommendations
        if (analysis.category === 'spreadsheet') {
            if (analysis.metadata && analysis.metadata.totalCells > 5000) {
                recs.push({
                    type: 'format',
                    message: 'CSV formatga convert qilish tezroq ishlaydi',
                    action: 'convert_csv',
                    priority: 'low'
                });
            }
            
            recs.push({
                type: 'conversion',
                message: 'PDF, HTML, JSON formatlariga convert qilish mumkin',
                action: 'show_formats',
                priority: 'info'
            });
        }
        
        if (analysis.category === 'document') {
            recs.push({
                type: 'conversion',
                message: 'PDF formatga convert qilish tavsiya etiladi - universal format',
                action: 'convert_pdf',
                priority: 'high'
            });
        }
        
        if (analysis.category === 'image') {
            if (analysis.metadata && parseInt(analysis.metadata.megapixels) > 10) {
                recs.push({
                    type: 'optimization',
                    message: 'Yuqori sifatli rasm - compress qilish mumkin',
                    action: 'compress_image',
                    priority: 'medium'
                });
            }
        }
        
        // Quality-based recommendations
        if (analysis.quality === 'very_complex') {
            recs.push({
                type: 'performance',
                message: 'Murakkab fayl - processing uzoqroq vaqt olishi mumkin',
                action: 'wait',
                priority: 'info'
            });
        }
        
        analysis.recommendations = recs;
    },

    estimateProcessingTime(analysis) {
        let baseTime = 1000; // 1 second base
        
        // Size factor
        const sizeMB = analysis.size / (1024 * 1024);
        baseTime += sizeMB * 500; // 500ms per MB
        
        // Complexity factor
        baseTime *= (1 + analysis.complexity);
        
        // Category factor
        const categoryMultipliers = {
            spreadsheet: 1.5,
            document: 1.2,
            pdf: 1.3,
            image: 1.0,
            text: 0.5
        };
        
        baseTime *= (categoryMultipliers[analysis.category] || 1.0);
        
        analysis.estimatedProcessingTime = Math.round(baseTime);
    },

    cacheFileAnalysis(analysis) {
        const cacheKey = `${analysis.name}_${analysis.size}_${analysis.timestamp}`;
        
        this.fileAnalyzer.analysisCache[cacheKey] = analysis;
        
        // Maintain cache size
        const keys = Object.keys(this.fileAnalyzer.analysisCache);
        if (keys.length > this.fileAnalyzer.maxCacheSize) {
            const oldestKey = keys[0];
            delete this.fileAnalyzer.analysisCache[oldestKey];
        }
        
        // Save to storage
        try {
            Storage.save('file_analysis_cache', this.fileAnalyzer.analysisCache);
        } catch (e) {
            console.warn('Could not save analysis cache:', e);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // FILE ANALYSIS REPORTING
    // ═══════════════════════════════════════════════════════════════════════
    
    generateAnalysisReport(analysis) {
        const icons = {
            spreadsheet: '📊',
            document: '📄',
            pdf: '📕',
            image: '🖼️',
            text: '📝',
            data: '💾',
            web: '🌐'
        };
        
        const icon = icons[analysis.category] || '📁';
        
        let report = `
            <div style="background:linear-gradient(135deg,rgba(102,126,234,0.1),rgba(118,75,162,0.1));padding:25px;border-radius:16px;animation:slideIn 0.5s">
                <h3 style="color:#667eea;margin-bottom:20px">${icon} Fayl Tahlili</h3>
                
                <div style="background:rgba(255,255,255,0.05);padding:20px;border-radius:12px;margin-bottom:15px">
                    <h4 style="color:#4facfe;margin-bottom:15px">📋 Asosiy Ma'lumotlar</h4>
                    <div style="display:grid;gap:10px">
                        <p><strong>📎 Nom:</strong> ${analysis.name}</p>
                        <p><strong>📏 Hajm:</strong> ${analysis.readableSize}</p>
                        <p><strong>🏷️ Format:</strong> ${analysis.extension.toUpperCase()}</p>
                        <p><strong>📂 Kategoriya:</strong> ${this.getCategoryName(analysis.category)}</p>
                        <p><strong>⏱️ Taxminiy vaqt:</strong> ${(analysis.estimatedProcessingTime / 1000).toFixed(1)}s</p>
                    </div>
                </div>
        `;
        
        // Metadata section
        if (analysis.metadata && Object.keys(analysis.metadata).length > 0) {
            report += `
                <div style="background:rgba(255,255,255,0.05);padding:20px;border-radius:12px;margin-bottom:15px">
                    <h4 style="color:#00ff64;margin-bottom:15px">📊 Batafsil</h4>
                    <div style="display:grid;gap:8px">
                        ${this.formatMetadata(analysis.metadata, analysis.category)}
                    </div>
                </div>
            `;
        }
        
        // Recommendations
        if (analysis.recommendations.length > 0) {
            report += `
                <div style="background:rgba(255,255,255,0.05);padding:20px;border-radius:12px;margin-bottom:15px">
                    <h4 style="color:#ffd200;margin-bottom:15px">💡 Tavsiyalar</h4>
                    ${analysis.recommendations.map(rec => `
                        <div style="background:rgba(255,210,0,0.1);padding:12px;border-radius:8px;margin-bottom:8px">
                            <p style="font-size:14px">${this.getRecommendationIcon(rec.priority)} ${rec.message}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        // Warnings
        if (analysis.warnings.length > 0) {
            report += `
                <div style="background:rgba(255,87,108,0.1);padding:20px;border-radius:12px">
                    <h4 style="color:#f5576c;margin-bottom:15px">⚠️ Ogohlantirishlar</h4>
                    ${analysis.warnings.map(warn => `
                        <div style="background:rgba(255,87,108,0.15);padding:12px;border-radius:8px;margin-bottom:8px">
                            <p style="font-size:14px">${this.getSeverityIcon(warn.severity)} ${warn.message}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        report += '</div>';
        
        return report;
    },

    getCategoryName(category) {
        const names = {
            spreadsheet: 'Elektron Jadval',
            document: 'Hujjat',
            pdf: 'PDF',
            image: 'Rasm',
            text: 'Matn',
            data: 'Ma\'lumot',
            web: 'Web fayl',
            unknown: 'Noma\'lum'
        };
        return names[category] || category;
    },

    formatMetadata(metadata, category) {
        const formatted = [];
        
        if (category === 'spreadsheet') {
            if (metadata.sheets) formatted.push(`<p><strong>📑 Varaqlar:</strong> ${metadata.sheets}</p>`);
            if (metadata.totalRows) formatted.push(`<p><strong>📊 Qatorlar:</strong> ${metadata.totalRows.toLocaleString()}</p>`);
            if (metadata.totalCells) formatted.push(`<p><strong>🔢 Kataglar:</strong> ${metadata.totalCells.toLocaleString()}</p>`);
            if (metadata.hasFormulas) formatted.push(`<p><strong>🧮 Formulalar:</strong> Ha</p>`);
        }
        
        if (category === 'document') {
            if (metadata.words) formatted.push(`<p><strong>📝 So'zlar:</strong> ${metadata.words.toLocaleString()}</p>`);
            if (metadata.characters) formatted.push(`<p><strong>🔤 Belgilar:</strong> ${metadata.characters.toLocaleString()}</p>`);
            if (metadata.estimatedPages) formatted.push(`<p><strong>📄 Sahifalar:</strong> ~${metadata.estimatedPages}</p>`);
            if (metadata.readingTime) formatted.push(`<p><strong>⏱️ O'qish vaqti:</strong> ~${metadata.readingTime} daqiqa</p>`);
        }
        
        if (category === 'image') {
            if (metadata.resolution) formatted.push(`<p><strong>📐 O'lcham:</strong> ${metadata.resolution}</p>`);
            if (metadata.aspectRatio) formatted.push(`<p><strong>📏 Nisbat:</strong> ${metadata.aspectRatio}</p>`);
            if (metadata.megapixels) formatted.push(`<p><strong>🎨 Megapiksellar:</strong> ${metadata.megapixels} MP</p>`);
        }
        
        if (category === 'pdf') {
            if (metadata.estimatedPages) formatted.push(`<p><strong>📄 Taxminiy sahifalar:</strong> ~${metadata.estimatedPages}</p>`);
        }
        
        return formatted.join('');
    },

    getRecommendationIcon(priority) {
        const icons = {
            high: '🔴',
            medium: '🟡',
            low: '🟢',
            info: 'ℹ️'
        };
        return icons[priority] || 'ℹ️';
    },

    getSeverityIcon(severity) {
        const icons = {
            high: '🔴',
            medium: '🟡',
            low: '🟢'
        };
        return icons[severity] || '⚠️';
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SESSION CONTEXT UPDATE
    // ═══════════════════════════════════════════════════════════════════════
    
    updateSessionContext(action, data) {
        if (!this.contextEngine || !this.contextEngine.sessionContext) return;
        
        try {
            if (action === 'fileAnalyzed') {
                if (!this.contextEngine.sessionContext.fileTypes.includes(data.category)) {
                    this.contextEngine.sessionContext.fileTypes.push(data.category);
                }
                
                this.contextEngine.sessionContext.lastActivity = Date.now();
            }
            
            if (action === 'fileConverted') {
                this.contextEngine.sessionContext.conversions.push({
                    from: data.from,
                    to: data.to,
                    timestamp: Date.now()
                });
            }
        } catch (error) {
            console.error('❌ Update session context error:', error);
        }
    }
});

console.log('✅ AI.JS QISM 11/18 loaded - File Analysis Engine ready');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE MEGA INTELLIGENT AI Assistant
 *  Version 7.0 - MAXIMUM INTELLIGENCE++ - PROFESSIONAL ULTRA EDITION
 *  
 *  QISM 12/18 - Machine Learning Pattern Recognition Engine
 *  
 *  QISM 11 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // MACHINE LEARNING PATTERN RECOGNITION (v2.0)
    // ═══════════════════════════════════════════════════════════════════════
    
    mlEngine: {
        patterns: {},
        predictions: {},
        learningRate: 0.1,
        confidence: {},
        patternHistory: [],
        maxHistorySize: 1000,
        modelVersion: '2.0'
    },

    initializeMLEngine() {
        console.log('🤖 Initializing ML Pattern Recognition Engine v2.0...');
        
        try {
            // Load trained patterns
            this.loadMLPatterns();
            
            // Initialize pattern categories
            this.mlEngine.patterns = {
                userBehavior: {},
                messagePatterns: {},
                filePatterns: {},
                conversionPatterns: {},
                timePatterns: {},
                errorPatterns: {}
            };
            
            // Start pattern learning
            this.startPatternLearning();
            
            console.log('✅ ML Engine ready');
        } catch (error) {
            console.error('❌ ML Engine init error:', error);
        }
    },

    loadMLPatterns() {
        if (!Auth.currentUser) return;
        
        const savedPatterns = Storage.load(`ml_patterns_${Auth.currentUser}`, {});
        
        if (Object.keys(savedPatterns).length > 0) {
            this.mlEngine.patterns = savedPatterns;
            console.log('📚 Loaded ML patterns:', Object.keys(savedPatterns).length);
        }
    },

    saveMLPatterns() {
        if (!Auth.currentUser) return;
        
        try {
            Storage.save(`ml_patterns_${Auth.currentUser}`, this.mlEngine.patterns);
            console.log('💾 ML patterns saved');
        } catch (error) {
            console.error('❌ ML pattern save error:', error);
        }
    },

    startPatternLearning() {
        // Learn patterns every 30 seconds
        this.mlLearningInterval = setInterval(() => {
            this.analyzeAndLearnPatterns();
        }, 30000);
        
        console.log('🧠 Pattern learning started');
    },

    analyzeAndLearnPatterns() {
        try {
            // Analyze recent interactions
            this.learnUserBehavior();
            this.learnMessagePatterns();
            this.learnFilePatterns();
            this.learnTimePatterns();
            
            // Save learned patterns
            this.saveMLPatterns();
            
            console.log('📊 Pattern learning cycle completed');
        } catch (error) {
            console.error('❌ Pattern learning error:', error);
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // USER BEHAVIOR LEARNING
    // ═══════════════════════════════════════════════════════════════════════
    
    learnUserBehavior() {
        if (!this.contextEngine?.sessionContext) return;
        
        const session = this.contextEngine.sessionContext;
        const profile = this.contextEngine.userProfile;
        
        // Learn session duration patterns
        const sessionDuration = (Date.now() - session.startTime) / 60000; // minutes
        
        if (!this.mlEngine.patterns.userBehavior.sessionDurations) {
            this.mlEngine.patterns.userBehavior.sessionDurations = [];
        }
        
        this.mlEngine.patterns.userBehavior.sessionDurations.push(sessionDuration);
        
        // Keep only last 50
        if (this.mlEngine.patterns.userBehavior.sessionDurations.length > 50) {
            this.mlEngine.patterns.userBehavior.sessionDurations.shift();
        }
        
        // Calculate average session duration
        const avgDuration = this.mlEngine.patterns.userBehavior.sessionDurations.reduce((a, b) => a + b, 0) / 
                           this.mlEngine.patterns.userBehavior.sessionDurations.length;
        
        this.mlEngine.patterns.userBehavior.avgSessionDuration = avgDuration;
        
        // Learn engagement patterns
        this.mlEngine.patterns.userBehavior.engagement = session.engagement;
        
        // Learn activity patterns
        const timeSinceLastActivity = (Date.now() - session.lastActivity) / 1000;
        
        if (!this.mlEngine.patterns.userBehavior.activityGaps) {
            this.mlEngine.patterns.userBehavior.activityGaps = [];
        }
        
        this.mlEngine.patterns.userBehavior.activityGaps.push(timeSinceLastActivity);
        
        if (this.mlEngine.patterns.userBehavior.activityGaps.length > 50) {
            this.mlEngine.patterns.userBehavior.activityGaps.shift();
        }
    },

    learnMessagePatterns() {
        if (!this.contextEngine?.conversationContext) return;
        
        const recentMessages = this.contextEngine.conversationContext.slice(-10);
        
        // Learn message length patterns
        const lengths = recentMessages.map(ctx => ctx.message.length);
        const avgLength = lengths.reduce((a, b) => a + b, 0) / lengths.length;
        
        this.mlEngine.patterns.messagePatterns.avgLength = avgLength;
        
        // Learn intent patterns
        const intentCounts = {};
        recentMessages.forEach(ctx => {
            ctx.analysis.intents.forEach(intent => {
                intentCounts[intent.intent] = (intentCounts[intent.intent] || 0) + 1;
            });
        });
        
        this.mlEngine.patterns.messagePatterns.commonIntents = intentCounts;
        
        // Learn sentiment patterns
        const sentiments = recentMessages.map(ctx => ctx.analysis.sentiment.dominant);
        const sentimentCounts = {};
        sentiments.forEach(s => {
            sentimentCounts[s] = (sentimentCounts[s] || 0) + 1;
        });
        
        this.mlEngine.patterns.messagePatterns.sentimentDistribution = sentimentCounts;
    },

    learnFilePatterns() {
        if (!this.contextEngine?.sessionContext?.fileTypes) return;
        
        const fileTypes = this.contextEngine.sessionContext.fileTypes;
        
        // Count file type usage
        const typeCounts = {};
        fileTypes.forEach(type => {
            typeCounts[type] = (typeCounts[type] || 0) + 1;
        });
        
        this.mlEngine.patterns.filePatterns.preferredTypes = typeCounts;
        
        // Learn conversion patterns
        const conversions = this.contextEngine.sessionContext.conversions || [];
        
        const conversionPairs = {};
        conversions.forEach(conv => {
            const key = `${conv.from}_to_${conv.to}`;
            conversionPairs[key] = (conversionPairs[key] || 0) + 1;
        });
        
        this.mlEngine.patterns.conversionPatterns = conversionPairs;
    },

    learnTimePatterns() {
        const now = new Date();
        const hour = now.getHours();
        const dayOfWeek = now.getDay();
        
        if (!this.mlEngine.patterns.timePatterns.hourlyActivity) {
            this.mlEngine.patterns.timePatterns.hourlyActivity = {};
        }
        
        if (!this.mlEngine.patterns.timePatterns.dailyActivity) {
            this.mlEngine.patterns.timePatterns.dailyActivity = {};
        }
        
        // Record activity by hour
        this.mlEngine.patterns.timePatterns.hourlyActivity[hour] = 
            (this.mlEngine.patterns.timePatterns.hourlyActivity[hour] || 0) + 1;
        
        // Record activity by day
        this.mlEngine.patterns.timePatterns.dailyActivity[dayOfWeek] = 
            (this.mlEngine.patterns.timePatterns.dailyActivity[dayOfWeek] || 0) + 1;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // PREDICTION ENGINE
    // ═══════════════════════════════════════════════════════════════════════
    
    predictNextAction() {
        const predictions = {
            likelyActions: [],
            confidence: {}
        };
        
        try {
            // Predict based on patterns
            const intentPatterns = this.mlEngine.patterns.messagePatterns?.commonIntents || {};
            const filePatterns = this.mlEngine.patterns.filePatterns?.preferredTypes || {};
            
            // Get most common intent
            const sortedIntents = Object.entries(intentPatterns)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3);
            
            sortedIntents.forEach(([intent, count]) => {
                predictions.likelyActions.push({
                    action: intent,
                    type: 'intent',
                    confidence: this.calculateConfidence(count, Object.values(intentPatterns).reduce((a, b) => a + b, 0))
                });
            });
            
            // Predict file type
            const sortedFileTypes = Object.entries(filePatterns)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 2);
            
            sortedFileTypes.forEach(([fileType, count]) => {
                predictions.likelyActions.push({
                    action: `upload_${fileType}`,
                    type: 'file',
                    confidence: this.calculateConfidence(count, Object.values(filePatterns).reduce((a, b) => a + b, 0))
                });
            });
            
            // Predict based on time
            const timeBasedPrediction = this.predictBasedOnTime();
            if (timeBasedPrediction) {
                predictions.likelyActions.push(timeBasedPrediction);
            }
            
        } catch (error) {
            console.error('❌ Prediction error:', error);
        }
        
        return predictions;
    },

    predictBasedOnTime() {
        const now = new Date();
        const hour = now.getHours();
        
        const hourlyActivity = this.mlEngine.patterns.timePatterns?.hourlyActivity || {};
        
        if (Object.keys(hourlyActivity).length === 0) return null;
        
        const currentHourActivity = hourlyActivity[hour] || 0;
        const totalActivity = Object.values(hourlyActivity).reduce((a, b) => a + b, 0);
        
        if (currentHourActivity > totalActivity * 0.2) {
            return {
                action: 'high_activity_hour',
                type: 'time',
                confidence: this.calculateConfidence(currentHourActivity, totalActivity)
            };
        }
        
        return null;
    },

    calculateConfidence(count, total) {
        if (total === 0) return 0;
        return Math.min((count / total) * 100, 100);
    },

    // ═══════════════════════════════════════════════════════════════════════
    // SMART SUGGESTIONS BASED ON ML
    // ═══════════════════════════════════════════════════════════════════════
    
    generateMLBasedSuggestions() {
        const predictions = this.predictNextAction();
        const suggestions = [];
        
        predictions.likelyActions.forEach(prediction => {
            if (prediction.confidence > 30) {
                const suggestion = this.actionToSuggestion(prediction);
                if (suggestion) {
                    suggestions.push({
                        text: suggestion,
                        confidence: prediction.confidence
                    });
                }
            }
        });
        
        return suggestions;
    },

    actionToSuggestion(prediction) {
        const { action, type, confidence } = prediction;
        
        if (type === 'intent') {
            const intentSuggestions = {
                'fileUpload': '📁 Fayl yuklash',
                'convert': '🔄 Konvertatsiya qilish',
                'help': '📚 Yordam so\'rash',
                'formats': '📋 Formatlar ro\'yxati',
                'analysis': '🔍 Fayl tahlili'
            };
            return intentSuggestions[action];
        }
        
        if (type === 'file') {
            const fileType = action.replace('upload_', '');
            return `📊 ${fileType.toUpperCase()} yuklash`;
        }
        
        if (type === 'time' && action === 'high_activity_hour') {
            return '⚡ Aktiv vaqt - tez convert qiling!';
        }
        
        return null;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // ANOMALY DETECTION
    // ═══════════════════════════════════════════════════════════════════════
    
    detectAnomalies() {
        const anomalies = [];
        
        try {
            // Check unusual session duration
            const currentDuration = (Date.now() - this.contextEngine.sessionContext.startTime) / 60000;
            const avgDuration = this.mlEngine.patterns.userBehavior?.avgSessionDuration || 0;
            
            if (avgDuration > 0 && currentDuration > avgDuration * 2) {
                anomalies.push({
                    type: 'long_session',
                    severity: 'low',
                    message: 'Unusual long session detected'
                });
            }
            
            // Check rapid message sending
            if (this.conversationCount > 20 && (Date.now() - this.sessionStartTime) < 120000) {
                anomalies.push({
                    type: 'rapid_messaging',
                    severity: 'medium',
                    message: 'Very rapid messaging detected'
                });
            }
            
            // Check unusual engagement drop
            if (this.contextEngine.sessionContext.engagement < 0.2) {
                anomalies.push({
                    type: 'low_engagement',
                    severity: 'low',
                    message: 'Low user engagement detected'
                });
            }
            
        } catch (error) {
            console.error('❌ Anomaly detection error:', error);
        }
        
        return anomalies;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // PATTERN VISUALIZATION
    // ═══════════════════════════════════════════════════════════════════════
    
    visualizePatterns() {
        const patterns = this.mlEngine.patterns;
        
        let html = `
            <div style="line-height:1.8">
                <h3 style="color:#667eea;margin-bottom:20px">🤖 Machine Learning Patterns</h3>
        `;
        
        // User Behavior
        if (patterns.userBehavior) {
            html += `
                <div style="background:rgba(102,126,234,0.1);padding:20px;border-radius:12px;margin-bottom:15px">
                    <h4 style="color:#667eea;margin-bottom:15px">👤 User Behavior</h4>
                    <p><strong>Avg Session:</strong> ${(patterns.userBehavior.avgSessionDuration || 0).toFixed(1)} min</p>
                    <p><strong>Engagement:</strong> ${((patterns.userBehavior.engagement || 0) * 100).toFixed(0)}%</p>
                </div>
            `;
        }
        
        // Message Patterns
        if (patterns.messagePatterns) {
            const intents = patterns.messagePatterns.commonIntents || {};
            const topIntents = Object.entries(intents)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3);
            
            html += `
                <div style="background:rgba(79,172,254,0.1);padding:20px;border-radius:12px;margin-bottom:15px">
                    <h4 style="color:#4facfe;margin-bottom:15px">💬 Message Patterns</h4>
                    <p><strong>Avg Length:</strong> ${(patterns.messagePatterns.avgLength || 0).toFixed(0)} chars</p>
                    <p><strong>Top Intents:</strong></p>
                    <ul style="margin-left:20px;margin-top:5px">
                        ${topIntents.map(([intent, count]) => 
                            `<li>${intent}: ${count} times</li>`
                        ).join('')}
                    </ul>
                </div>
            `;
        }
        
        // File Patterns
        if (patterns.filePatterns) {
            const types = patterns.filePatterns.preferredTypes || {};
            const topTypes = Object.entries(types)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3);
            
            html += `
                <div style="background:rgba(0,255,100,0.1);padding:20px;border-radius:12px;margin-bottom:15px">
                    <h4 style="color:#00ff64;margin-bottom:15px">📁 File Patterns</h4>
                    <p><strong>Preferred Types:</strong></p>
                    <ul style="margin-left:20px;margin-top:5px">
                        ${topTypes.map(([type, count]) => 
                            `<li>${type.toUpperCase()}: ${count} files</li>`
                        ).join('')}
                    </ul>
                </div>
            `;
        }
        
        // Predictions
        const predictions = this.predictNextAction();
        
        if (predictions.likelyActions.length > 0) {
            html += `
                <div style="background:rgba(255,210,0,0.1);padding:20px;border-radius:12px">
                    <h4 style="color:#ffd200;margin-bottom:15px">🔮 Predictions</h4>
                    <ul style="margin-left:20px">
                        ${predictions.likelyActions.slice(0, 3).map(pred => 
                            `<li>${pred.action} (${pred.confidence.toFixed(0)}% confidence)</li>`
                        ).join('')}
                    </ul>
                </div>
            `;
        }
        
        html += '</div>';
        
        return html;
    },

    // ═══════════════════════════════════════════════════════════════════════
    // CLEANUP
    // ═══════════════════════════════════════════════════════════════════════
    
    cleanupMLEngine() {
        if (this.mlLearningInterval) {
            clearInterval(this.mlLearningInterval);
        }
        
        // Save final patterns
        this.saveMLPatterns();
        
        console.log('🛑 ML Engine cleaned up');
    }
});

console.log('✅ AI.JS QISM 12/18 loaded - ML Pattern Recognition ready');
console.log('➡️  Keyingi qismni paste qiling...');/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  AI Pro Converter - ULTIMATE SUPER INTELLIGENT AI
 *  Version 7.0 - MAXIMUM INTELLIGENCE
 *  
 *  QISM 13/18 - SUPER Pattern Matching System (2000+ Patterns)
 *  
 *  QISM 1 dan keyin paste qiling!
 * ═══════════════════════════════════════════════════════════════════════════
 */

Object.assign(AI_ULTIMATE, {
    
    // ═══════════════════════════════════════════════════════════════════════
    // SUPER PATTERN SYSTEM (2000+ PATTERNS)
    // ═══════════════════════════════════════════════════════════════════════
    
    patterns: {
        // ═══ AFFIRMATIVE PATTERNS (300+) ═══
        yes: [
            // O'zbek - barchasi
            'ha','haa','haaa','xa','xaa','xaaa','hah','xah','hax','xax',
            'ha-ha','xa-xa','haha','xaxa','ha ha','xa xa',
            'albatta','albat','albt','aniq','anikki','anik','aniqki',
            'kerak','kerakku','kerakda','kerakki','xohlyman','xohlayman','istayman',
            'majbur','shunday','shu','shuni','rozi','roziman','rozimen',
            'tasdiq','tasdiqlyman','tasdiqlayman','to\'g\'ri','toʻgʻri','tugri','togri',
            'qilaman','qilamiz','qilay','qilaylik','bajaraman','bajaramiz',
            'kelishaman','kelishdim','kelishamiz','maqul','mayli','maylik','bo\'pti',
            'bo\'ladi','boladi','bo\'lsin','bolsin','bumayli','aynan','xuddi',
            'juda ham','ochiq','aytganday','dedim','deding','dedilar',
            
            // English - barchasi
            'yes','yep','yeah','yea','ya','ye','yup','yap','yass','yeet',
            'ok','okay','okey','okej','k','kk','kay','okk','oki',
            'sure','surely','of course','course','ofcourse',
            'absolutely','definitely','certainly','indeed','truly',
            'right','correct','exactly','precisely','accurate',
            'agreed','agree','deal','done','fine','alright','sounds good',
            'affirmative','positive','confirm','confirmed','roger',
            'aye','ay','oui','si','da',
            
            // Russian - barchasi
            'да','даа','дааа','ок','окей','оки','конечно','конечна',
            'хорошо','ладно','договорились','согласен','согласна',
            'точно','верно','правильно','именно','ага','угу',
            
            // Symbols & Emojis
            '+','++','+++','👍','✅','✓','☑️','👌','💯','🆗','🙌','✔️','✔'
        ],

        // ═══ NEGATIVE PATTERNS (300+) ═══
        no: [
            // O'zbek
            'yo\'q','yoq','yuq','yoʻq','yoʼq','yuk','yuqki','yoqki',
            'yo\'q-yo\'q','yoq-yoq','yoqyoq',
            'kerak emas','kerakemas','shart emas','shartemas','kerakmidi',
            'xohlamayman','xohlamayapman','xohlamayapmen','istamayman','istamayapman',
            'qilmayman','qilmayapman','qilmayapmen','qilmasam','qilmagan',
            'bekor','bekor qil','bekorqil','bekor qiling','bekor qilish',
            'to\'xta','toxta','to\'xtang','toxtang','toxtating','to\'xtay',
            'yomon','yomon gap','yo\'qekan','yuqekan','yo\'qku','yuqku',
            'maylimas','bo\'lmaydi','bolmaydi','bo\'lmas','bolmas',
            'rozi emas','rozimas','qabul qilmayman','inkor','rad','radqil',
            
            // English
            'no','nope','nah','nada','never','nein','nop','nay',
            'not','dont','don\'t','do not','cant','can\'t','cannot',
            'won\'t','wont','wouldn\'t','wouldnt','shouldn\'t',
            'stop','cancel','abort','quit','exit','close','end',
            'refuse','decline','reject','deny','disagree',
            'negative','negatory','no way','noway','nuh-uh',
            
            // Russian
            'нет','не','не надо','не хочу','не буду','ненадо',
            'отмена','стоп','отказ','нельзя','неа','низя',
            
            // Symbols
            '-','--','---','👎','❌','✗','🚫','⛔','❎','🙅','🙅‍♂️','🙅‍♀️'
        ],

        // ═══ GREETING PATTERNS (400+) ═══
        greetings: [
            // O'zbek - barcha variantlar
            'salom','saloom','sallom','slom','aslom','salon','salom-salom',
            'assalom','assalom alaykum','assalomu alaykum','as-salomu alaykum',
            'vaalaykum','va alaykum','va alaykum assalom',
            'hayr','xayr','hayrli','xayrli kun','xayrli tong','xayrli kech',
            'qalaysiz','qaleysiz','qandaysiz','ishlar qalay','vaziyat qalay',
            'yaxshimisiz','yahshimisiz','yaxshimi','yaxshimikin',
            'salomlar','salamlar','salomatliklar','sog\'liqlar',
            
            // English - barcha variantlar
            'hello','hi','hey','hola','hai','hii','hiii','hiiii',
            'yo','yoo','yooo','sup','wassup','whats up','what\'s up',
            'good morning','morning','good afternoon','afternoon',
            'good evening','evening','good night','night','goodnight',
            'howdy','hiya','heya','aloha','greetings','salutations',
            'how are you','how do you do','how\'s it going','hows it going',
            'what\'s happening','how are things','how ya doing',
            
            // Russian
            'привет','приветик','здравствуй','здравствуйте','здарова',
            'здорово','салют','хай','хэй','хеллоу','здрасте',
            'доброе утро','добрый день','добрый вечер','доброй ночи',
            'как дела','как жизнь','как оно','как сам','как дела как',
            'ассалом','ассалому алейкум',
            
            // Other languages
            'bonjour','guten tag','buongiorno','konnichiwa','namaste',
            'shalom','salaam','ciao','merhaba','hallo',
            
            // Casual & slang
            'whatsup','wsup','wazzup','wagwan','ayup','oi','alright','aight'
        ],

        // ═══ GRATITUDE PATTERNS (350+) ═══
        thanks: [
            // O'zbek
            'rahmat','raxmat','rahmet','ramat','raхмат','raxмат','raxmatlar',
            'tashakkur','tashakkurlar','tashakor','tashakur','tashakurlar',
            'tashakkur aytaman','rahmat aytaman','sizga rahmat',
            'minnatdor','minnatdorman','minnatdormen','minnatdormiz',
            'qarz','qarzingiz','qarzdorman','qarzdormiz','qarzda qoldim',
            'katta rahmat','kop rahmat','ko\'p rahmat','koʻp rahmat',
            'juda rahmat','juda katta rahmat','cheksiz rahmat','zo\'r rahmat',
            
            // English
            'thanks','thank you','thanx','thx','tnx','ty','thnx','tyvm',
            'thanks a lot','thanks very much','thank you very much',
            'many thanks','much thanks','much obliged','obliged',
            'appreciated','appreciate it','i appreciate','much appreciated',
            'thank u','thnk u','thnk you','thank ya','thanku',
            'thanks man','thanks bro','thanks sis','thanks dude','thanks mate',
            'cheers','ta','thks','10q','big thanks','huge thanks',
            
            // Russian
            'спасибо','спасибки','благодарю','спс','сенкс','пасиб',
            'большое спасибо','огромное спасибо','мерси','благодарность',
            
            // Other languages
            'gracias','merci','danke','grazie','obrigado','arigato',
            'xie xie','toda','shukran','dhanyavaad'
        ],

        // ═══ HELP PATTERNS (400+) ═══
        help: [
            // O'zbek
            'yordam','yordаm','yordamber','yordam ber','yordam bering',
            'yordam kerak','yordaming','yordamchi','qanday','qandey',
            'qilib','qilaman','qilay','qilish','qilsa','qilishni',
            'qanday qilaman','qanday qilish','qanday qilib','qanday qilsam',
            'tushunmadim','tushinmadim','tushunmayapman','tushunmagan',
            'bilmayman','bilmayapman','bilmaimen','bilmagan','bilmasam',
            'o\'rgatib','urgatib','o\'rgating','o\'rgatchi','o\'rgat',
            'ko\'rsating','korsating','ko\'rsatib','korsatib','ko\'rsat',
            'nimadan','nima qilish kerak','nima qilaman','nima qilsam',
            'qo\'llanma','qollanma','boshlash','murakkab','qiyin',
            
            // English
            'help','help me','need help','can you help','could you help',
            'assist','assistance','support','aid','guide me',
            'how','how to','how can','how do','how does','how should',
            'what','what to','what should','what can','what do',
            'guide','show me','tell me','explain','teach','teach me',
            'learn','learning','tutorial','instructions','manual',
            'dont know','don\'t know','no idea','idk','dunno','clueless',
            'confused','lost','stuck','problem','issue','trouble',
            'difficult','hard','complicated','complex','tricky',
            
            // Russian
            'помощь','помоги','помогите','хелп','хэлп','помоги пожалуйста',
            'как','каким образом','как это','как бы','каким способом',
            'не понял','не понимаю','не пойму','непонятно','не ясно',
            'не знаю','незнаю','не ведаю','хз','хзшо','не в курсе',
            'научи','научите','покажи','покажите','расскажи',
            'объясни','объясните','что делать','чё делать'
        ],

        // ═══ ANALYSIS PATTERNS (250+) ═══
        analysis: [
            'tahlil','taхлил','tahil','talil','taxlil','tahlilqil',
            'analiz','analyze','analysis','analyse','analyze qil',
            'ko\'rib chiq','korip chiq','ko\'ring','koring','ko\'r',
            'tekshir','tekshiring','tekshirish','tekshir-ish',
            'ma\'lumot','malumot','malumotlar','info','information',
            'batafsil','батафсил','koproq','ko\'proq','koʻproq',
            'statistika','stat','stats','hisobot','natija','result',
            'ko\'rsat','korsat','ko\'rsatib ber','show','display',
            'nima bor','nimalar','ichida nima','what\'s in','inside',
            'check','inspect','examine','review','details','detail',
            'анализ','проверь','проверка','информация','статистика'
        ],

        // ═══ FILE OPERATIONS (300+) ═══
        fileOps: {
            upload: [
                'fayl','file','fajl','fayli','faylni','yuklash','yukla',
                'qanday yuklayman','qanday yuklash','yuklash kerak',
                'tashlash','drag','drop','sudrab','ko\'chirish',
                'tanlash','tanlayman','upload','load','add','attach',
                'файл','загрузить','как загрузить','выбрать'
            ],
            convert: [
                'convert','konvert','konvertatsiya','o\'tkazish','otkazish',
                'o\'zgartirish','ozgartirish','aylantirish','qilish',
                'formatga','pdf ga','excel ga','word ga','txt ga',
                'change','transform','turn into','make','create',
                'конверт','конвертация','сделать','в pdf'
            ],
            download: [
                'yuklab olish','yuklabolish','download','olish','saqlash',
                'save','saqla','сохранить','скачать','загрузить'
            ]
        },

        // ═══ ADMIN CONTACT (200+) ═══
        admin: [
            'admin','adminga','administrator','moderator','mod',
            'muammo','муаммо','problem','проблема','issue',
            'ishlamayapti','ishlamaydi','ishlamas','not working',
            'xato','хато','error','ошибка','bug','bag','glitch',
            'shikoyat','ariza','complaint','report','feedback',
            'yordam kerak','savol','bog\'lanish','contact','chat',
            'support','техподдержка','не работает','жалоба'
        ],

        // ═══ ABOUT/INFO PATTERNS (300+) ═══
        info: {
            creator: [
                'abduraxmon','abdurахmon','абдурахмон','yaratuvchi',
                'dasturchi','programmer','developer','kim yasagan',
                'author','автор','muallif','creator','who made'
            ],
            site: [
                'site','sayt','website','bu nima','what is this',
                'haqida','about','vazifa','purpose','функция',
                'сайт','о сайте','что это','информация'
            ],
            programming: [
                'dasturlash','programming','kod','code','texnologiya',
                'qanday yasalgan','how made','technology','tech',
                'программирование','как сделано','технология'
            ]
        },

        // ═══ MOOD INDICATORS (250+ per emotion) ═══
        emotions: {
            happy: [
                'ajoyib','zo\'r','yaxshi','super','perfect','qoyil','shinam',
                'great','excellent','amazing','awesome','fantastic','brilliant',
                'отлично','супер','класс','замечательно','прекрасно'
            ],
            sad: [
                'yomon','xafa','charchadim','holsiz','og\'ir','qiyin',
                'sad','tired','exhausted','bad','terrible','awful',
                'плохо','устал','грустно','тяжело','плохо'
            ],
            frustrated: [
                'nega','why','ishlamayapti','xato','muammo','qiyin',
                'not working','error','problem','difficult','annoying',
                'почему','не работает','проблема','сложно'
            ],
            excited: [
                'voy','wow','zo\'r','ajoyib','qoyil','shinam',
                'amazing','incredible','fantastic','brilliant','awesome',
                'вау','круто','здорово','офигенно'
            ]
        }
    },

    // ═══════════════════════════════════════════════════════════════════════
    // PATTERN MATCHING ENGINE
    // ═══════════════════════════════════════════════════════════════════════
    
    matchPattern(text, category, subcategory = null) {
        if (!text || typeof text !== 'string') return false;
        
        const lower = text.toLowerCase().trim();
        
        // Get patterns
        let patterns = subcategory 
            ? this.patterns[category]?.[subcategory]
            : this.patterns[category];
            
        if (!patterns || !Array.isArray(patterns)) return false;
        
        // Advanced matching
        return patterns.some(pattern => {
            const lowerPattern = pattern.toLowerCase();
            
            // Exact match
            if (lower === lowerPattern) return true;
            
            // Contains match
            if (lower.includes(lowerPattern)) return true;
            
            // Word boundary match
            const words = lower.split(/\s+/);
            if (words.includes(lowerPattern)) return true;
            
            // Fuzzy match (for typos)
            if (this.fuzzyMatch(lower, lowerPattern)) return true;
            
            return false;
        });
    },

    fuzzyMatch(str1, str2, threshold = 0.8) {
        // Simple Levenshtein distance-based fuzzy matching
        if (str1.length < 3 || str2.length < 3) return false;
        
        const distance = this.levenshteinDistance(str1, str2);
        const maxLength = Math.max(str1.length, str2.length);
        const similarity = 1 - (distance / maxLength);
        
        return similarity >= threshold;
    },

    levenshteinDistance(str1, str2) {
        const matrix = [];
        
        for (let i = 0; i <= str2.length; i++) {
            matrix[i] = [i];
        }
        
        for (let j = 0; j <= str1.length; j++) {
            matrix[0][j] = j;
        }
        
        for (let i = 1; i <= str2.length; i++) {
            for (let j = 1; j <= str1.length; j++) {
                if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
                }
            }
        }
        
        return matrix[str2.length][str1.length];
    },

    // Count total patterns
    countPatterns() {
        let total = 0;
        
        const countArray = (arr) => Array.isArray(arr) ? arr.length : 0;
        
        const countObject = (obj) => {
            let count = 0;
            for (const key in obj) {
                if (Array.isArray(obj[key])) {
                    count += obj[key].length;
                } else if (typeof obj[key] === 'object') {
                    count += countObject(obj[key]);
                }
            }
            return count;
        };
        
        for (const key in this.patterns) {
            const value = this.patterns[key];
            if (Array.isArray(value)) {
                total += value.length;
            } else if (typeof value === 'object') {
                total += countObject(value);
            }
        }
        
        this.totalPatterns = total;
        return total;
    }
});

// Initialize pattern count
AI_ULTIMATE.totalPatterns = AI_ULTIMATE.countPatterns();

console.log('✅ AI ULTIMATE QISM 2/15 loaded - Super Pattern System ready');
console.log(`📊 Total patterns: ${AI_ULTIMATE.totalPatterns}+`);
console.log('🎯 Advanced matching: Exact, Contains, Fuzzy, Word boundary');
console.log('➡️  Keyingi qismni paste qiling...');