// 状态模式实现 - 管理游戏状态

// 游戏状态枚举
const GameStates = {
    HOME: 'home',
    LEVEL_SELECT: 'level_select',
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAME_OVER: 'game_over',
    COMPLETED: 'completed'
};

// 抽象状态类
class GameState {
    constructor(name) {
        this.name = name;
    }

    enter(context) {
        console.log(`进入 ${this.name} 状态`);
    }

    exit(context) {
        console.log(`退出 ${this.name} 状态`);
    }

    update(context, deltaTime) {
        // 子类应该重写此方法
    }

    render(context) {
        // 子类应该重写此方法
    }
}

// 主页状态
class HomeState extends GameState {
    constructor() {
        super(GameStates.HOME);
    }

    enter(context) {
        super.enter(context);
        this.showHomeScreen();
    }

    showHomeScreen() {
        // 显示主页内容
        const main = document.querySelector('main');
        if (main) {
            main.innerHTML = `
                <section id="home" class="hero-section">
                    <div class="hero-content">
                        <h2>重走长征路</h2>
                        <p>体验那段艰苦卓绝的历史征程，感受革命先辈的不屈精神</p>
                        <button class="btn-primary" onclick="gameStateManager.changeState('${GameStates.LEVEL_SELECT}')">选择关卡</button>
                        <button class="btn-secondary" onclick="startGame()">开始游戏</button>
                    </div>
                </section>
            `;
        }
    }
}

// 关卡选择状态
class LevelSelectState extends GameState {
    constructor() {
        super(GameStates.LEVEL_SELECT);
    }

    enter(context) {
        super.enter(context);
        this.showLevelSelection();
    }

    showLevelSelection() {
        // 显示关卡选择界面
        const main = document.querySelector('main');
        if (main) {
            main.innerHTML = `
                <section id="levels" class="levels-section">
                    <div class="container">
                        <h2>选择关卡</h2>
                        <div class="level-selector">
                            <div class="level-card" onclick="gameStateManager.startLevel(1)">
                                <div class="level-number">第1关</div>
                                <h3>瑞金出发</h3>
                                <p>突破封锁，踏上征程</p>
                                <div class="level-status" id="level1-status">未解锁</div>
                            </div>
                            <div class="level-card" onclick="gameStateManager.startLevel(2)">
                                <div class="level-number">第2关</div>
                                <h3>遵义转折</h3>
                                <p>确立方向，扭转局势</p>
                                <div class="level-status" id="level2-status">锁定</div>
                            </div>
                            <div class="level-card" onclick="gameStateManager.startLevel(3)">
                                <div class="level-number">第3关</div>
                                <h3>胜利会师</h3>
                                <p>抵达陕北，长征胜利</p>
                                <div class="level-status" id="level3-status">锁定</div>
                            </div>
                        </div>
                        <div class="back-button">
                            <button onclick="gameStateManager.changeState('${GameStates.HOME}')">返回主页</button>
                        </div>
                    </div>
                </section>
            `;
        }
        
        // 更新关卡状态显示
        updateLevelStatusDisplay();
    }
}

// 游戏进行状态
class PlayingState extends GameState {
    constructor() {
        super(GameStates.PLAYING);
    }

    enter(context) {
        super.enter(context);
        this.levelNumber = context.currentLevel;
        this.initLevel(this.levelNumber);
    }

    initLevel(levelNum) {
        // 根据关卡号初始化相应关卡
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
        }
    }

    update(context, deltaTime) {
        // 游戏逻辑更新
    }
}

// 暂停状态
class PausedState extends GameState {
    constructor() {
        super(GameStates.PAUSED);
    }

    enter(context) {
        super.enter(context);
        this.showPauseMenu();
    }

    showPauseMenu() {
        // 显示暂停菜单
        const pauseOverlay = document.createElement('div');
        pauseOverlay.id = 'pause-overlay';
        pauseOverlay.className = 'pause-overlay';
        pauseOverlay.innerHTML = `
            <div class="pause-menu">
                <h2>游戏暂停</h2>
                <button onclick="gameStateManager.resumeGame()">继续游戏</button>
                <button onclick="gameStateManager.changeState('${GameStates.LEVEL_SELECT}')">返回关卡选择</button>
                <button onclick="gameStateManager.changeState('${GameStates.HOME}')">返回主页</button>
            </div>
        `;
        document.body.appendChild(pauseOverlay);
    }

    exit(context) {
        super.exit(context);
        // 移除暂停覆盖层
        const overlay = document.getElementById('pause-overlay');
        if (overlay) {
            overlay.remove();
        }
    }
}

// 游戏结束状态
class GameOverState extends GameState {
    constructor() {
        super(GameStates.GAME_OVER);
    }

    enter(context) {
        super.enter(context);
        this.showGameOverScreen();
    }

    showGameOverScreen() {
        const main = document.querySelector('main');
        if (main) {
            main.innerHTML = `
                <section class="game-over-section">
                    <div class="game-over-content">
                        <h2>任务失败</h2>
                        <p>红军长征的道路充满艰险，让我们重新来过。</p>
                        <button onclick="gameStateManager.restartLevel()">重新开始</button>
                        <button onclick="gameStateManager.changeState('${GameStates.LEVEL_SELECT}')">选择其他关卡</button>
                    </div>
                </section>
            `;
        }
    }
}

// 游戏完成状态
class CompletedState extends GameState {
    constructor() {
        super(GameStates.COMPLETED);
    }

    enter(context) {
        super.enter(context);
        this.showCompletionScreen();
    }

    showCompletionScreen() {
        const main = document.querySelector('main');
        if (main) {
            main.innerHTML = `
                <section class="completion-section">
                    <div class="completion-content">
                        <h2>恭喜完成！</h2>
                        <p>您已成功完成所有长征关卡，体验了这段伟大的历史征程。</p>
                        <button onclick="gameStateManager.changeState('${GameStates.HOME}')">回到主页</button>
                        <button onclick="gameStateManager.changeState('${GameStates.LEVEL_SELECT}')">选择关卡</button>
                    </div>
                </section>
            `;
        }
    }
}

// 状态管理器（单例的一部分，将在后面完善）
class GameStateManager {
    constructor() {
        this.states = {};
        this.currentState = null;
        this.previousState = null;
        this.context = {
            currentLevel: 1,
            playerStats: {
                health: 100,
                ammunition: 100,
                morale: 100
            }
        };

        // 注册所有状态
        this.registerState(new HomeState());
        this.registerState(new LevelSelectState());
        this.registerState(new PlayingState());
        this.registerState(new PausedState());
        this.registerState(new GameOverState());
        this.registerState(new CompletedState());

        // 初始化为主页状态
        this.changeState(GameStates.HOME);
    }

    registerState(state) {
        this.states[state.name] = state;
    }

    changeState(newStateName) {
        const newState = this.states[newStateName];
        if (!newState) {
            console.error(`状态 ${newStateName} 不存在`);
            return;
        }

        if (this.currentState) {
            this.currentState.exit(this.context);
            this.previousState = this.currentState;
        }

        this.currentState = newState;
        this.currentState.enter(this.context);
    }

    getCurrentState() {
        return this.currentState;
    }

    // 游戏操作方法
    startLevel(levelNum) {
        this.context.currentLevel = levelNum;
        this.changeState(GameStates.PLAYING);
    }

    pauseGame() {
        if (this.currentState && this.currentState.name !== GameStates.PAUSED) {
            this.changeState(GameStates.PAUSED);
        }
    }

    resumeGame() {
        if (this.previousState && this.previousState.name === GameStates.PLAYING) {
            this.changeState(GameStates.PLAYING);
        } else {
            this.changeState(GameStates.HOME);
        }
    }

    restartLevel() {
        if (this.context.currentLevel) {
            this.changeState(GameStates.PLAYING);
        }
    }

    update(deltaTime) {
        if (this.currentState && typeof this.currentState.update === 'function') {
            this.currentState.update(this.context, deltaTime);
        }
    }

    // 添加键盘事件监听
    setupKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            // ESC键暂停游戏
            if (e.key === 'Escape' && this.currentState && 
                this.currentState.name === GameStates.PLAYING) {
                this.pauseGame();
            }
        });
    }
}

// 全局实例
const gameStateManager = new GameStateManager();

// 初始化键盘控制
gameStateManager.setupKeyboardControls();

// 为了兼容现有代码，添加全局函数
function startGame() {
    gameStateManager.changeState(GameStates.LEVEL_SELECT);
}

function selectLevel(levelNum) {
    gameStateManager.startLevel(levelNum);
}