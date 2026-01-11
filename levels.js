// 红军长征三关卡游戏系统

// 游戏关卡状态管理
const gameLevels = {
    currentLevel: 1,
    levelStatus: {
        1: { unlocked: true, completed: false, bestScore: 0 },
        2: { unlocked: false, completed: false, bestScore: 0 },
        3: { unlocked: false, completed: false, bestScore: 0 }
    },
    playerStats: {
        health: 100,
        ammunition: 100,
        morale: 100
    }
};

// 关卡配置数据
const levelConfig = {
    1: {
        title: "瑞金出发",
        description: "1934年10月，中央红军主力从江西瑞金出发，开始战略转移",
        objectives: [
            "成功突破敌军第一道封锁线",
            "保护重要物资安全",
            "维持部队士气"
        ],
        challenges: [
            "敌军围追堵截",
            "物资短缺",
            "恶劣天气"
        ]
    },
    2: {
        title: "遵义转折",
        description: "1935年1月，中共中央政治局在贵州遵义召开扩大会议",
        objectives: [
            "成功召开遵义会议",
            "确立正确领导方向",
            "鼓舞部队士气"
        ],
        challenges: [
            "内部意见分歧",
            "敌军持续追击",
            "补给困难"
        ]
    },
    3: {
        title: "胜利会师",
        description: "1935年10月，中央红军到达陕西吴起镇，长征胜利结束",
        objectives: [
            "突破最后一道封锁",
            "与陕北红军成功会师",
            "建立新的革命根据地"
        ],
        challenges: [
            "敌人最后反扑",
            "长途跋涉疲劳",
            "严寒天气"
        ]
    }
};

// 选择关卡
function selectLevel(levelNum) {
    // 检查关卡是否已解锁
    if (!gameLevels.levelStatus[levelNum].unlocked) {
        alert("该关卡尚未解锁！请先完成前置关卡。");
        return;
    }
    
    // 设置当前关卡
    gameLevels.currentLevel = levelNum;
    
    // 显示关卡介绍
    showLevelIntro(levelNum);
}

// 显示关卡介绍
function showLevelIntro(levelNum) {
    const config = levelConfig[levelNum];
    const introHtml = `
        <div id="level-intro-modal" class="modal">
            <div class="modal-content">
                <h2>第${levelNum}关：${config.title}</h2>
                <p>${config.description}</p>
                
                <h3>任务目标：</h3>
                <ul>
                    ${config.objectives.map(obj => '<li>' + obj + '</li>').join('')}
                </ul>
                
                <h3>面临挑战：</h3>
                <ul>
                    ${config.challenges.map(ch => '<li>' + ch + '</li>').join('')}
                </ul>
                
                <div class="modal-buttons">
                    <button class="btn-primary" onclick="startLevel(${levelNum})">开始关卡</button>
                    <button onclick="closeModal()">返回</button>
                </div>
            </div>
        </div>
    `;
    
    // 添加到页面
    document.body.insertAdjacentHTML('beforeend', introHtml);
}

// 开始关卡
function startLevel(levelNum) {
    // 隐藏介绍模态框
    const modal = document.getElementById('level-intro-modal');
    if (modal) {
        modal.remove();
    }
    
    // 初始化关卡
    initLevel(levelNum);
}

// 初始化关卡
function initLevel(levelNum) {
    // 重置玩家状态
    resetPlayerStats();
    
    // 根据关卡显示不同内容
    switch(levelNum) {
        case 1:
            startRuijinLevel();
            break;
        case 2:
            startZunyiLevel();
            break;
        case 3:
            startWuqiLevel();
            break;
        default:
            console.error("未知关卡：" + levelNum);
    }
}

// 重置玩家状态
function resetPlayerStats() {
    gameLevels.playerStats = {
        health: 100,
        ammunition: 100,
        morale: 100
    };
}

// 第一关：瑞金出发
function startRuijinLevel() {
    // 创建第一关游戏界面
    const gameArea = document.createElement('div');
    gameArea.id = 'game-area';
    gameArea.className = 'game-area level-1';
    
    gameArea.innerHTML = `
        <div class="level-header">
            <h2>第1关：瑞金出发</h2>
            <div class="stats-bar">
                <div class="stat">生命值: <span id="health">${gameLevels.playerStats.health}</span></div>
                <div class="stat">士气: <span id="morale">${gameLevels.playerStats.morale}</span></div>
                <div class="stat">物资: <span id="ammunition">${gameLevels.playerStats.ammunition}</span></div>
            </div>
        </div>
        
        <div class="level-content">
            <div class="narrative-box">
                <p>1934年10月，由于第五次反围剿失败，中央红军主力被迫从江西瑞金出发，开始战略转移。你作为指挥员，需要带领部队突破敌军的重重封锁线。</p>
            </div>
            
            <div class="game-scene">
                <div class="scene-element" id="soldiers">红军战士</div>
                <div class="scene-element" id="enemy">敌军封锁线</div>
                <div class="scene-element" id="supplies">重要物资</div>
            </div>
            
            <div class="action-buttons">
                <button onclick="makeDecision('attack')">强行突破</button>
                <button onclick="makeDecision('flank')">迂回前进</button>
                <button onclick="makeDecision('diplomacy')">争取支援</button>
            </div>
            
            <div class="progress-bar">
                <div class="progress-text">突破进度: <span id="progress">0</span>%</div>
                <div class="progress-fill" id="progress-bar" style="width: 0%"></div>
            </div>
            
            <div class="aigc-narrative" id="aigc-narrative">
                <h3>AI历史助手提示：</h3>
                <p id="aigc-hint">在第五次反"围剿"中，由于敌强我弱和战略失误，红军面临严重困难。现在必须果断决策，选择最合适的突围方式。</p>
            </div>
        </div>
    `;
    
    // 替换主内容区域
    const main = document.querySelector('main');
    if (main) {
        main.innerHTML = '';
        main.appendChild(gameArea);
    }
    
    // 开始关卡倒计时
    startLevelTimer(1);
    
    // 启动AIGC提示系统
    startAIGCSystem(1);
}

// AIGC历史助手系统
function startAIGCSystem(levelNum) {
    // 模拟AIGC生成历史背景和建议
    const aigcHints = {
        1: [
            "根据历史记录，1934年10月红军从瑞金出发时，敌军在南线部署了重兵。",
            "情报显示敌军封锁线有薄弱环节，可考虑从侧翼突破。",
            "当地群众对红军有深厚感情，可寻求支援以获取补给。",
            "夜间行动可减少敌军空中侦察的威胁。",
            "保存实力比强行攻坚更为重要，应避免不必要的损失。"
        ],
        2: [
            "遵义会议是中国共产党历史上的重要转折点，需要集中解决军事指挥问题。",
            "当前最紧迫的是纠正错误的军事路线，确立正确的战略方向。",
            "团结党内同志，形成统一认识是会议成功的关键。",
            "毛泽东同志的军事思想为红军指明了正确方向。",
            "会议应重点关注军事指挥权的调整问题。"
        ],
        3: [
            "经过一年的艰苦跋涉，红军已接近陕北根据地，胜利在望。",
            "最后一段路程仍需保持警惕，敌军可能进行最后的反扑。",
            "保护好有生力量，为后续革命事业保存火种。",
            "与陕北红军会师将大大增强革命力量。",
            "到达目的地后需立即建立稳固的根据地。"
        ]
    };
    
    // 随机显示AIGC提示
    const hints = aigcHints[levelNum];
    setInterval(() => {
        if (document.getElementById('aigc-hint')) {
            const randomHint = hints[Math.floor(Math.random() * hints.length)];
            document.getElementById('aigc-hint').textContent = randomHint;
        }
    }, 8000); // 每8秒更新一次提示
}

// 第二关：遵义转折
function startZunyiLevel() {
    // 创建第二关游戏界面
    const gameArea = document.createElement('div');
    gameArea.id = 'game-area';
    gameArea.className = 'game-area level-2';
    
    gameArea.innerHTML = `
        <div class="level-header">
            <h2>第2关：遵义转折</h2>
            <div class="stats-bar">
                <div class="stat">生命值: <span id="health">${gameLevels.playerStats.health}</span></div>
                <div class="stat">士气: <span id="morale">${gameLevels.playerStats.morale}</span></div>
                <div class="stat">团结: <span id="unity">70</span></div>
            </div>
        </div>
        
        <div class="level-content">
            <div class="narrative-box">
                <p>1935年1月，红军攻占遵义城。中共中央政治局在此召开扩大会议，需要你协助组织会议，解决军事指挥和战略方向问题。</p>
            </div>
            
            <div class="debate-scene">
                <div class="character" id="comrade-a">同志A：应继续执行原计划</div>
                <div class="character" id="comrade-b">同志B：需要改变战略方向</div>
                <div class="character" id="comrade-c">同志C：支持军事指挥改革</div>
            </div>
            
            <div class="decision-area">
                <h3>会议议题</h3>
                <p>面对不同意见，你该如何引导会议达成正确决议？</p>
                <button onclick="makeZunyiDecision('support-change')">支持战略转变</button>
                <button onclick="makeZunyiDecision('maintain-course')">维持原有路线</button>
                <button onclick="makeZunyiDecision('seek-consensus')">寻求共识</button>
            </div>
            
            <div class="progress-bar">
                <div class="progress-text">会议进展: <span id="progress">0</span>%</div>
                <div class="progress-fill" id="progress-bar" style="width: 0%"></div>
            </div>
            
            <div class="aigc-narrative" id="aigc-narrative">
                <h3>AI历史助手提示：</h3>
                <p id="aigc-hint">遵义会议是中国共产党历史上的重要转折点，需要集中解决军事指挥问题。</p>
            </div>
        </div>
    `;
    
    // 替换主内容区域
    const main = document.querySelector('main');
    if (main) {
        main.innerHTML = '';
        main.appendChild(gameArea);
    }
    
    // 开始关卡倒计时
    startLevelTimer(2);
    
    // 启动AIGC提示系统
    startAIGCSystem(2);
}

// 第三关：胜利会师
function startWuqiLevel() {
    // 创建第三关游戏界面
    const gameArea = document.createElement('div');
    gameArea.id = 'game-area';
    gameArea.className = 'game-area level-3';
    
    gameArea.innerHTML = `
        <div class="level-header">
            <h2>第3关：胜利会师</h2>
            <div class="stats-bar">
                <div class="stat">生命值: <span id="health">${gameLevels.playerStats.health}</span></div>
                <div class="stat">士气: <span id="morale">${gameLevels.playerStats.morale}</span></div>
                <div class="stat">意志: <span id="willpower">90</span></div>
            </div>
        </div>
        
        <div class="level-content">
            <div class="narrative-box">
                <p>1935年10月，经过一年的艰苦跋涉，红军主力终于抵达陕北吴起镇。虽然胜利在望，但敌军仍在追击，需要你指挥部队完成最后的突破。</p>
            </div>
            
            <div class="final-scene">
                <div class="terrain" id="snow-mountain">雪山</div>
                <div class="terrain" id="grassland">草地</div>
                <div class="terrain" id="destination">吴起镇</div>
            </div>
            
            <div class="final-actions">
                <button onclick="makeFinalDecision('steady')">稳步前进</button>
                <button onclick="makeFinalDecision('hurry')">加速冲刺</button>
                <button onclick="makeFinalDecision('cautious')">谨慎前行</button>
            </div>
            
            <div class="progress-bar">
                <div class="progress-text">到达进度: <span id="progress">0</span>%</div>
                <div class="progress-fill" id="progress-bar" style="width: 0%"></div>
            </div>
            
            <div class="aigc-narrative" id="aigc-narrative">
                <h3>AI历史助手提示：</h3>
                <p id="aigc-hint">经过一年的艰苦跋涉，红军已接近陕北根据地，胜利在望。</p>
            </div>
        </div>
    `;
    
    // 替换主内容区域
    const main = document.querySelector('main');
    if (main) {
        main.innerHTML = '';
        main.appendChild(gameArea);
    }
    
    // 开始关卡倒计时
    startLevelTimer(3);
    
    // 启动AIGC提示系统
    startAIGCSystem(3);
}

// 关卡计时器
function startLevelTimer(levelNum) {
    let timeLeft = 180; // 每关3分钟
    const timerDisplay = document.createElement('div');
    timerDisplay.id = 'level-timer';
    timerDisplay.className = 'timer-display';
    timerDisplay.textContent = formatTime(timeLeft);
    document.querySelector('.level-header').appendChild(timerDisplay);
    
    const timer = setInterval(() => {
        timeLeft--;
        document.getElementById('level-timer').textContent = formatTime(timeLeft);
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            failLevel(levelNum, "时间耗尽，任务失败！");
        }
    }, 1000);
}

// 格式化时间显示
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// 第一关决策处理
function makeDecision(action) {
    // 根据不同决策影响游戏参数
    let success = false;
    let message = '';
    
    switch(action) {
        case 'attack':
            // 强行突破 - 高风险高回报
            if (Math.random() > 0.4) {
                success = true;
                message = "突破成功！但部队损失较大。";
                gameLevels.playerStats.health -= 20;
                gameLevels.playerStats.morale -= 10;
                updateProgress(25);
            } else {
                message = "突破失败！遭受重创。";
                gameLevels.playerStats.health -= 40;
                gameLevels.playerStats.morale -= 20;
            }
            break;
            
        case 'flank':
            // 迂回前进 - 中等风险中等回报
            if (Math.random() > 0.2) {
                success = true;
                message = "迂回成功！避开了敌军主力。";
                gameLevels.playerStats.health -= 10;
                updateProgress(20);
            } else {
                message = "迂回失败！浪费了时间。";
                gameLevels.playerStats.morale -= 15;
            }
            break;
            
        case 'diplomacy':
            // 争取支援 - 低风险低回报
            if (Math.random() > 0.3) {
                success = true;
                message = "获得当地群众支持！";
                gameLevels.playerStats.morale += 15;
                gameLevels.playerStats.ammunition += 10;
                updateProgress(15);
            } else {
                message = "未能获得有效支援。";
            }
            break;
    }
    
    alert(message);
    
    // 更新状态显示
    updateStatsDisplay();
    
    // 检查是否完成关卡
    if (document.getElementById('progress').textContent >= 100) {
        completeLevel(1);
    } else if (gameLevels.playerStats.health <= 0 || gameLevels.playerStats.morale <= 0) {
        failLevel(1, "部队士气或生命值耗尽！");
    }
}

// 第二关决策处理
function makeZunyiDecision(action) {
    let message = '';
    
    switch(action) {
        case 'support-change':
            message = "支持战略转变，会议取得重要成果！";
            document.getElementById('morale').textContent = 90;
            document.getElementById('unity').textContent = 95;
            updateProgress(35);
            break;
            
        case 'maintain-course':
            message = "坚持原有路线，但未能解决根本问题。";
            document.getElementById('morale').textContent = 60;
            document.getElementById('unity').textContent = 50;
            updateProgress(10);
            break;
            
        case 'seek-consensus':
            message = "通过讨论寻求共识，取得部分进展。";
            document.getElementById('morale').textContent = 75;
            document.getElementById('unity').textContent = 80;
            updateProgress(20);
            break;
    }
    
    alert(message);
    
    // 检查是否完成关卡
    if (document.getElementById('progress').textContent >= 100) {
        completeLevel(2);
    }
}

// 第三关决策处理
function makeFinalDecision(action) {
    let message = '';
    
    switch(action) {
        case 'steady':
            message = "稳步前进，安全到达目的地！";
            document.getElementById('willpower').textContent = 95;
            updateProgress(40);
            break;
            
        case 'hurry':
            if (Math.random() > 0.3) {
                message = "加速前进，率先抵达！";
                document.getElementById('willpower').textContent = 85;
                updateProgress(50);
            } else {
                message = "过于急躁，出现意外状况。";
                document.getElementById('health').textContent -= 20;
            }
            break;
            
        case 'cautious':
            message = "谨慎前行，确保安全。";
            document.getElementById('morale').textContent = 90;
            updateProgress(30);
            break;
    }
    
    alert(message);
    
    // 检查是否完成关卡
    if (document.getElementById('progress').textContent >= 100) {
        completeLevel(3);
    } else if (gameLevels.playerStats.health <= 0) {
        failLevel(3, "部队无法继续前进！");
    }
}

// 更新进度
function updateProgress(amount) {
    const progressElement = document.getElementById('progress');
    const currentProgress = parseInt(progressElement.textContent);
    const newProgress = Math.min(100, currentProgress + amount);
    
    progressElement.textContent = newProgress;
    document.getElementById('progress-bar').style.width = newProgress + '%';
}

// 更新状态显示
function updateStatsDisplay() {
    if (document.getElementById('health')) {
        document.getElementById('health').textContent = gameLevels.playerStats.health;
    }
    if (document.getElementById('morale')) {
        document.getElementById('morale').textContent = gameLevels.playerStats.morale;
    }
    if (document.getElementById('ammunition')) {
        document.getElementById('ammunition').textContent = gameLevels.playerStats.ammunition;
    }
}

// 完成关卡
function completeLevel(levelNum) {
    // 更新关卡状态
    gameLevels.levelStatus[levelNum].completed = true;
    gameLevels.levelStatus[levelNum].bestScore = Date.now(); // 使用时间作为简单评分
    
    // 解锁下一关
    if (levelNum < 3) {
        gameLevels.levelStatus[levelNum + 1].unlocked = true;
        alert(`恭喜！第${levelNum}关完成！第${levelNum + 1}关已解锁。`);
    } else {
        alert("恭喜！你已完成全部关卡，成功重走长征路！");
    }
    
    // 保存进度
    saveGameProgress();
    
    // 返回关卡选择界面
    setTimeout(() => {
        showLevelSelection();
    }, 2000);
}

// 关卡失败
function failLevel(levelNum, reason) {
    alert(`第${levelNum}关失败！\n原因：${reason}\n请重新尝试。`);
    
    // 返回关卡选择界面
    showLevelSelection();
}

// 显示关卡选择界面
function showLevelSelection() {
    // 重新加载主页面内容
    location.hash = '#levels';
    location.reload();
}

// 关闭模态框
function closeModal(modalId = 'level-intro-modal') {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.remove();
    }
}

// 保存游戏进度
function saveGameProgress() {
    localStorage.setItem('changzhengGameLevels', JSON.stringify(gameLevels));
    
    // 同时保存到会话存储作为备份
    sessionStorage.setItem('changzhengGameLevels', JSON.stringify(gameLevels));
}

// 加载游戏进度
function loadGameProgress() {
    // 优先从localStorage加载
    let saved = localStorage.getItem('changzhengGameLevels');
    
    // 如果localStorage中没有，则从sessionStorage加载
    if (!saved) {
        saved = sessionStorage.getItem('changzhengGameLevels');
    }
    
    if (saved) {
        const parsed = JSON.parse(saved);
        // 合并保存的数据和默认配置，确保新添加的属性有默认值
        Object.keys(gameLevels).forEach(key => {
            if (typeof gameLevels[key] === 'object' && parsed[key]) {
                Object.assign(gameLevels[key], parsed[key]);
            } else if (parsed[key] !== undefined) {
                gameLevels[key] = parsed[key];
            }
        });
    }
    
    updateLevelStatusDisplay();
}

// 重置游戏进度
function resetGameProgress() {
    if (confirm("确定要重置游戏进度吗？所有关卡进度将被清除。")) {
        // 重置为初始状态
        gameLevels.currentLevel = 1;
        gameLevels.levelStatus = {
            1: { unlocked: true, completed: false, bestScore: 0 },
            2: { unlocked: false, completed: false, bestScore: 0 },
            3: { unlocked: false, completed: false, bestScore: 0 }
        };
        gameLevels.playerStats = {
            health: 100,
            ammunition: 100,
            morale: 100
        };
        
        saveGameProgress();
        updateLevelStatusDisplay();
        alert("游戏进度已重置！");
    }
}

// 显示游戏统计信息
function showGameStats() {
    const completedLevels = Object.values(gameLevels.levelStatus).filter(level => level.completed).length;
    const totalLevels = Object.keys(gameLevels.levelStatus).length;
    
    let statsHtml = `
        <div id="stats-modal" class="modal">
            <div class="modal-content">
                <h2>游戏统计</h2>
                <p>总关卡数：${totalLevels}</p>
                <p>已完成：${completedLevels}</p>
                <p>完成率：${Math.round((completedLevels/totalLevels)*100)}%</p>
                <div class="stats-detail">
                    <h3>各关卡状态：</h3>
                    <ul>
                        <li>第1关：${gameLevels.levelStatus[1].completed ? '已完成' : '未完成'}</li>
                        <li>第2关：${gameLevels.levelStatus[2].unlocked ? (gameLevels.levelStatus[2].completed ? '已完成' : '可挑战') : '锁定'}</li>
                        <li>第3关：${gameLevels.levelStatus[3].unlocked ? (gameLevels.levelStatus[3].completed ? '已完成' : '可挑战') : '锁定'}</li>
                    </ul>
                </div>
                <div class="modal-buttons">
                    <button class="btn-primary" onclick="closeModal('stats-modal')">确定</button>
                    <button onclick="resetGameProgress()">重置进度</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', statsHtml);
}

// 更新关卡状态显示
function updateLevelStatusDisplay() {
    for (let i = 1; i <= 3; i++) {
        const statusElement = document.getElementById(`level${i}-status`);
        if (statusElement) {
            if (gameLevels.levelStatus[i].unlocked) {
                statusElement.textContent = gameLevels.levelStatus[i].completed ? '已完成' : '可挑战';
                statusElement.className = 'level-status ' + (gameLevels.levelStatus[i].completed ? 'completed' : 'available');
            } else {
                statusElement.textContent = '锁定';
                statusElement.className = 'level-status locked';
            }
        }
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    loadGameProgress();
    
    // 如果页面包含关卡选择区域，更新状态显示
    if (document.querySelector('.levels-section')) {
        updateLevelStatusDisplay();
    }
});

// 添加键盘支持
document.addEventListener('keydown', function(e) {
    // 如果在游戏中，处理特定按键
    if (document.getElementById('game-area')) {
        switch(e.code) {
            case 'Escape':
                // 退出当前游戏
                if (confirm('确定要退出当前游戏吗？')) {
                    showLevelSelection();
                }
                break;
        }
    }
});