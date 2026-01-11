// 红军长征游戏 - JavaScript功能实现

// 获取视频元素
const video = document.getElementById('historicalVideo');
const playBtn = document.getElementById('playBtn');

// 游戏状态
let gameState = {
    currentVideo: 'changzheng.mp4',
    isPlaying: false,
    gameStarted: false
};

// 开始游戏函数
function startGame() {
    if (!gameState.gameStarted) {
        gameState.gameStarted = true;
        alert('欢迎来到红军长征之路！您将体验这段伟大的历史征程。');
        
        // 滚动到视频区域
        document.getElementById('videos').scrollIntoView({ 
            behavior: 'smooth' 
        });
    } else {
        // 如果游戏已开始，则直接进入游戏模式
        toggleFullScreen();
    }
}

// 播放/暂停视频
function togglePlay() {
    if (video.paused) {
        video.play();
        playBtn.textContent = '暂停';
        gameState.isPlaying = true;
    } else {
        video.pause();
        playBtn.textContent = '播放';
        gameState.isPlaying = false;
    }
}

// 切换视频类型
function changeVideo(type) {
    let videoSrc = '';
    let videoTitle = '';
    
    switch(type) {
        case 'doc':
            videoSrc = 'changzheng_documentary.mp4';
            videoTitle = '长征纪录片';
            break;
        case 'animation':
            videoSrc = 'changzheng_animation.mp4';
            videoTitle = '长征动画片';
            break;
        case 'battle':
            videoSrc = 'changzheng_battle.mp4';
            videoTitle = '长征战斗场景';
            break;
        default:
            videoSrc = 'changzheng.mp4';
            videoTitle = '长征总览';
    }
    
    // 更新视频源
    const source = video.querySelector('source');
    source.src = videoSrc;
    video.load(); // 重新加载视频
    
    // 更新按钮文本和状态
    playBtn.textContent = '播放';
    gameState.isPlaying = false;
    
    // 显示提示信息
    alert(`已切换到：${videoTitle}`);
}

// 全屏播放
function toggleFullScreen() {
    if (!document.fullscreenElement) {
        if (video.requestFullscreen) {
            video.requestFullscreen();
        } else if (video.mozRequestFullScreen) { /* Firefox */
            video.mozRequestFullScreen();
        } else if (video.webkitRequestFullscreen) { /* Chrome, Safari & Opera */
            video.webkitRequestFullscreen();
        } else if (video.msRequestFullscreen) { /* IE/Edge */
            video.msRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) { /* Firefox */
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) { /* Chrome, Safari & Opera */
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) { /* IE/Edge */
            document.msExitFullscreen();
        }
    }
}

// 视频播放事件监听
video.addEventListener('play', function() {
    console.log('视频开始播放');
});

video.addEventListener('pause', function() {
    console.log('视频已暂停');
});

video.addEventListener('ended', function() {
    console.log('视频播放结束');
    playBtn.textContent = '播放';
    gameState.isPlaying = false;
});

// 导航滚动功能
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 地图标记点交互
document.querySelectorAll('.point').forEach(point => {
    point.addEventListener('click', function() {
        const location = this.getAttribute('data-location');
        showLocationInfo(location);
    });
});

// 显示地点信息
function showLocationInfo(location) {
    let info = '';
    
    switch(location) {
        case '瑞金':
            info = '瑞金 - 长征起点：1934年10月，中央红军从这里开始了举世闻名的二万五千里长征。';
            break;
        case '遵义':
            info = '遵义 - 遵义会议：1935年1月15日至17日，中共中央政治局在遵义召开扩大会议，确立了毛泽东同志在党和红军中的领导地位。';
            break;
        case '泸定桥':
            info = '泸定桥 - 飞夺泸定桥：1935年5月29日，红四团22名勇士冒着枪林弹雨，攀着铁链向对岸冲去，成功夺取泸定桥。';
            break;
        case '腊子口':
            info = '腊子口 - 腊子口战役：1935年9月17日，红军攻破天险腊子口，打开了北上抗日的通道。';
            break;
        case '吴起镇':
            info = '吴起镇 - 长征终点：1935年10月19日，中央红军到达陕北吴起镇，标志着历时一年的长征结束。';
            break;
        default:
            info = `关于${location}的历史信息`;
    }
    
    alert(info);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('红军长征之路游戏已加载完成');
    
    // 初始化视频元素
    video.volume = 0.7; // 设置默认音量
    
    // 添加键盘快捷键
    document.addEventListener('keydown', function(e) {
        // 空格键控制播放/暂停
        if (e.code === 'Space' && e.target !== document.querySelector('input')) {
            e.preventDefault();
            togglePlay();
        }
        
        // F键全屏
        if (e.code === 'KeyF') {
            toggleFullScreen();
        }
    });
});

// 添加历史事件时间线动画效果
window.addEventListener('scroll', function() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        const itemPosition = item.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (itemPosition < screenPosition) {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }
    });
});

// 游戏进度保存功能
function saveProgress() {
    localStorage.setItem('changzhengGameProgress', JSON.stringify(gameState));
}

function loadProgress() {
    const saved = localStorage.getItem('changzhengGameProgress');
    if (saved) {
        gameState = JSON.parse(saved);
    }
}

// 页面卸载前保存进度
window.addEventListener('beforeunload', saveProgress);

// 页面加载后恢复进度
window.addEventListener('load', loadProgress);