// 单例模式实现 - 管理全局状态

// 游戏配置单例
class GameConfig {
    constructor() {
        if (GameConfig.instance) {
            return GameConfig.instance;
        }

        // 游戏基本配置
        this.config = {
            volume: 0.7,
            musicEnabled: true,
            soundEnabled: true,
            difficulty: 'normal', // easy, normal, hard
            language: 'zh-CN',
            enableAIGC: true,
            enableParticles: true,
            enableAchievements: true
        };

        // 游戏统计数据
        this.stats = {
            gamesPlayed: 0,
            levelsCompleted: 0,
            totalPlayTime: 0,
            achievementsUnlocked: 0,
            lastPlayed: null
        };

        // 游戏状态
        this.gameState = {
            currentLevel: 1,
            playerHealth: 100,
            playerMorale: 100,
            playerAmmunition: 100,
            unlockedLevels: [1],
            completedLevels: [],
            currentScore: 0
        };

        GameConfig.instance = this;
        return this;
    }

    // 获取配置
    getConfig(key) {
        if (key) {
            return this.config[key];
        }
        return this.config;
    }

    // 设置配置
    setConfig(key, value) {
        this.config[key] = value;
        this.saveToStorage();
    }

    // 获取统计信息
    getStats(key) {
        if (key) {
            return this.stats[key];
        }
        return this.stats;
    }

    // 更新统计信息
    updateStats(key, value) {
        if (typeof key === 'object') {
            // 批量更新
            Object.assign(this.stats, key);
        } else {
            this.stats[key] = value;
        }
        this.saveToStorage();
    }

    // 获取游戏状态
    getGameState(key) {
        if (key) {
            return this.gameState[key];
        }
        return this.gameState;
    }

    // 设置游戏状态
    setGameState(key, value) {
        if (typeof key === 'object') {
            // 批量设置
            Object.assign(this.gameState, key);
        } else {
            this.gameState[key] = value;
        }
        this.saveToStorage();
    }

    // 解锁关卡
    unlockLevel(levelNum) {
        if (!this.gameState.unlockedLevels.includes(levelNum)) {
            this.gameState.unlockedLevels.push(levelNum);
            this.saveToStorage();
            return true;
        }
        return false;
    }

    // 完成关卡
    completeLevel(levelNum) {
        if (!this.gameState.completedLevels.includes(levelNum)) {
            this.gameState.completedLevels.push(levelNum);
            this.stats.levelsCompleted++;
            
            // 如果这是新的一关，解锁下一关（如果不是最后一关）
            if (levelNum < 3) {
                this.unlockLevel(levelNum + 1);
            }
            
            this.saveToStorage();
            return true;
        }
        return false;
    }

    // 开始新游戏
    startNewGame() {
        this.gameState = {
            currentLevel: 1,
            playerHealth: 100,
            playerMorale: 100,
            playerAmmunition: 100,
            unlockedLevels: [1],
            completedLevels: [],
            currentScore: 0
        };
        
        this.stats.gamesPlayed++;
        this.stats.lastPlayed = new Date().toISOString();
        
        this.saveToStorage();
    }

    // 保存到本地存储
    saveToStorage() {
        try {
            const saveData = {
                config: this.config,
                stats: this.stats,
                gameState: this.gameState
            };
            localStorage.setItem('changzhengSaveData', JSON.stringify(saveData));
        } catch (e) {
            console.error('保存游戏数据失败:', e);
        }
    }

    // 从本地存储加载
    loadFromStorage() {
        try {
            const saveData = localStorage.getItem('changzhengSaveData');
            if (saveData) {
                const parsed = JSON.parse(saveData);
                
                // 合并保存的数据，保持默认配置不变
                Object.assign(this.config, parsed.config || {});
                Object.assign(this.stats, parsed.stats || {});
                Object.assign(this.gameState, parsed.gameState || {});
            }
        } catch (e) {
            console.error('加载游戏数据失败:', e);
        }
    }

    // 重置所有数据
    resetAllData() {
        if (confirm('确定要重置所有游戏数据吗？此操作不可撤销。')) {
            this.config = {
                volume: 0.7,
                musicEnabled: true,
                soundEnabled: true,
                difficulty: 'normal',
                language: 'zh-CN',
                enableAIGC: true,
                enableParticles: true,
                enableAchievements: true
            };

            this.stats = {
                gamesPlayed: 0,
                levelsCompleted: 0,
                totalPlayTime: 0,
                achievementsUnlocked: 0,
                lastPlayed: null
            };

            this.gameState = {
                currentLevel: 1,
                playerHealth: 100,
                playerMorale: 100,
                playerAmmunition: 100,
                unlockedLevels: [1],
                completedLevels: [],
                currentScore: 0
            };

            this.saveToStorage();
            return true;
        }
        return false;
    }

    // 获取实例（虽然构造函数已经处理了这一点）
    static getInstance() {
        if (!GameConfig.instance) {
            GameConfig.instance = new GameConfig();
        }
        return GameConfig.instance;
    }
}

// AI历史助手单例
class AIHistoricalAssistant {
    constructor() {
        if (AIHistoricalAssistant.instance) {
            return AIHistoricalAssistant.instance;
        }

        this.isEnabled = true;
        this.knowledgeBase = this.initializeKnowledgeBase();
        this.conversationHistory = [];
        this.personality = {
            tone: 'educational',
            formality: 'high',
            focus: 'historical_accuracy'
        };

        AIHistoricalAssistant.instance = this;
        return this;
    }

    initializeKnowledgeBase() {
        // 历史知识库
        return {
            general: [
                "长征是中国共产党历史上的伟大转折点",
                "长征体现了红军不畏艰险、百折不挠的精神",
                "长征保存了革命力量，为后来的胜利奠定基础"
            ],
            ruijin: [
                "1934年10月，红军从江西瑞金出发开始长征",
                "第五次反围剿失败是长征的直接原因",
                "瑞金是中华苏维埃共和国的首都"
            ],
            zunyi: [
                "1935年1月，遵义会议召开",
                "遵义会议确立了毛泽东同志在党和红军中的领导地位",
                "遵义会议是中国共产党历史上的重要转折点"
            ],
            wuqi: [
                "1935年10月，中央红军到达陕北吴起镇",
                "长征历时一年，行程二万五千里",
                "长征胜利标志着中国革命进入新阶段"
            ]
        };
    }

    // 获取AI建议
    getAdvice(level, context = '') {
        if (!this.isEnabled) return '';

        const key = this.getLevelKey(level);
        const knowledge = this.knowledgeBase[key] || this.knowledgeBase.general;
        const advice = knowledge[Math.floor(Math.random() * knowledge.length)];
        
        // 记录对话历史
        this.conversationHistory.push({
            timestamp: Date.now(),
            level: level,
            context: context,
            advice: advice
        });

        return advice;
    }

    getLevelKey(level) {
        switch(level) {
            case 1: return 'ruijin';
            case 2: return 'zunyi';
            case 3: return 'wuqi';
            default: return 'general';
        }
    }

    // 设置AI助手状态
    setEnabled(enabled) {
        this.isEnabled = enabled;
    }

    // 获取对话历史
    getConversationHistory() {
        return [...this.conversationHistory];
    }

    // 清空对话历史
    clearConversationHistory() {
        this.conversationHistory = [];
    }

    static getInstance() {
        if (!AIHistoricalAssistant.instance) {
            AIHistoricalAssistant.instance = new AIHistoricalAssistant();
        }
        return AIHistoricalAssistant.instance;
    }
}

// 资源管理器单例
class ResourceManager {
    constructor() {
        if (ResourceManager.instance) {
            return ResourceManager.instance;
        }

        this.loadedResources = new Map();
        this.loadingPromises = new Map();
        this.resourcePaths = {
            images: {
                'hero-bg': 'hero-bg.jpg',
                'poster': 'poster.jpg',
                'map': 'map.jpg'
            },
            videos: {
                'changzheng': 'changzheng.mp4',
                'documentary': 'changzheng_documentary.mp4',
                'animation': 'changzheng_animation.mp4',
                'battle': 'changzheng_battle.mp4'
            }
        };

        ResourceManager.instance = this;
        return this;
    }

    // 预加载资源
    async preloadResource(type, name) {
        const resourceKey = `${type}_${name}`;
        
        // 如果已经在加载，返回现有Promise
        if (this.loadingPromises.has(resourceKey)) {
            return this.loadingPromises.get(resourceKey);
        }

        // 如果已经加载，直接返回
        if (this.loadedResources.has(resourceKey)) {
            return this.loadedResources.get(resourceKey);
        }

        const path = this.resourcePaths[type][name];
        if (!path) {
            throw new Error(`未知资源: ${type}/${name}`);
        }

        const promise = this.loadResource(type, path)
            .then(resource => {
                this.loadedResources.set(resourceKey, resource);
                this.loadingPromises.delete(resourceKey);
                return resource;
            })
            .catch(err => {
                this.loadingPromises.delete(resourceKey);
                throw err;
            });

        this.loadingPromises.set(resourceKey, promise);
        return promise;
    }

    // 加载资源的具体实现
    loadResource(type, path) {
        return new Promise((resolve, reject) => {
            switch(type) {
                case 'images':
                    const img = new Image();
                    img.onload = () => resolve(img);
                    img.onerror = () => reject(new Error(`无法加载图片: ${path}`));
                    img.src = path;
                    break;
                    
                case 'videos':
                    const video = document.createElement('video');
                    video.onloadeddata = () => resolve(video);
                    video.onerror = () => reject(new Error(`无法加载视频: ${path}`));
                    video.src = path;
                    break;
                    
                default:
                    reject(new Error(`不支持的资源类型: ${type}`));
            }
        });
    }

    // 检查资源是否已加载
    isLoaded(type, name) {
        const resourceKey = `${type}_${name}`;
        return this.loadedResources.has(resourceKey);
    }

    // 获取已加载的资源
    getResource(type, name) {
        const resourceKey = `${type}_${name}`;
        return this.loadedResources.get(resourceKey);
    }

    // 清理资源
    clearResource(type, name) {
        const resourceKey = `${type}_${name}`;
        this.loadedResources.delete(resourceKey);
    }

    static getInstance() {
        if (!ResourceManager.instance) {
            ResourceManager.instance = new ResourceManager();
        }
        return ResourceManager.instance;
    }
}

// 创建全局单例实例
const gameConfig = GameConfig.getInstance();
const aiAssistant = AIHistoricalAssistant.getInstance();
const resourceManager = ResourceManager.getInstance();

// 初始化时从本地存储加载数据
gameConfig.loadFromStorage();

// 为了兼容现有代码，暴露一些全局函数
function updatePlayerStats(stats) {
    gameConfig.setGameState(stats);
    gameEventManager.emit('player_stats_changed', stats);
}

function getCurrentGameState() {
    return gameConfig.getGameState();
}

function unlockNextLevel() {
    const currentLevel = gameConfig.getGameState('currentLevel');
    if (currentLevel < 3) {
        gameConfig.unlockLevel(currentLevel + 1);
    }
}

// 扩展完成关卡函数以使用单例
function singletonEnhancedCompleteLevel(levelNum) {
    // 使用单例更新游戏状态
    gameConfig.completeLevel(levelNum);
    
    // 更新统计数据
    gameConfig.updateStats('levelsCompleted', gameConfig.getStats('levelsCompleted') + 1);
    
    // 如果完成所有关卡
    if (levelNum === 3) {
        gameEventManager.emit('game_won', { all_levels_completed: true });
    } else {
        gameEventManager.emit('level_completed', { level: levelNum });
    }
    
    // 保存数据
    gameConfig.saveToStorage();
    
    // 返回关卡选择界面
    setTimeout(() => {
        gameStateManager.changeState('level_select');
    }, 2000);
}

// 为了让现有代码使用增强的完成关卡函数
window.completeLevel = singletonEnhancedCompleteLevel;