// 修正版部队/小人移动动画组件 - 解决重叠问题

class TroopAnimation {
    constructor(containerId) {
        this.container = document.getElementById(containerId) || document.body;
        this.troops = [];
        this.animationId = null;
        this.isAnimating = false;
        this.speed = 1; // 动画速度倍数
    }

    // 创建单个小人 - 修正版，防止重叠
    createSoldier(x, y, type = 'soldier') {
        const soldier = document.createElement('div');
        soldier.className = `troop-soldier ${type}`;
        soldier.style.position = 'absolute';
        soldier.style.left = x + 'px';
        soldier.style.top = y + 'px';
        soldier.style.fontSize = '20px';
        soldier.style.zIndex = '100';
        soldier.style.userSelect = 'none';
        soldier.style.pointerEvents = 'none'; // 防止干扰其他元素
        
        // 根据类型设置不同的图标
        switch(type) {
            case 'commander':
                soldier.textContent = '👮‍♂️';
                break;
            case 'medic':
                soldier.textContent = '👩‍⚕️';
                break;
            case 'scout':
                soldier.textContent = '👀';
                break;
            default:
                soldier.textContent = '🧍‍♂️';
        }
        
        this.container.appendChild(soldier);
        
        return {
            element: soldier,
            x: x,
            y: y,
            targetX: x,
            targetY: y,
            moving: false
        };
    }

    // 创建一支部队 - 修正版，使用更合理的间距
    createTroop(startX, startY, count = 5, formation = 'column', type = 'soldier') {
        const troop = [];
        
        for (let i = 0; i < count; i++) {
            let offsetX = 0;
            let offsetY = 0;
            
            // 根据阵型计算位置，使用更大间距避免重叠
            switch(formation) {
                case 'line': // 横排
                    offsetX = i * 45; // 增加间距
                    break;
                case 'column': // 纵列（上下排列）
                    offsetY = i * 45; // 增加间距
                    break;
                case 'triangle':
                    offsetX = i * 35;
                    offsetY = i * 30;
                    break;
                case 'circle':
                    const angle = (i / count) * Math.PI * 2;
                    offsetX = Math.cos(angle) * 60;
                    offsetY = Math.sin(angle) * 60;
                    break;
            }
            
            const soldier = this.createSoldier(startX + offsetX, startY + offsetY, type);
            troop.push(soldier);
        }
        
        this.troops.push({
            members: troop,
            formation: formation,
            leader: troop[0] // 默认第一个为队长
        });
        
        return troop;
    }

    // 移动部队到目标位置
    moveTo(troopIndex, targetX, targetY, duration = 2000) {
        const troop = this.troops[troopIndex];
        if (!troop) return;

        // 计算每个队员的目标位置
        troop.members.forEach((member, i) => {
            let offsetX = 0;
            let offsetY = 0;
            
            // 保持阵型
            switch(troop.formation) {
                case 'line':
                    offsetX = i * 45;
                    break;
                case 'column':
                    offsetY = i * 45;
                    break;
                case 'triangle':
                    offsetX = i * 35;
                    offsetY = i * 30;
                    break;
                case 'circle':
                    const angle = (i / troop.members.length) * Math.PI * 2;
                    offsetX = Math.cos(angle) * 60;
                    offsetY = Math.sin(angle) * 60;
                    break;
            }
            
            member.targetX = targetX + offsetX;
            member.targetY = targetY + offsetY;
            member.moving = true;
        });

        // 开始动画
        this.startAnimation(duration);
    }

    // 开始动画
    startAnimation(duration = 2000) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        const startTime = Date.now();
        const endTime = startTime + duration;
        
        const animate = () => {
            const now = Date.now();
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // 使用缓动函数使移动更自然
            const easeProgress = this.easeInOutQuad(progress);
            
            // 更新所有部队成员的位置
            this.troops.forEach(troop => {
                troop.members.forEach(member => {
                    if (member.moving) {
                        member.x = member.x + (member.targetX - member.x) * easeProgress;
                        member.y = member.y + (member.targetY - member.y) * easeProgress;
                        
                        member.element.style.left = Math.round(member.x) + 'px';
                        member.element.style.top = Math.round(member.y) + 'px';
                        
                        // 如果到达目标位置，停止移动
                        if (progress >= 1) {
                            member.moving = false;
                        }
                    }
                });
            });
            
            if (progress < 1) {
                this.animationId = requestAnimationFrame(animate);
            } else {
                this.isAnimating = false;
            }
        };
        
        animate();
    }

    // 缓动函数 - 使动画更自然
    easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    // 创建行军动画效果
    marchAnimation(troopIndex, waypoints, callback) {
        if (waypoints.length === 0) return;
        
        let currentIndex = 0;
        const moveNext = () => {
            if (currentIndex < waypoints.length) {
                const waypoint = waypoints[currentIndex];
                this.moveTo(troopIndex, waypoint.x, waypoint.y, 1500);
                
                // 等待移动完成后再移动到下一个点
                setTimeout(() => {
                    currentIndex++;
                    if (currentIndex < waypoints.length) {
                        moveNext();
                    } else if (callback) {
                        callback();
                    }
                }, 1600); // 比动画时间稍长一点以确保完成
            }
        };
        
        moveNext();
    }

    // 创建长征路线动画
    createMarchRoute(troopIndex, routePoints, speed = 1) {
        this.speed = speed;
        const waypoints = routePoints.map(point => ({
            x: point.x,
            y: point.y,
            label: point.label || ''
        }));
        
        this.marchAnimation(troopIndex, waypoints, () => {
            console.log('部队已到达目的地');
        });
    }

    // 清除所有部队
    clear() {
        this.troops.forEach(troop => {
            troop.members.forEach(member => {
                if (member.element && member.element.parentNode) {
                    member.element.parentNode.removeChild(member.element);
                }
            });
        });
        
        this.troops = [];
        
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        
        this.isAnimating = false;
    }
}

// 特殊动画效果类
class SpecialAnimations {
    // 创建足迹效果
    static createFootprintTrail(element, trailCount = 5) {
        for (let i = 0; i < trailCount; i++) {
            setTimeout(() => {
                const footprint = document.createElement('div');
                footprint.textContent = '👣';
                footprint.style.position = 'absolute';
                footprint.style.left = element.style.left;
                footprint.style.top = element.style.top;
                footprint.style.opacity = '0.5';
                footprint.style.fontSize = '12px';
                footprint.style.zIndex = '99';
                footprint.style.pointerEvents = 'none';
                
                document.body.appendChild(footprint);
                
                // 淡出效果
                setTimeout(() => {
                    footprint.style.transition = 'opacity 1s';
                    footprint.style.opacity = '0';
                    
                    setTimeout(() => {
                        if (footprint.parentNode) {
                            footprint.parentNode.removeChild(footprint);
                        }
                    }, 1000);
                }, 100);
            }, i * 200);
        }
    }

    // 创建旗帜飘扬效果
    static createFlagEffect(element) {
        let swayDirection = 1;
        const originalTransform = element.style.transform || '';
        
        const sway = () => {
            const rotation = 5 * Math.sin(Date.now() / 200) * swayDirection;
            element.style.transform = `${originalTransform} rotate(${rotation}deg)`;
            
            requestAnimationFrame(sway);
        };
        
        sway();
    }

    // 创建集合动画
    static createGatherAnimation(troopMembers, centerX, centerY) {
        troopMembers.forEach((member, i) => {
            setTimeout(() => {
                // 创建圆形聚集效果
                const angle = (i / troopMembers.length) * Math.PI * 2;
                const radius = 50;
                const targetX = centerX + Math.cos(angle) * radius;
                const targetY = centerY + Math.sin(angle) * radius;
                
                // 平滑移动到目标位置
                const startX = parseInt(member.element.style.left);
                const startY = parseInt(member.element.style.top);
                
                let progress = 0;
                const animate = () => {
                    progress += 0.05;
                    if (progress < 1) {
                        const currentX = startX + (targetX - startX) * progress;
                        const currentY = startY + (targetY - startY) * progress;
                        
                        member.element.style.left = currentX + 'px';
                        member.element.style.top = currentY + 'px';
                        
                        requestAnimationFrame(animate);
                    }
                };
                
                animate();
            }, i * 200);
        });
    }
}

// 为兼容现有代码，创建全局实例
const troopAnimator = new TroopAnimation('game-scene');

// 扩展关卡函数以包含动画
function enhanceLevelWithAnimation(levelNum) {
    // 清除之前的动画
    troopAnimator.clear();
    
    // 根据关卡创建不同的动画
    switch(levelNum) {
        case 1:
            // 第一关：从瑞金出发，使用纵列队形
            createRuijinMarchAnimation();
            break;
        case 2:
            // 第二关：遵义会议，使用圆形队形
            createZunyiAssemblyAnimation();
            break;
        case 3:
            // 第三关：抵达吴起镇，使用横排队形
            createWuqiArrivalAnimation();
            break;
    }
}

// 第一关动画：瑞金出发（使用纵列）
function createRuijinMarchAnimation() {
    // 创建一支部队，使用纵列队形（上下排列）
    const troop = troopAnimator.createTroop(50, 100, 6, 'column', 'soldier');
    
    // 添加指挥员在前面
    const commander = troopAnimator.createSoldier(60, 50, 'commander');
    troop.unshift(commander);
    
    // 定义行军路线
    const route = [
        { x: 100, y: 100, label: '瑞金' },
        { x: 200, y: 120, label: '突破封锁' },
        { x: 300, y: 140, label: '继续前进' },
        { x: 400, y: 160, label: '安全地带' }
    ];
    
    // 开始行军动画
    troopAnimator.createMarchRoute(0, route, 1);
}

// 第二关动画：遵义集结（使用圆形）
function createZunyiAssemblyAnimation() {
    // 创建会议参与者，使用圆形队形
    const participants = troopAnimator.createTroop(150, 100, 5, 'circle', 'soldier');
    
    // 添加领导人
    const leader = troopAnimator.createSoldier(150, 80, 'commander');
    troopAnimator.troops[0].members.push(leader);
    
    // 集合动画
    SpecialAnimations.createGatherAnimation(
        troopAnimator.troops[0].members, 
        200, 
        150
    );
}

// 第三关动画：抵达吴起镇（使用横排）
function createWuqiArrivalAnimation() {
    // 创建长途跋涉后的部队，使用横排队形
    const tiredTroop = troopAnimator.createTroop(50, 200, 8, 'line', 'soldier');
    
    // 添加到达目的地的动画
    const destinationRoute = [
        { x: 100, y: 250, label: '山路' },
        { x: 200, y: 270, label: '草地' },
        { x: 300, y: 290, label: '河流' },
        { x: 400, y: 310, label: '吴起镇' }
    ];
    
    // 缓慢的行军动画，表示长途跋涉
    troopAnimator.createMarchRoute(0, destinationRoute, 0.5); // 减慢速度
}

// 为了兼容现有代码，扩展关卡函数
const originalStartRuijinLevel = window.startRuijinLevel;
const originalStartZunyiLevel = window.startZunyiLevel;
const originalStartWuqiLevel = window.startWuqiLevel;

window.startRuijinLevel = function() {
    if (originalStartRuijinLevel) originalStartRuijinLevel();
    setTimeout(() => enhanceLevelWithAnimation(1), 1000);
};

window.startZunyiLevel = function() {
    if (originalStartZunyiLevel) originalStartZunyiLevel();
    setTimeout(() => enhanceLevelWithAnimation(2), 1000);
};

window.startWuqiLevel = function() {
    if (originalStartWuqiLevel) originalStartWuqiLevel();
    setTimeout(() => enhanceLevelWithAnimation(3), 1000);
};