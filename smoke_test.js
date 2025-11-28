(function(){
    // Simple smoke-test helper for the browser console.
    window.AI = window.AI || {};

    AI.runSmokeTest = async function() {
        const results = [];
        function push(name, ok, info) { results.push({name, ok: !!ok, info: info || ''}); console.log(name, ok, info || ''); }

        try {
            push('AI defined', !!window.AI);
            push('AI.deepThink exists', typeof AI.deepThink === 'function');

            if (typeof AI.deepThink === 'function') {
                try {
                    // support both string or object input depending on implementation
                    const input = (typeof AI.deepThink === 'function') ? (typeof AI.deepThink.length === '0' ? 'Salom, test' : 'Salom, test') : 'Salom, test';
                    const analysis = await AI.deepThink(typeof input === 'string' ? input : input);
                    push('AI.deepThink returned', !!analysis, analysis);
                } catch (e) {
                    push('AI.deepThink error', false, String(e));
                }
            }

            push('AI.showUrgencyBadge exists', typeof AI.showUrgencyBadge === 'function');
            push('AI.searchPastMessages exists', typeof AI.searchPastMessages === 'function');
            push('Storage available', !!window.Storage && typeof Storage.load === 'function');
            push('chatContainer DOM exists', !!document.getElementById('chatContainer'));

            // check admin chat storage (if any)
            try {
                const adminChats = (window.Storage && typeof Storage.load === 'function') ? Storage.load('adminChats', null) : null;
                push('adminChats in Storage', !!adminChats, adminChats);
            } catch (e) {
                push('adminChats in Storage', false, String(e));
            }

        } catch (err) {
            console.error('Smoke test fatal error', err);
            push('smoke fatal', false, String(err));
        }

        // Summary
        console.table(results);
        return results;
    };

    console.log('smoke_test.js loaded. Run: AI.runSmokeTest().then(r => console.log(r));');
})();
