// 长征历史内容数据
const changZhengHistory = {
    timeline: [
        {
            date: "1934年10月",
            event: "长征开始",
            description: "由于第五次反围剿失败，中央红军主力从江西瑞金等地出发，开始战略转移。",
            location: "江西瑞金"
        },
        {
            date: "1934年11月",
            event: "湘江战役",
            description: "红军在湘江边与国民党军队展开激战，损失惨重，但也突破了敌人的封锁线。",
            location: "广西湘江"
        },
        {
            date: "1935年1月",
            event: "遵义会议",
            description: "中共中央政治局在贵州遵义召开扩大会议，确立了毛泽东同志在党和红军中的领导地位。",
            location: "贵州遵义"
        },
        {
            date: "1935年5月",
            event: "四渡赤水",
            description: "红军在赤水河流域四次渡河，灵活机动地摆脱了敌军的围追堵截。",
            location: "贵州、四川交界"
        },
        {
            date: "1935年5月",
            event: "飞夺泸定桥",
            description: "红四团22名勇士冒着枪林弹雨，攀着铁链向对岸冲去，成功夺取泸定桥。",
            location: "四川泸定"
        },
        {
            date: "1935年6月",
            event: "翻越夹金山",
            description: "红军翻越长征路上第一座大雪山——夹金山，克服了高原缺氧等困难。",
            location: "四川宝兴县"
        },
        {
            date: "1935年8月",
            event: "穿越草地",
            description: "红军穿越松潘草地，面对沼泽、饥饿、疾病等重重困难。",
            location: "川甘边境"
        },
        {
            date: "1935年10月",
            event: "到达陕北",
            description: "中央红军到达陕西吴起镇，与陕北红军会师，长征胜利结束。",
            location: "陕西吴起镇"
        }
    ],
    heroes: [
        {
            name: "毛泽东",
            role: "中共中央主席",
            contribution: "在遵义会议上确立领导地位，指挥红军四渡赤水、巧渡金沙江等经典战役。"
        },
        {
            name: "朱德",
            role: "红军总司令",
            contribution: "在长征途中坚定维护党的统一，指挥红军克服重重困难。"
        },
        {
            name: "周恩来",
            role: "中央政治局常委",
            contribution: "在遵义会议中发挥了重要作用，协助毛泽东指挥军事行动。"
        },
        {
            name: "彭德怀",
            role: "红三军团军团长",
            contribution: "指挥多场重要战斗，为红军突破敌军封锁做出重大贡献。"
        }
    ],
    battles: [
        {
            name: "湘江战役",
            date: "1934年11月27日-12月1日",
            significance: "红军长征中最惨烈的一战，虽损失过半但成功突围，为后续长征保留了火种。"
        },
        {
            name: "四渡赤水",
            date: "1935年1月19日-3月22日",
            significance: "毛泽东军事指挥艺术的杰作，以少胜多，摆脱了敌军的围追堵截。"
        },
        {
            name: "飞夺泸定桥",
            date: "1935年5月29日",
            significance: "22名勇士冒着枪林弹雨夺取泸定桥，确保了红军主力安全通过大渡河。"
        },
        {
            name: "腊子口战役",
            date: "1935年9月17日",
            significance: "红军攻破天险腊子口，打开了北上抗日的通道。"
        }
    ]
};

// 在页面中显示历史内容的函数
function displayTimeline() {
    const timelineContainer = document.createElement('div');
    timelineContainer.className = 'historical-timeline';
    
    changZhengHistory.timeline.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-date">${item.date}</div>
            <h3>${item.event}</h3>
            <p>${item.description}</p>
            <div class="location">📍 ${item.location}</div>
        `;
        timelineContainer.appendChild(timelineItem);
    });
    
    return timelineContainer;
}

// 显示英雄人物信息
function displayHeroes() {
    const heroesContainer = document.createElement('div');
    heroesContainer.className = 'heroes-gallery';
    
    changZhengHistory.heroes.forEach(hero => {
        const heroCard = document.createElement('div');
        heroCard.className = 'hero-card';
        heroCard.innerHTML = `
            <h3>${hero.name}</h3>
            <h4>${hero.role}</h4>
            <p>${hero.contribution}</p>
        `;
        heroesContainer.appendChild(heroCard);
    });
    
    return heroesContainer;
}

// 显示重要战役
function displayBattles() {
    const battlesContainer = document.createElement('div');
    battlesContainer.className = 'battles-list';
    
    changZhengHistory.battles.forEach(battle => {
        const battleCard = document.createElement('div');
        battleCard.className = 'battle-card';
        battleCard.innerHTML = `
            <h3>${battle.name}</h3>
            <div class="battle-date">${battle.date}</div>
            <p>${battle.significance}</p>
        `;
        battlesContainer.appendChild(battleCard);
    });
    
    return battlesContainer;
}

// 长征精神教育模块
function showChangZhengSpirit() {
    const spiritContent = `
        <div class="spirit-section">
            <h2>长征精神的内涵</h2>
            <ul>
                <li><strong>坚定的理想信念：</strong>为了救国救民，不怕任何艰难险阻，不惜付出一切牺牲</li>
                <li><strong>坚持独立自主：</strong>实事求是，一切从实际出发的精神</li>
                <li><strong>顾全大局：</strong>严守纪律，紧密团结的精神</li>
                <li><strong>依靠人民：</strong>同人民群众生死相依、患难与共、艰苦奋斗的精神</li>
            </ul>
            
            <h2>长征的意义</h2>
            <p>长征是人类历史上的伟大奇迹，它向世界宣告，红军是英雄好汉，帝国主义者和他们的走狗蒋介石等辈则是完全无用的。长征宣告了帝国主义和蒋介石围追堵截的破产。</p>
            <p>长征是历史纪录上的第一次，长征是宣言书，长征是宣传队，长征是播种机。</p>
        </div>
    `;
    
    return spiritContent;
}

// 将历史内容整合到页面中
function integrateHistoricalContent() {
    // 如果页面中有对应的内容区域，则填充内容
    const storySection = document.querySelector('#story .container');
    if (storySection) {
        const timelineDiv = document.createElement('div');
        timelineDiv.id = 'historical-timeline';
        timelineDiv.appendChild(displayTimeline());
        storySection.appendChild(timelineDiv);
    }
    
    // 添加精神教育内容
    const spiritSection = document.createElement('section');
    spiritSection.id = 'spirit';
    spiritSection.innerHTML = `
        <div class="container">
            <h2>长征精神永流传</h2>
            ${showChangZhengSpirit()}
        </div>
    `;
    
    const mapSection = document.querySelector('#map');
    if (mapSection) {
        mapSection.parentNode.insertBefore(spiritSection, mapSection.nextSibling);
    }
}

// 页面加载完成后集成历史内容
document.addEventListener('DOMContentLoaded', function() {
    integrateHistoricalContent();
    
    // 添加历史知识问答功能
    addQuizFeature();
});

// 历史知识问答功能
function addQuizFeature() {
    const quizData = [
        {
            question: "长征开始于哪一年？",
            options: ["1933年", "1934年", "1935年", "1936年"],
            answer: 1
        },
        {
            question: "遵义会议确立了谁的领导地位？",
            options: ["周恩来", "朱德", "毛泽东", "张闻天"],
            answer: 2
        },
        {
            question: "红军长征的起点是哪里？",
            options: ["延安", "井冈山", "瑞金", "西柏坡"],
            answer: 2
        },
        {
            question: "红军长征行程约为多少里？",
            options: ["一万五千里", "两万五千里", "三万五千里", "四万五千里"],
            answer: 1
        }
    ];
    
    // 创建测验按钮
    const quizButton = document.createElement('button');
    quizButton.className = 'btn-primary';
    quizButton.textContent = '长征历史知识问答';
    quizButton.onclick = () => showQuiz(quizData);
    
    // 添加到导航栏
    const navUl = document.querySelector('nav ul');
    if (navUl) {
        const quizLi = document.createElement('li');
        quizLi.appendChild(quizButton);
        navUl.appendChild(quizLi);
    }
}

// 显示测验
function showQuiz(quizData) {
    let currentQuestion = 0;
    let score = 0;
    
    function showQuestion(index) {
        if (index >= quizData.length) {
            alert('测验结束！您的得分：' + score + '/' + quizData.length);
            return;
        }
        
        const q = quizData[index];
        let optionsHtml = '';
        
        q.options.forEach((option, i) => {
            optionsHtml += '<label><input type="radio" name="q' + index + '" value="' + i + '"> ' + option + '</label><br>';
        });
        
        const answer = prompt((index + 1) + '. ' + q.question + '<br>' + optionsHtml + '<br>请选择答案（输入数字0-3）');
        
        if (answer !== null && !isNaN(answer) && parseInt(answer) === q.answer) {
            score++;
            alert('正确！');
        } else {
            alert('错误！正确答案是：' + q.options[q.answer]);
        }
        
        showQuestion(index + 1);
    }
    
    showQuestion(0);
}