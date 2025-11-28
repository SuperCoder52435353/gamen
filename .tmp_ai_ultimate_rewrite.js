(function(){
    // ai_ultimate_final.js — full sanitized rewrite (temporary staging file)

    const AI = window.AI || {};

    AI.knowledgeBase = {
        tips: [
            { id: 'tip-1', title: '📊 Excel jadval tayyorlash', tip: `Birinchi qator sarlavha bo'lsin; qolganlari ma'lumot bo'lsin.` },
            { id: 'tip-2', title: '🔐 PDF xavfsizligi', tip: `Muhim fayllarga parol qo'ying va faqat keraklilarga yuboring.` }
        ],
        tutorials: [
            {
                id: 'tut-excel-pdf',
                title: `📊 Excel -> PDF (tez va oson)`,
                steps: [
                    `1) Excel faylini yuklang`,
                    `2) Format sifatida PDF tanlang`,
                    `3) Convert bosing va Download qiling`
                ]
            }
        ],
        questions: {
            files: [
                { q: `Excel dan PDF ga qanday o'tkaziladi?`, a: `Excel faylni yuklab, PDF tanlang, convert va download qiling.` }
            ],
            technical: [
                { q: `Conversion xatolari nima uchun bo'ladi?`, a: `Ko'pincha format yoki fayl korrupt bo'lishi mumkin.` }
            ],
            lifestyle: [
                { q: `Charchasam nima qilaman?`, a: `Qisqa tanaffuslar oling, suv iching va yuring.` }
            ]
        }
    };

    AI.problemSolver = {
        solve: async function(input){
            return { ok: true, summary: `Stub solution for: ${String(input)}` };
        }
    };

    AI.multiCommandInterpreter = {
        parseMultipleCommands: function(text){
            if(!text) return [];
            return String(text).split(/\n|;+/).map(s => s.trim()).filter(Boolean);
        },
        executeMultipleCommands: async function(commands){
            const results = [];
            for(const c of commands){
                results.push({ command: c, matches: AI.searchKnowledgeBase(c) });
            }
            return results;
        }
    };

    AI.calculateSimilarity = function(a, b){
        if(!a || !b) return 0;
        return b.includes(a) ? Math.min(1, a.length / b.length + 0.1) : 0;
    };

    AI.initializeProblemSolver = function(){ console.info('AI: problemSolver initialized (sanitized)'); };
    AI.initializeKnowledgeBase = function(){ console.info('AI: knowledgeBase initialized (sanitized)'); };
    AI.initializeDeepContext = function(){ console.info('AI: deep context initialized (stub)'); };
    AI.initializeFileAnalyzer = function(){ console.info('AI: file analyzer initialized (stub)'); };
    AI.initializeMLEngine = function(){ console.info('AI: ML engine initialized (stub)'); };

    AI.searchKnowledgeBase = function(query){
        const q = String(query || '').toLowerCase();
        const results = [];
        for(const [cat, arr] of Object.entries(AI.knowledgeBase.questions)){
            for(const item of (arr||[])){
                const qLower = (item.q||'').toLowerCase();
                const aLower = (item.a||'').toLowerCase();
                if(qLower.includes(q) || aLower.includes(q)) results.push({category: cat, item, relevance: 0.9});
            }
        }
        for(const tip of AI.knowledgeBase.tips){
            if((tip.title||'').toLowerCase().includes(q) || (tip.tip||'').toLowerCase().includes(q)){
                results.push({ category: 'tips', item: tip, relevance: 0.6 });
            }
        }
        results.sort((a,b)=> (b.relevance||0)-(a.relevance||0));
        return results.slice(0,10);
    };

    AI.solveProblem = async function(input){
        try{ const sol = await AI.problemSolver.solve(input); return { solver: sol, suggestions: AI.searchKnowledgeBase(input) };
        }catch(e){ return { error: String(e), suggestions: AI.searchKnowledgeBase(input) }; }
    };

    window.AI = AI;
    AI.initializeProblemSolver();
    AI.initializeKnowledgeBase();
    AI.initializeDeepContext();
    AI.initializeFileAnalyzer();
    AI.initializeMLEngine();

    console.log('✅ ai_ultimate_final.js (sanitized rewrite) loaded');
})();
