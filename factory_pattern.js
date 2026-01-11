// 工厂模式实现 - 创建游戏对象

// 游戏对象基类
class GameObject {
    constructor(type, x = 0, y = 0) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.element = null;
    }

    render() {
        // 子类应该重写此方法
    }

    update() {
        // 子类应该重写此方法
    }
}

// 红军战士对象
class Soldier extends GameObject {
    constructor(x, y, soldierType = 'infantry') {
        super('soldier', x, y);
        this.soldierType = soldierType; // infantry, commander, medic等
        this.health = 100;
        this.morale = 100;
        this.createDOMElement();
    }

    createDOMElement() {
        this.element = document.createElement('div');
        this.element.className = `game-object soldier ${this.soldierType}`;
        this.element.innerHTML = `
            <div class="soldier-icon">战士来说</div>
            <div class="health-bar">
                <div class="health-fill" style="width: ${this.health}%"></div>
            </div>
        `;
        this.updatePosition();
    }

    updatePosition() {
        if (this.element) {
            this.element.style.left = this.x + 'px';
            this.element.style.top = this.y + 'px';
        }
    }

    update() {
        this.updatePosition();
        // 更新健康条
        if (this.element) {
            const healthFill = this.element.querySelector('.health-fill');
            if (healthFill) {
                healthFill.style.width = this.health + '%';
            }
        }
    }
}

// 敌军对象
class Enemy extends GameObject {
    constructor(x, y, enemyType = 'infantry') {
        super('enemy', x, y);
        this.enemyType = enemyType; // infantry, artillery, fortification等
        this.strength = 80;
        this.createDOMElement();
    }

    createDOMElement() {
        this.element = document.createElement('div');
        this.element.className = `game-object enemy ${this.enemyType}`;
        this.element.innerHTML = `
            <div class="enemy-icon">敌军</div>
            <div class="strength-bar">
                <div class="strength-fill" style="width: ${this.strength}%"></div>
            </div>
        `;
        this.updatePosition();
    }

    updatePosition() {
        if (this.element) {
            this.element.style.left = this.x + 'px';
            this.element.style.top = this.y + 'px';
        }
    }

    update() {
        this.updatePosition();
        // 更新力量条
        if (this.element) {
            const strengthFill = this.element.querySelector('.strength-fill');
            if (strengthFill) {
                strengthFill.style.width = this.strength + '%';
            }
        }
    }
}

// 物资对象
class Supply extends GameObject {
    constructor(x, y, supplyType = 'food') {
        super('supply', x, y);
        this.supplyType = supplyType; // food, medicine, ammunition, intel等
        this.amount = 50;
        this.createDOMElement();
    }

    createDOMElement() {
        this.element = document.createElement('div');
        this.element.className = `game-object supply ${this.supplyType}`;
        this.element.innerHTML = `
            <div class="supply-icon">${this.getSupplyIcon()}</div>
            <div class="supply-label">${this.getAmountText()}</div>
        `;
        this.updatePosition();
    }

    getSupplyIcon() {
        switch(this.supplyType) {
            case 'food': return '糧';
            case 'medicine': return '药';
            case 'ammunition': return '弹';
            case 'intel': return '情';
            default: return '?';
        }
    }

    getAmountText() {
        switch(this.supplyType) {
            case 'food': return `食物: ${this.amount}`;
            case 'medicine': return `药品: ${this.amount}`;
            case 'ammunition': return `弹药: ${this.amount}`;
            case 'intel': return `情报: ${this.amount}`;
            default: return `物资: ${this.amount}`;
        }
    }

    updatePosition() {
        if (this.element) {
            this.element.style.left = this.x + 'px';
            this.element.style.top = this.y + 'px';
        }
    }

    update() {
        this.updatePosition();
        if (this.element) {
            this.element.querySelector('.supply-label').textContent = this.getAmountText();
        }
    }
}

// 地形对象
class Terrain extends GameObject {
    constructor(x, y, terrainType = 'plain') {
        super('terrain', x, y);
        this.terrainType = terrainType; // plain, mountain, river, forest等
        this.passable = true;
        this.difficulty = 1;
        this.createDOMElement();
    }

    createDOMElement() {
        this.element = document.createElement('div');
        this.element.className = `game-object terrain ${this.terrainType}`;
        this.element.innerHTML = `<div class="terrain-icon">${this.getTerrainIcon()}</div>`;
        this.updatePosition();
    }

    getTerrainIcon() {
        switch(this.terrainType) {
            case 'plain': return '平';
            case 'mountain': return '山';
            case 'river': return '河';
            case 'forest': return '林';
            case 'swamp': return '沼';
            default: return '?';
        }
    }

    updatePosition() {
        if (this.element) {
            this.element.style.left = this.x + 'px';
            this.element.style.top = this.y + 'px';
        }
    }

    update() {
        this.updatePosition();
    }
}

// 事件对象
class EventObject extends GameObject {
    constructor(x, y, eventType = 'story') {
        super('event', x, y);
        this.eventType = eventType; // story, decision, battle, meeting等
        this.triggered = false;
        this.createDOMElement();
    }

    createDOMElement() {
        this.element = document.createElement('div');
        this.element.className = `game-object event ${this.eventType}`;
        this.element.innerHTML = `<div class="event-icon">${this.getEventIcon()}</div>`;
        this.element.addEventListener('click', () => this.trigger());
        this.updatePosition();
    }

    getEventIcon() {
        switch(this.eventType) {
            case 'story': return '📖';
            case 'decision': return '💭';
            case 'battle': return '⚔️';
            case 'meeting': return '👥';
            default: return '❓';
        }
    }

    trigger() {
        if (!this.triggered) {
            this.triggered = true;
            this.handleEvent();
        }
    }

    handleEvent() {
        // 根据事件类型触发不同逻辑
        switch(this.eventType) {
            case 'story':
                showStoryEvent();
                break;
            case 'decision':
                showDecisionEvent();
                break;
            case 'battle':
                startBattleEvent();
                break;
            case 'meeting':
                startMeetingEvent();
                break;
        }
    }

    updatePosition() {
        if (this.element) {
            this.element.style.left = this.x + 'px';
            this.element.style.top = this.y + 'px';
        }
    }

    update() {
        this.updatePosition();
    }
}

// 游戏对象工厂
class GameObjectFactory {
    static create(type, x, y, ...args) {
        switch(type.toLowerCase()) {
            case 'soldier':
                return new Soldier(x, y, args[0]);
            case 'enemy':
                return new Enemy(x, y, args[0]);
            case 'supply':
                return new Supply(x, y, args[0]);
            case 'terrain':
                return new Terrain(x, y, args[0]);
            case 'event':
                return new EventObject(x, y, args[0]);
            default:
                console.warn(`未知的游戏对象类型: ${type}`);
                return null;
        }
    }

    // 批量创建对象
    static createBatch(configs) {
        const objects = [];
        configs.forEach(config => {
            const obj = GameObjectFactory.create(
                config.type, 
                config.x, 
                config.y, 
                ...(config.args || [])
            );
            if (obj) {
                objects.push(obj);
            }
        });
        return objects;
    }

    // 创建特定场景的对象组
    static createRuijinScene() {
        return GameObjectFactory.createBatch([
            { type: 'soldier', x: 100, y: 200, args: ['commander'] },
            { type: 'soldier', x: 150, y: 220, args: ['infantry'] },
            { type: 'soldier', x: 200, y: 240, args: ['medic'] },
            { type: 'enemy', x: 400, y: 150, args: ['fortification'] },
            { type: 'enemy', x: 450, y: 180, args: ['artillery'] },
            { type: 'supply', x: 300, y: 300, args: ['food'] },
            { type: 'supply', x: 320, y: 320, args: ['medicine'] },
            { type: 'terrain', x: 0, y: 400, args: ['mountain'] },
            { type: 'event', x: 250, y: 100, args: ['decision'] }
        ]);
    }

    static createZunyiScene() {
        return GameObjectFactory.createBatch([
            { type: 'soldier', x: 150, y: 150, args: ['commander'] },
            { type: 'soldier', x: 200, y: 150, args: ['leader'] },
            { type: 'soldier', x: 250, y: 150, args: ['advisor'] },
            { type: 'terrain', x: 0, y: 300, args: ['plain'] },
            { type: 'event', x: 300, y: 200, args: ['meeting'] },
            { type: 'event', x: 350, y: 250, args: ['decision'] }
        ]);
    }

    static createWuqiScene() {
        return GameObjectFactory.createBatch([
            { type: 'soldier', x: 100, y: 300, args: ['commander'] },
            { type: 'soldier', x: 150, y: 320, args: ['veteran'] },
            { type: 'terrain', x: 0, y: 100, args: ['mountain'] },
            { type: 'terrain', x: 0, y: 200, args: ['swamp'] },
            { type: 'terrain', x: 0, y: 400, args: ['plain'] },
            { type: 'event', x: 400, y: 250, args: ['story'] },
            { type: 'supply', x: 350, y: 350, args: ['intel'] }
        ]);
    }
}

// 为兼容现有代码，添加全局访问方法
window.GameObjectFactory = GameObjectFactory;

// 示例：在关卡中使用工厂模式
function loadLevelWithFactory(levelNum) {
    let sceneObjects = [];
    
    switch(levelNum) {
        case 1:
            sceneObjects = GameObjectFactory.createRuijinScene();
            break;
        case 2:
            sceneObjects = GameObjectFactory.createZunyiScene();
            break;
        case 3:
            sceneObjects = GameObjectFactory.createWuqiScene();
            break;
        default:
            sceneObjects = GameObjectFactory.createRuijinScene();
    }
    
    // 将对象添加到游戏场景
    const gameScene = document.querySelector('.game-scene');
    if (gameScene) {
        sceneObjects.forEach(obj => {
            if (obj.element) {
                gameScene.appendChild(obj.element);
            }
        });
    }
    
    return sceneObjects;
}