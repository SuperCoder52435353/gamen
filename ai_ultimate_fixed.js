(function(){
    // Minimal, safe AI shim to replace a broken ai_ultimate file temporarily.
    window.AI = window.AI || {};

    AI.knowledgeBase = {
        tips: [
            {
                id: 'tip-1',
                title: 'PDF Resampling',
                text: `PDF rasm sifatini kamaytirish: 300dpi -> 72dpi, sahifalarni siqish, rasmlarni JPG/PNG sifatida saqlash.`
            },
            {
                id: 'tip-2',
                title: 'Excel CSV',
                text: `Excel fayllarini CSV ga eksport qiling, kodlashni UTF-8 qilib saqlang.`
            }
        ],
        faqs: [
            { id: 'faq-1', q: 'PDF dan matn olish qanday?', a: 'PDF ni OCR yoki pdf-lib yordamida sahifalardan matn chiqarish orqali.' }
        ]
    };

    AI.initializeKnowledgeBase = function(){
        // Placeholder: larger KB should be reintroduced safely (template literals / escaped strings)
        console.info('AI: knowledge base initialized (minimal shim)');
    };

    AI.searchKnowledgeBase = function(query){
        const q = String(query || '').toLowerCase();
        const results = [];
        AI.knowledgeBase.tips.forEach(item => {
            if((item.title && item.title.toLowerCase().includes(q)) || (item.text && item.text.toLowerCase().includes(q))) results.push(item);
        });
        AI.knowledgeBase.faqs.forEach(item => {
            if((item.q && item.q.toLowerCase().includes(q)) || (item.a && item.a.toLowerCase().includes(q))) results.push(item);
        });
        return results;
    };

    AI.solveProblem = function(input){
        // Very small stub — replace with real solver in ai.js integration.
        return {
            input: input,
            summary: 'Stub solver: reintroduce full solver for detailed responses.',
            suggestions: AI.searchKnowledgeBase(input)
        };
    };

    // Auto-initialize on load
    AI.initializeKnowledgeBase();
})();
