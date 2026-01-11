// 观察者模式实现 - 处理游戏事件

// 主题接口
class Subject {
    constructor() {
        this.observers = [];
    }

    attach(observer) {
        this.observers.push(observer);
    }

    detach(observer) {
        const index = this.observers.indexOf(observer);
        if (index > -1) {
            this.observers.splice(index, 1);
        }
    }

    notify(event, data) {
        this.observers.forEach(observer => {
            observer.update(event, data);
        });
    }
}

// 游戏事件管理器 - 作为主要主题
class GameEventManager extends Subject {
    constructor() {
        super();
        this.eventQueue = [];
        this.isRunning = false;
    }

    // 发布事件
    publish(eventType, eventData = {}) {
        const event = {
            type: eventType,
            data: eventData,
            timestamp: Date.now()
        };
        
        this.eventQueue.push(event);
        
        // 如果事件循环未运行，则启动它
        if (!this.isRunning) {
            this.startEventLoop();
        }
    }

    // 事件循环
    startEventLoop() {
        this.isRunning = true;
        const processEvents = () => {
            while (this.eventQueue.length > 0) {
                const event = this.eventQueue.shift();
                this.notify(event.type, event.data);
            }
            
            if (this.eventQueue.length === 0) {
                this.isRunning = false;
            } else {
                setTimeout(processEvents, 0); // 让出控制权给浏览器
            }
        };
        
        setTimeout(processEvents, 0);
    }

    // 快速发送事件
    emit(eventType, eventData = {}) {
        this.publish(eventType, eventData);
    }
}

// 抽象观察者类
class Observer {
    update(event, data) {
        // 子类应该重写此方法
    }
}

// 游戏状态观察者
class GameStateObserver extends Observer {
    constructor() {
        super();
        this.stateHistory = [];
    }

    update(event, data) {
        switch(event) {
            case 'level_started':
                console.log(`关卡 ${data.level} 开始`);
                this.stateHistory.push({ event: 'level_started', data, timestamp: Date.now() });
                this.onLevelStarted(data);
                break;
                
            case 'level_completed':
                console.log(`关卡 ${data.level} 完成`);
                this.stateHistory.push({ event: 'level_completed', data, timestamp: Date.now() });
                this.onLevelCompleted(data);
                break;
                
            case 'level_failed':
                console.log(`关卡 ${data.level} 失败`);
                this.stateHistory.push({ event: 'level_failed', data, timestamp: Date.now() });
                this.onLevelFailed(data);
                break;
                
            case 'player_stats_changed':
                this.onPlayerStatsChanged(data);
                break;
                
            case 'game_won':
                console.log('游戏胜利！');
                this.onGameWon(data);
                break;
                
            case 'game_lost':
                console.log('游戏失败！');
                this.onGameLost(data);
                break;
        }
    }

    onLevelStarted(data) {
        // 关卡开始时的处理
        const levelHeader = document.querySelector('.level-header');
        if (levelHeader) {
            levelHeader.classList.add('active');
        }
    }

    onLevelCompleted(data) {
        // 关卡完成时的处理
        const levelHeader = document.querySelector('.level-header');
        if (levelHeader) {
            levelHeader.classList.remove('active');
            levelHeader.classList.add('completed');
            
            // 显示完成动画
            setTimeout(() => {
                levelHeader.classList.remove('completed');
            }, 2000);
        }
    }

    onLevelFailed(data) {
        // 关卡失败时的处理
        const levelHeader = document.querySelector('.level-header');
        if (levelHeader) {
            levelHeader.classList.add('failed');
        }
    }

    onPlayerStatsChanged(data) {
        // 更新UI中的状态显示
        if (data.health !== undefined && document.getElementById('health')) {
            document.getElementById('health').textContent = data.health;
        }
        if (data.morale !== undefined && document.getElementById('morale')) {
            document.getElementById('morale').textContent = data.morale;
        }
        if (data.ammunition !== undefined && document.getElementById('ammunition')) {
            document.getElementById('ammunition').textContent = data.ammunition;
        }
    }

    onGameWon(data) {
        // 游戏胜利处理
        gameStateManager.changeState('completed');
    }

    onGameLost(data) {
        // 游戏失败处理
        gameStateManager.changeState('game_over');
    }
}

// UI更新观察者
class UIUpdateObserver extends Observer {
    update(event, data) {
        switch(event) {
            case 'progress_updated':
                this.updateProgressBar(data.progress, data.maxProgress || 100);
                break;
                
            case 'notification':
                this.showNotification(data.message, data.type || 'info');
                break;
                
            case 'timer_updated':
                this.updateTimer(data.timeLeft);
                break;
                
            case 'achievements_unlocked':
                this.showAchievement(data.achievement);
                break;
        }
    }

    updateProgressBar(current, max) {
        const progressElement = document.getElementById('progress');
        const progressBar = document.getElementById('progress-bar');
        
        if (progressElement) {
            progressElement.textContent = Math.round((current / max) * 100);
        }
        if (progressBar) {
            progressBar.style.width = `${(current / max) * 100}%`;
        }
    }

    showNotification(message, type) {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // 添加到页面
        document.body.appendChild(notification);
        
        // 自动移除
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }

    updateTimer(timeLeft) {
        const timerDisplay = document.getElementById('level-timer');
        if (timerDisplay) {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }

    showAchievement(achievement) {
        // 显示成就解锁通知
        const achievementEl = document.createElement('div');
        achievementEl.className = 'achievement-notification';
        achievementEl.innerHTML = `
            <div class="achievement-badge">🏆</div>
            <div class="achievement-text">
                <h4>成就解锁！</h4>
                <p>${achievement.title}</p>
                <small>${achievement.description}</small>
            </div>
        `;
        
        document.body.appendChild(achievementEl);
        
        // 3秒后移除
        setTimeout(() => {
            if (achievementEl.parentNode) {
                achievementEl.remove();
            }
        }, 5000);
    }
}

// 音效观察者
class AudioObserver extends Observer {
    constructor() {
        super();
        this.audioEnabled = true;
        this.sounds = {};
    }

    update(event, data) {
        if (!this.audioEnabled) return;

        switch(event) {
            case 'level_started':
                this.playSound('level_start');
                break;
                
            case 'level_completed':
                this.playSound('level_complete');
                break;
                
            case 'level_failed':
                this.playSound('level_fail');
                break;
                
            case 'decision_made':
                this.playSound('decision');
                break;
                
            case 'battle_won':
                this.playSound('victory');
                break;
                
            case 'battle_lost':
                this.playSound('defeat');
                break;
                
            case 'item_collected':
                this.playSound('collect');
                break;
        }
    }

    playSound(soundName) {
        // 在实际实现中，这里会播放音频文件
        // 现在我们只是模拟
        console.log(`播放音效: ${soundName}`);
        
        // 可以通过Web Audio API实现真正的音效
        if (typeof window.AudioContext !== 'undefined' || typeof window.webkitAudioContext !== 'undefined') {
            // 这里可以实现具体的音频播放逻辑
        }
    }

    toggleAudio(enabled) {
        this.audioEnabled = enabled;
    }
}

// 成就系统观察者
class AchievementObserver extends Observer {
    constructor() {
        super();
        this.unlockedAchievements = [];
        this.achievements = {
            'first_level': { title: '初试身手', description: '完成第一个关卡', unlocked: false },
            'quick_completion': { title: '神速通关', description: '在限定时间内完成关卡', unlocked: false },
            'perfect_score': { title: '完美表现', description: '以满分完成关卡', unlocked: false },
            'all_levels': { title: '长征英雄', description: '完成所有关卡', unlocked: false },
            'no_losses': { title: '零伤亡', description: '完成关卡且无人员损失', unlocked: false }
        };
    }

    update(event, data) {
        switch(event) {
            case 'level_completed':
                this.checkLevelAchievements(data);
                break;
                
            case 'game_won':
                this.unlockAchievement('all_levels');
                break;
        }
    }

    checkLevelAchievements(levelData) {
        // 检查特定关卡成就
        if (levelData.level === 1) {
            this.unlockAchievement('first_level');
        }
        
        // 检查时间相关的成就
        if (levelData.timeTaken && levelData.timeTaken < 120) { // 2分钟内
            this.unlockAchievement('quick_completion');
        }
        
        // 检查完美分数成就
        if (levelData.score && levelData.score >= 100) {
            this.unlockAchievement('perfect_score');
        }
    }

    unlockAchievement(key) {
        if (this.achievements[key] && !this.achievements[key].unlocked) {
            this.achievements[key].unlocked = true;
            this.unlockedAchievements.push(key);
            
            // 通知游戏事件管理器有成就解锁
            gameEventManager.emit('achievements_unlocked', {
                achievement: this.achievements[key]
            });
        }
    }
}

// 创建全局事件管理器实例
const gameEventManager = new GameEventManager();

// 创建并注册观察者
const gameStateObserver = new GameStateObserver();
const uiUpdateObserver = new UIUpdateObserver();
const audioObserver = new AudioObserver();
const achievementObserver = new AchievementObserver();

// 注册观察者到事件管理器
gameEventManager.attach(gameStateObserver);
gameEventManager.attach(uiUpdateObserver);
gameEventManager.attach(audioObserver);
gameEventManager.attach(achievementObserver);

// 为了兼容现有代码，扩展关卡函数以使用事件系统
function enhancedMakeDecision(action) {
    // 原有的决策逻辑
    let success = false;
    let message = '';
    
    switch(action) {
        case 'attack':
            if (Math.random() > 0.4) {
                success = true;
                message = "突破成功！但部队损失较大。";
                gameEventManager.emit('player_stats_changed', { health: gameLevels.playerStats.health - 20, morale: gameLevels.playerStats.morale - 10 });
                gameEventManager.emit('progress_updated', { progress: 25, maxProgress: 100 });
            } else {
                message = "突破失败！遭受重创。";
                gameEventManager.emit('player_stats_changed', { health: gameLevels.playerStats.health - 40, morale: gameLevels.playerStats.morale - 20 });
            }
            break;
            
        case 'flank':
            if (Math.random() > 0.2) {
                success = true;
                message = "迂回成功！避开了敌军主力。";
                gameEventManager.emit('player_stats_changed', { health: gameLevels.playerStats.health - 10 });
                gameEventManager.emit('progress_updated', { progress: 20, maxProgress: 100 });
            } else {
                message = "迂回失败！浪费了时间。";
                gameEventManager.emit('player_stats_changed', { morale: gameLevels.playerStats.morale - 15 });
            }
            break;
            
        case 'diplomacy':
            if (Math.random() > 0.3) {
                success = true;
                message = "获得当地群众支持！";
                gameEventManager.emit('player_stats_changed', { morale: gameLevels.playerStats.morale + 15, ammunition: gameLevels.playerStats.ammunition + 10 });
                gameEventManager.emit('progress_updated', { progress: 15, maxProgress: 100 });
            } else {
                message = "未能获得有效支援。";
            }
            break;
    }
    
    // 发送决策事件
    gameEventManager.emit('decision_made', { action, success, message });
    gameEventManager.emit('notification', { message, type: success ? 'success' : 'error' });
    
    alert(message);
}

// 修改完成关卡函数以使用事件系统
function enhancedCompleteLevel(levelNum) {
    // 更新关卡状态
    gameLevels.levelStatus[levelNum].completed = true;
    gameLevels.levelStatus[levelNum].bestScore = Date.now();
    
    // 解锁下一关
    if (levelNum < 3) {
        gameLevels.levelStatus[levelNum + 1].unlocked = true;
        gameEventManager.emit('notification', { 
            message: `恭喜！第${levelNum}关完成！第${levelNum + 1}关已解锁。`, 
            type: 'success' 
        });
    } else {
        gameEventManager.emit('notification', { 
            message: "恭喜！你已完成全部关卡，成功重走长征路！", 
            type: 'success' 
        });
        gameEventManager.emit('game_won', { all_levels_completed: true });
    }
    
    // 发送关卡完成事件
    gameEventManager.emit('level_completed', { 
        level: levelNum, 
        completed: true,
        timeTaken: 180 - getCurrentLevelTime(), // 假设的关卡时间
        score: calculateLevelScore(levelNum)
    });
    
    // 保存进度
    saveGameProgress();
    
    // 返回关卡选择界面
    setTimeout(() => {
        gameStateManager.changeState('level_select');
    }, 2000);
}

// 辅助函数
function getCurrentLevelTime() {
    // 获取当前关卡剩余时间
    const timerDisplay = document.getElementById('level-timer');
    if (timerDisplay) {
        const timeStr = timerDisplay.textContent;
        const [minutes, seconds] = timeStr.split(':').map(Number);
        return minutes * 60 + seconds;
    }
    return 0;
}

function calculateLevelScore(levelNum) {
    // 根据关卡表现计算分数
    return 100; // 简化实现
}

// 为了让现有代码使用增强的决策函数，我们需要在全局作用域定义别名
window.makeDecision = enhancedMakeDecision;
window.completeLevel = enhancedCompleteLevel;