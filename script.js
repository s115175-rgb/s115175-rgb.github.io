
/* =====================================
   1. 測驗題目
===================================== */

// left 代表前面的字母
// right 代表後面的字母

const questions = [

    // E / I：外向與內向

    {
        dimension: "E / I",
        question: "1. 在聚會中，你通常會？",
        left: "主動認識新朋友，和大家聊天",
        right: "和熟悉的朋友聊天，享受安靜時光",
        a: "E",
        b: "I"
    },
    {
        dimension: "E / I",
        question: "2. 經過忙碌的一週，你會想？",
        left: "和朋友出去玩，參加活動",
        right: "待在家裡休息，享受自己的時間",
        a: "E",
        b: "I"
    },
    {
        dimension: "E / I",
        question: "3. 當你遇到開心的事情時？",
        left: "想立刻分享給身邊的人",
        right: "先自己感受，之後再分享",
        a: "E",
        b: "I"
    },
    {
        dimension: "E / I",
        question: "4. 在團體討論時，你通常？",
        left: "喜歡直接說出自己的想法",
        right: "先思考清楚，再表達意見",
        a: "E",
        b: "I"
    },
    {
        dimension: "E / I",
        question: "5. 你比較喜歡哪種活動？",
        left: "熱鬧的派對或團體活動",
        right: "一個人看電影或閱讀",
        a: "E",
        b: "I"
    },

    // S / N：實感與直覺

    {
        dimension: "S / N",
        question: "6. 學習新事物時，你比較重視？",
        left: "實際操作和具體步驟",
        right: "整體概念和背後的可能性",
        a: "S",
        b: "N"
    },
    {
        dimension: "S / N",
        question: "7. 看電影時，你通常注意？",
        left: "故事細節和實際發生的事情",
        right: "劇情寓意和未來發展",
        a: "S",
        b: "N"
    },
    {
        dimension: "S / N",
        question: "8. 面對一個新點子，你會？",
        left: "先確認是否實際可行",
        right: "思考它可能帶來哪些創新",
        a: "S",
        b: "N"
    },
    {
        dimension: "S / N",
        question: "9. 朋友描述一件事情時，你喜歡？",
        left: "聽具體的經過和細節",
        right: "聽想法、感受及整體方向",
        a: "S",
        b: "N"
    },
    {
        dimension: "S / N",
        question: "10. 你比較常被形容為？",
        left: "務實、仔細、注重現實",
        right: "有想像力、創意豐富",
        a: "S",
        b: "N"
    },

    // T / F：思考與情感

    {
        dimension: "T / F",
        question: "11. 朋友遇到困難時，你通常會？",
        left: "幫忙分析問題並提出解決方法",
        right: "先安慰對方，理解他的感受",
        a: "T",
        b: "F"
    },
    {
        dimension: "T / F",
        question: "12. 做重要決定時，你比較重視？",
        left: "客觀分析及合理性",
        right: "個人價值及他人的感受",
        a: "T",
        b: "F"
    },
    {
        dimension: "T / F",
        question: "13. 當別人犯錯時，你會？",
        left: "直接指出問題，幫助改善",
        right: "注意說話方式，避免傷害對方",
        a: "T",
        b: "F"
    },
    {
        dimension: "T / F",
        question: "14. 你認為公平代表？",
        left: "每個人都依照相同原則處理",
        right: "考慮每個人的實際情況",
        a: "T",
        b: "F"
    },
    {
        dimension: "T / F",
        question: "15. 看待事情時，你比較重視？",
        left: "邏輯是否合理",
        right: "是否符合自己的價值觀",
        a: "T",
        b: "F"
    },

    // J / P：判斷與感知

    {
        dimension: "J / P",
        question: "16. 面對旅行計畫，你通常會？",
        left: "提前安排好行程及時間",
        right: "保留彈性，到了當地再決定",
        a: "J",
        b: "P"
    },
    {
        dimension: "J / P",
        question: "17. 完成作業時，你比較喜歡？",
        left: "提早完成，避免最後一刻趕工",
        right: "依照當下狀態安排進度",
        a: "J",
        b: "P"
    },
    {
        dimension: "J / P",
        question: "18. 你的房間通常是？",
        left: "物品有固定位置，整齊有序",
        right: "比較隨性，想到再整理",
        a: "J",
        b: "P"
    },
    {
        dimension: "J / P",
        question: "19. 當計畫突然改變時，你會？",
        left: "感到不太習慣，希望維持原計畫",
        right: "覺得沒關係，可以隨機應變",
        a: "J",
        b: "P"
    },
    {
        dimension: "J / P",
        question: "20. 面對一件尚未完成的事情，你通常？",
        left: "希望盡快完成，讓事情有個結果",
        right: "喜歡保留不同選擇，慢慢探索",
        a: "J",
        b: "P"
    }

];


// =====================================
// 2. 16 種人格資料
// =====================================

const personality = {

    INTJ: {
        name: "建築師",
        emoji: "🏛️",
        description: "你是一個獨立、有遠見且擅長規劃的人。你喜歡分析複雜問題，並且習慣為未來設定明確目標。",
        traits: "獨立、理性、有策略、重視效率。",
        career: "研究、策略規劃、工程、資訊科技。"
    },

    INTP: {
        name: "邏輯學家",
        emoji: "🧠",
        description: "你對世界充滿好奇，喜歡探索知識及研究問題。你享受思考，也喜歡尋找事情背後的原理。",
        traits: "好奇、理性、創新、善於分析。",
        career: "科學研究、程式設計、分析、學術領域。"
    },

    ENTJ: {
        name: "指揮官",
        emoji: "👑",
        description: "你具有領導能力，喜歡制定目標並帶領團隊完成任務。面對挑戰時，你通常會積極尋找解決方法。",
        traits: "果斷、自信、有組織、目標導向。",
        career: "企業管理、創業、專案管理、商業策略。"
    },

    ENTP: {
        name: "辯論家",
        emoji: "💡",
        description: "你喜歡挑戰想法，對新事物充滿興趣。你擅長提出不同觀點，也享受與別人交換意見。",
        traits: "創意、機智、好奇、喜歡挑戰。",
        career: "行銷、創業、創意企劃、顧問。"
    },

    INFJ: {
        name: "提倡者",
        emoji: "🌙",
        description: "你細膩且富有同理心，重視人生意義，也希望自己的行動能為他人帶來正面影響。",
        traits: "細心、有理想、富有同理心、重視價值。",
        career: "教育、諮詢、文字創作、社會服務。"
    },

    INFP: {
        name: "調停者",
        emoji: "🌷",
        description: "你是一個感性且有想像力的人，重視自己的價值觀，喜歡用獨特方式表達想法。",
        traits: "溫柔、理想、創意、重視內心。",
        career: "設計、藝術、寫作、教育。"
    },

    ENFJ: {
        name: "主人公",
        emoji: "🌟",
        description: "你擅長理解他人，也喜歡鼓勵身邊的人。你重視團隊合作，並希望大家能一起成長。",
        traits: "熱情、善於溝通、有同理心、具領導力。",
        career: "教育、人力資源、公關、活動企劃。"
    },

    ENFP: {
        name: "競選者",
        emoji: "🦋",
        description: "你充滿熱情與想像力，喜歡認識新朋友，也享受探索各種不同的可能性。",
        traits: "活潑、熱情、有創意、善於表達。",
        career: "行銷、傳播、設計、活動企劃。"
    },

    ISTJ: {
        name: "物流師",
        emoji: "📚",
        description: "你做事認真負責，重視規則及承諾。你喜歡有條理地完成工作，是值得信賴的夥伴。",
        traits: "負責、務實、細心、有紀律。",
        career: "行政管理、會計、工程、品質管理。"
    },

    ISFJ: {
        name: "守衛者",
        emoji: "🧸",
        description: "你是一個溫暖且細心的人，會留意身邊人的需求，也很重視承諾與穩定。",
        traits: "體貼、可靠、耐心、重視細節。",
        career: "教育、醫療照護、行政、人力資源。"
    },

    ESTJ: {
        name: "總經理",
        emoji: "📋",
        description: "你擅長組織事情，喜歡清楚的目標與規則，面對任務時通常很有效率。",
        traits: "務實、果斷、有組織、重視責任。",
        career: "管理、營運、行政、專案管理。"
    },

    ESFJ: {
        name: "執政官",
        emoji: "🌼",
        description: "你喜歡與人交流，重視團體和諧，也願意主動關心身邊的人。",
        traits: "熱心、友善、合作、重視關係。",
        career: "服務業、教育、活動管理、公關。"
    },

    ISTP: {
        name: "鑑賞家",
        emoji: "🔧",
        description: "你冷靜且擅長實際操作，遇到問題時喜歡親自研究，找出最有效的方法。",
        traits: "獨立、冷靜、靈活、擅長解決問題。",
        career: "工程、技術、資訊、實作研究。"
    },

    ISFP: {
        name: "探險家",
        emoji: "🎨",
        description: "你重視自由與個人感受，喜歡美感及創造，也希望生活能保有自己的步調。",
        traits: "溫和、敏感、有美感、重視自由。",
        career: "設計、藝術、攝影、時尚。"
    },

    ESTP: {
        name: "企業家",
        emoji: "⚡",
        description: "你充滿行動力，喜歡挑戰與新鮮體驗。面對變化時，你通常能快速適應。",
        traits: "積極、靈活、勇於嘗試、反應快速。",
        career: "業務、行銷、創業、活動管理。"
    },

    ESFP: {
        name: "表演者",
        emoji: "🎉",
        description: "你熱情開朗，喜歡與人互動，也很懂得享受生活中的美好時刻。",
        traits: "活潑、親切、樂觀、善於社交。",
        career: "表演、娛樂、傳播、活動企劃。"
    }

};


// =====================================
// 3. 測驗變數
// =====================================

let currentQuestion = 0;

let answers = [];


// =====================================
// 4. 開始測驗
// =====================================

function startQuiz() {

    currentQuestion = 0;

    answers = [];

    document.getElementById("home").classList.add("hidden");

    document.querySelector(".intro").classList.add("hidden");

    document.getElementById("quiz").classList.remove("hidden");

    showQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 5. 顯示題目
// =====================================

function showQuestion() {

    const q = questions[currentQuestion];

    document.getElementById("question-title").textContent =
        q.question;

    document.getElementById("question-number").textContent =
        `QUESTION ${currentQuestion + 1} / ${questions.length}`;

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-text").textContent =
        Math.round(progress) + "%";

    document.getElementById("progress-fill").style.width =
        progress + "%";


    const options = document.getElementById("options");

    options.innerHTML = "";


    // 建立第一個選項

    const buttonA = document.createElement("button");

    buttonA.className = "option-btn";

    buttonA.textContent = "A. " + q.left;

    buttonA.onclick = function() {
        selectAnswer(q.a);
    };


    // 建立第二個選項

    const buttonB = document.createElement("button");

    buttonB.className = "option-btn";

    buttonB.textContent = "B. " + q.right;

    buttonB.onclick = function() {
        selectAnswer(q.b);
    };


    // 顯示之前選過的答案

    if (answers[currentQuestion] === q.a) {
        buttonA.classList.add("selected");
    }

    if (answers[currentQuestion] === q.b) {
        buttonB.classList.add("selected");
    }


    options.appendChild(buttonA);

    options.appendChild(buttonB);


    // 第一題不能回上一題

    document.getElementById("back-btn").disabled =
        currentQuestion === 0;

}


// =====================================
// 6. 選擇答案
// =====================================

function selectAnswer(answer) {

    answers[currentQuestion] = answer;

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        calculateResult();

    }

}


// =====================================
// 7. 返回上一題
// =====================================

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

}


// =====================================
// 8. 計算 MBTI 結果
// =====================================

function calculateResult() {

    // 計算四個維度的分數

    const scores = {
        E: 0,
        I: 0,
        S: 0,
        N: 0,
        T: 0,
        F: 0,
        J: 0,
        P: 0
    };


    answers.forEach(function(answer) {

        scores[answer]++;

    });


    // 組合四個字母

    const mbti =

        (scores.E >= scores.I ? "E" : "I") +

        (scores.S >= scores.N ? "S" : "N") +

        (scores.T >= scores.F ? "T" : "F") +

        (scores.J >= scores.P ? "J" : "P");


    showResult(mbti, scores);

}


// =====================================
// 9. 顯示結果
// =====================================

function showResult(type, scores) {

    const data = personality[type];

    document.getElementById("quiz").classList.add("hidden");

    document.getElementById("result").classList.remove("hidden");


    document.getElementById("result-code").textContent =
        type;

    document.getElementById("result-name").textContent =
        data.name;

    document.getElementById("result-emoji").textContent =
        data.emoji;

    document.getElementById("result-description").textContent =
        data.description;

    document.getElementById("result-traits").textContent =
        data.traits;

    document.getElementById("result-career").textContent =
        data.career;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 10. 重新測驗
// =====================================

function restartQuiz() {

    currentQuestion = 0;

    answers = [];

    document.getElementById("result").classList.add("hidden");

    document.getElementById("home").classList.remove("hidden");

    document.querySelector(".intro").classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
