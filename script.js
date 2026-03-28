// script.js
// 占卜結果資料庫 - 方便之後修改主題與內容
const fortuneData = [
  {
    type: "大吉",
    description: "星辰閃耀，運勢如虹！今天是你展現實力的絕佳時機。",
    work: "遇到困難也能迎刃而解，上司和同事都會對你刮目相看。",
    study: "思路清晰，學習效率極高，考試或報告都能超常發揮。",
    love: "有機會遇見令你心動的對象，有伴侶者感情將更加升溫。",
    money: "財運亨通，可能會有意外之財或是投資帶來的好消息。",
    conclusion: "保持自信，世界在你腳下！🌟"
  },
  {
    type: "中吉",
    description: "順水推舟，平穩向上。今天適合按部就班地完成計畫。",
    work: "工作進展順利，與團隊合作默契佳，事情能如期完成。",
    study: "溫故知新會有不錯的收穫，適合處理需要耐心的學業任務。",
    love: "平淡中見真情，真誠的交流能讓彼此距離更近。",
    money: "有穩定的收入進帳，適合做長遠的理財規劃。",
    conclusion: "踏實前行，收穫自在其中！✨"
  },
  {
    type: "小吉",
    description: "微風拂面，小確幸不斷。留意身邊微小的美好事物。",
    work: "偶有小挑戰，但只要轉換視角，就能找到不同的解決方法。",
    study: "學習上會有一些新發現，不妨多與同學討論交流。",
    love: "一個小小的舉動就能讓對方感到溫暖，適合主動關心對方。",
    money: "可能有些小花費，但也可能獲得朋友請客等小回饋。",
    conclusion: "微笑面對每一天，幸運就會降臨！😊"
  },
  {
    type: "吉",
    description: "撥雲見日，運勢平穩。今天適合打理內心與周遭環境。",
    work: "將雜亂的事務整理出頭緒，為接下來的挑戰做好準備。",
    study: "適合整理筆記或複習過去所學，能鞏固基礎。",
    love: "給予彼此一點空間，反而能讓感情更健康地發展。",
    money: "收支平衡，克制不必要的衝動購物。",
    conclusion: "平常心是最好的護身符！🌱"
  },
  {
    type: "末吉",
    description: "潛龍勿用，蓄勢待發。現在是累積能量的時候。",
    work: "不宜急躁推進，多聽取他人意見有助於避開盲點。",
    study: "遇到瓶頸時不妨先休息一下，換個環境也許會有新靈感。",
    love: "溝通時需要多點耐心，避免因為誤會而產生小摩擦。",
    money: "保守理財為宜，不宜進行高風險投資。",
    conclusion: "等待也是一種前進的姿態！⏳"
  },
  {
    type: "平",
    description: "風平浪靜，波瀾不驚。沒有壞消息就是最好的消息。",
    work: "維持日常節奏即可，不需要特別強出頭。",
    study: "按照計畫進行，雖然不覺得特別有效率，但積少成多。",
    love: "感情狀態平穩，享受平凡的日常陪伴。",
    money: "財運平平，好好守住荷包即可。",
    conclusion: "感受當下的平靜，也是一種幸福。☕"
  },
  {
    type: "凶",
    description: "暗流湧動，需多加留意。今天凡事宜謹慎行事。",
    work: "可能會遇到一些意料之外的阻礙，保持冷靜尋求外援。",
    study: "注意力容易分散，建議將大任務拆分成小階段來完成。",
    love: "容易因為小事而發生爭執，先深呼吸再開口說話。",
    money: "恐有破財之災，出門在外請注意隨身物品。",
    conclusion: "逆境使人成長，謹慎能安度難關。☔"
  },
  {
    type: "大凶",
    description: "烏雲密布，挑戰嚴峻。今天最適合低調行事，養精蓄銳。",
    work: "諸事不順，不宜在此時做出重大決定或是與人起衝突。",
    study: "學習狀態不佳，不要勉強自己，適當的放鬆更重要。",
    love: "感情容易出現較大裂痕，少說少錯，多給彼此一點冷靜期。",
    money: "極易有財務損失，請管好錢包，謝絕推銷。",
    conclusion: "即使身處谷底，也不要忘記仰望星空！🌌"
  },
  {
    type: "桃花運",
    description: "春風得意，魅力四射。今天是屬於你的人際關係幸運日！",
    work: "貴人運極佳，遇到困難總會有人願意伸出援手。",
    study: "適合參與讀書會或小組討論，能在交流中激發絕佳靈感。",
    love: "單身者桃花朵朵開；有伴者浪漫滿屋，適合安排特別約會。",
    money: "可能會在交際應酬上有所花費，但能帶來有用的人脈。",
    conclusion: "散發你的光芒，吸引美好的事物吧！💖"
  },
  {
    type: "財運爆發",
    description: "財神眷顧，金光閃閃。今天是個適合規劃財富的好日子。",
    work: "你的努力與價值將被看見，有機會獲得實質的獎勵或升遷機會。",
    study: "投資在自己身上的學習，未來將能獲得數倍的回報。",
    love: "不妨為心愛的人準備一份實用的小禮物，會讓對方很開心。",
    money: "偏財運佳，但也請憑直覺見好就收，切勿貪心。",
    conclusion: "抓住機會，讓財富穩健增長！💰"
  }
];

// DOM 元素選取
const views = {
    home: document.getElementById('home-view'),
    loading: document.getElementById('loading-view'),
    result: document.getElementById('result-view')
};

const elements = {
    startBtn: document.getElementById('start-btn'),
    retryBtn: document.getElementById('retry-btn'),
    resType: document.getElementById('res-type'),
    resDesc: document.getElementById('res-desc'),
    resWork: document.getElementById('res-work'),
    resStudy: document.getElementById('res-study'),
    resLove: document.getElementById('res-love'),
    resMoney: document.getElementById('res-money'),
    resConclusion: document.getElementById('res-conclusion')
};

// 切換視圖的函數
function switchView(targetViewId) {
    Object.values(views).forEach(view => {
        view.classList.remove('active');
    });
    views[targetViewId].classList.add('active');
}

// 隨機抽取結果
function drawFortune() {
    const randomIndex = Math.floor(Math.random() * fortuneData.length);
    return fortuneData[randomIndex];
}

// 渲染結果內容
function renderResult(data) {
    elements.resType.textContent = data.type;
    elements.resDesc.textContent = data.description;
    elements.resWork.textContent = data.work;
    elements.resStudy.textContent = data.study;
    elements.resLove.textContent = data.love;
    elements.resMoney.textContent = data.money;
    elements.resConclusion.textContent = data.conclusion;
    
    // 依據好壞運氣簡單改變標題顏色，增添視覺趣味性
    elements.resType.style.color = 'var(--gold)';
    elements.resType.style.textShadow = '0 0 20px rgba(251, 191, 36, 0.6)';

    if (data.type.includes('凶')) {
        elements.resType.style.color = '#ef4444'; // 紅色系
        elements.resType.style.textShadow = '0 0 15px rgba(239, 68, 68, 0.6)';
    } else if (data.type === '桃花運') {
        elements.resType.style.color = '#f472b6'; // 粉紅色
        elements.resType.style.textShadow = '0 0 15px rgba(244, 114, 182, 0.6)';
    } else if (data.type === '平' || data.type === '末吉' || data.type === '小吉') {
        elements.resType.style.color = '#93c5fd'; // 淺藍色
        elements.resType.style.textShadow = '0 0 15px rgba(147, 197, 253, 0.6)';
    }
}

// 處理占卜流程
async function handleFortuneTelling() {
    // 1. 切換到載入動畫
    switchView('loading');
    
    // 2. 模擬伺服器請求與營造神秘感等待時間 (約2秒)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // 3. 獲取資料並渲染
    const result = drawFortune();
    renderResult(result);
    
    // 4. 切換到結果頁面
    switchView('result');
}

// 事件監聽
elements.startBtn.addEventListener('click', handleFortuneTelling);

elements.retryBtn.addEventListener('click', () => {
    switchView('home');
});

// 生成動態星空背景
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        
        // 隨機大小與位置
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        // 隨機動畫延遲與時長
        const delay = Math.random() * 5;
        const duration = Math.random() * 3 + 2;

        star.style.position = 'absolute';
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${posX}%`;
        star.style.top = `${posY}%`;
        star.style.backgroundColor = 'white';
        star.style.borderRadius = '50%';
        star.style.opacity = Math.random() * 0.8 + 0.2;
        star.style.boxShadow = `0 0 ${size}px #fff`;
        
        // 加入原生閃爍動畫 (由 JS 注入 CSS 動畫名稱)
        star.style.animation = `twinkle ${duration}s infinite ${delay}s alternate`;
        
        starsContainer.appendChild(star);
    }

    // 動態加入閃爍動畫的 keyframes
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes twinkle {
            0% { opacity: 0.2; transform: scale(0.8); }
            100% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 8px #fff; }
        }
    `;
    document.head.appendChild(style);
}

// 初始化
window.addEventListener('DOMContentLoaded', () => {
    createStars();
});
