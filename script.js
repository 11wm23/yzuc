// 获取DOM元素
const stampCanvas = document.getElementById('stampCanvas');
const ctx = stampCanvas.getContext('2d');
const stampTextInput = document.getElementById('stampText');
const stampNameInput = document.getElementById('stampName');
const stampNumberInput = document.getElementById('stampNumber');
const textColorInput = document.getElementById('textColor');
const stampColorInput = document.getElementById('stampColor');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const fileFormatSelect = document.getElementById('fileFormat');
const logoTypeRadios = document.getElementsByName('logoType');

// 初始化画布
function initCanvas(size) {
    stampCanvas.width = size;
    stampCanvas.height = size;
}

// 生成印章
function generateStamp() {
    // 获取用户输入
    const stampText = stampTextInput.value || '虚拟长征联盟制作';
    const stampName = stampNameInput.value || '联盟专用章';
    const stampNumber = stampNumberInput.value || '663886260';
    const size = 300; // 固定印章大小
    const textColor = textColorInput.value || '#ff0000'; // 默认红色
    const stampColor = stampColorInput.value || '#ff0000'; // 默认红色
    
    // 确定选择的logo类型
    let logoType = 'star';
    for (const radio of logoTypeRadios) {
        if (radio.checked) {
            logoType = radio.value;
            break;
        }
    }
    
    // 设置画布大小
    initCanvas(size);
    
    // 清空画布
    ctx.clearRect(0, 0, size, size);
    
    // 设置文字样式
    ctx.fillStyle = textColor;
    ctx.strokeStyle = textColor;
    ctx.lineWidth = 2;
    
    // 绘制外圈（使用印章颜色）
    drawOuterCircle(size, stampColor);
    
    // 绘制中心Logo（使用印章颜色）
    drawCenterLogo(size, logoType, stampColor);
    
    // 绘制印文
    drawStampText(stampText, size, textColor);
    
    // 绘制章名
    drawStampName(stampName, size, textColor);
    
    // 绘制编码
    if (stampNumber) {
        drawStampNumber(stampNumber, size, textColor);
    }
}

// 绘制外圈
function drawOuterCircle(size, color) {
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.47;
    
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.lineWidth = size * 0.03;
    ctx.stroke();
}

// 绘制中心Logo
function drawCenterLogo(size, logoType, color) {
    const centerX = size / 2;
    const centerY = size / 2;
    const logoSize = size * 0.14; // 缩小五角星大小，从0.18调整为0.14
    
    // 确保使用传入的印章颜色参数
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    
    if (logoType === 'star') {
        // 传递印章颜色参数给drawStar函数
        drawStar(centerX, centerY, logoSize, color);
    }
    // 'none' 选项不绘制任何内容
}

// 绘制五角星
function drawStar(x, y, radius, color) {
    const outerRadius = radius * 0.95;
    const innerRadius = radius * 0.4;
    const points = 5;
    
    ctx.fillStyle = color;
    ctx.beginPath();
    
    for (let i = 0; i < points * 2; i++) {
        const currentRadius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (i * Math.PI) / points - Math.PI / 2;
        const pointX = x + currentRadius * Math.cos(angle);
        const pointY = y + currentRadius * Math.sin(angle);
        
        if (i === 0) {
            ctx.moveTo(pointX, pointY);
        } else {
            ctx.lineTo(pointX, pointY);
        }
    }
    
    ctx.closePath();
    ctx.fill();
}

// Logo 相关函数已精简

// 绘制印文（环形文字）
function drawStampText(text, size, color) {
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.40;
    const fontSize = size * 0.08;
    
    ctx.font = `bold ${fontSize}px "Microsoft YaHei", Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    
    // 计算每个字符的角度
    const anglePerChar = (2 * Math.PI * 0.7) / text.length;
    
    // 绘制每个字符
    for (let i = 0; i < text.length; i++) {
        const angle = anglePerChar * i - Math.PI / 2 - (anglePerChar * text.length) / 2 + anglePerChar / 2;
        const charX = centerX + radius * Math.cos(angle);
        const charY = centerY + radius * Math.sin(angle);
        
        ctx.save();
        ctx.translate(charX, charY);
        ctx.rotate(angle + Math.PI / 2);
        ctx.fillText(text[i], 0, 0);
        ctx.restore();
    }
}

// 绘制章名
function drawStampName(name, size, color) {
    const centerX = size / 2;
    const centerY = size * 0.74;
    const fontSize = size * 0.075;
    
    ctx.font = `bold ${fontSize}px "Microsoft YaHei", Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    
    ctx.fillText(name, centerX, centerY);
}

// 绘制编码（环形显示在底部）
function drawStampNumber(number, size, color) {
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.43; // 比外圈稍小
    const fontSize = size * 0.045;
    
    ctx.font = `normal ${fontSize}px "Microsoft YaHei", Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    
    // 计算每个字符的角度，减小角度范围以缩小编距
    const anglePerChar = (Math.PI * 0.5) / number.length;
    
    // 绘制每个字符，反转索引以修正显示顺序
    for (let i = 0; i < number.length; i++) {
        // 计算角度，使文字显示在底部半圆
        const angle = Math.PI / 2 + anglePerChar * i - (anglePerChar * number.length) / 2 + anglePerChar / 2;
        const charX = centerX + radius * Math.cos(angle);
        const charY = centerY + radius * Math.sin(angle);
        
        ctx.save();
        ctx.translate(charX, charY);
        ctx.rotate(angle - Math.PI / 2); // 修正旋转角度，使文字不再倒立
        // 使用number[number.length - 1 - i]反转字符顺序
        ctx.fillText(number[number.length - 1 - i], 0, 0);
        ctx.restore();
    }
}



// 下载印章
function downloadStamp() {
    // 获取Canvas内容
    const canvas = document.getElementById('stampCanvas');
    if (!canvas) return;
    
    // 创建下载链接
    const downloadLink = document.createElement('a');
    
    // 根据选择的格式设置下载类型
    const format = fileFormatSelect.value || 'jpg';
    const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
    const fileName = `电子印章.${format}`;
    
    downloadLink.href = canvas.toDataURL(mimeType);
    downloadLink.download = fileName;
    
    // 触发下载
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
}

// 事件监听
generateBtn.addEventListener('click', generateStamp);
downloadBtn.addEventListener('click', downloadStamp);

// 页面加载时初始化
window.addEventListener('load', function() {
    // 生成默认印章
    generateStamp();
    
    // 添加输入验证和实时预览功能
    function sanitizeInput(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    }
    
    // 绑定事件监听器
    function bindEvent(elementId, event, callback) {
        const element = document.getElementById(elementId);
        if (element) {
            element.addEventListener(event, callback);
        }
    }
    
    // 添加实时预览功能（带输入验证）
    const inputs = [stampTextInput, stampNameInput, stampNumberInput, textColorInput, stampColorInput];
    inputs.forEach(input => {
        input.addEventListener('input', function(e) {
            // 限制输入长度和字符集
            const sanitized = e.target.value.replace(/[<>"'&]/g, '').substring(0, 50);
            if (sanitized !== e.target.value) {
                e.target.value = sanitized;
            }
            generateStamp();
        });
    });
    
    for (const radio of logoTypeRadios) {
        radio.addEventListener('change', generateStamp);
    }
});