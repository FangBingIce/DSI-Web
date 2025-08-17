// 导航栏滚动效果
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('py-2', 'bg-coal/95');
    navbar.classList.remove('py-3', 'bg-coal/80');
  } else {
    navbar.classList.add('py-3', 'bg-coal/80');
    navbar.classList.remove('py-2', 'bg-coal/95');
  }
});

// 移动端菜单切换
document.getElementById('menu-toggle').addEventListener('click', function() {
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenu.classList.toggle('hidden');
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    // 关闭移动菜单（如果打开）
    document.getElementById('mobile-menu').classList.add('hidden');
    
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// 复制服务器IP
document.getElementById('copy-ip').addEventListener('click', function() {
  const ip = document.getElementById('server-ip').textContent;
  navigator.clipboard.writeText(ip).then(() => {
    const originalIcon = this.innerHTML;
    this.innerHTML = '<i class="fa fa-check"></i>';
    setTimeout(() => {
      this.innerHTML = originalIcon;
    }, 2000);
  });
});

// 生成背景方块
function createBackgroundCubes() {
  const container = document.getElementById('bg-cubes');
  const colors = ['#7CFC00', '#8B4513', '#A9A9A9', '#2C2C2C', '#FFD700', '#B9F2FF', '#C41E3A'];
  
  for (let i = 0; i < 50; i++) {
    const cube = document.createElement('div');
    const size = Math.random() * 40 + 10;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    cube.style.width = `${size}px`;
    cube.style.height = `${size}px`;
    cube.style.backgroundColor = color;
    cube.style.position = 'absolute';
    cube.style.top = `${Math.random() * 100}%`;
    cube.style.left = `${Math.random() * 100}%`;
    cube.style.opacity = Math.random() * 0.5 + 0.1;
    cube.style.animation = `float ${Math.random() * 20 + 10}s linear infinite`;
    cube.style.animationDelay = `${Math.random() * 10}s`;
    
    container.appendChild(cube);
  }
}

// 生成漂浮方块
function createFloatingBlocks() {
  const container = document.getElementById('floating-blocks');
  const textures = ['grass-texture', 'dirt-texture', 'redstone-texture'];
  
  for (let i = 0; i < 30; i++) {
    const block = document.createElement('div');
    const size = Math.random() * 60 + 20;
    const texture = textures[Math.floor(Math.random() * textures.length)];
    
    block.classList.add(texture);
    block.style.width = `${size}px`;
    block.style.height = `${size}px`;
    block.style.position = 'absolute';
    block.style.top = `${Math.random() * 100}%`;
    block.style.left = `${Math.random() * 100}%`;
    block.style.animation = `float ${Math.random() * 40 + 20}s linear infinite`;
    block.style.animationDelay = `${Math.random() * 20}s`;
    
    container.appendChild(block);
  }
}

// 玩家统计图表
function initPlayerChart() {
  const ctx = document.getElementById('playerChart').getContext('2d');
  
  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '现在'],
      datasets: [{
        label: '在线玩家数',
        data: [8, 5, 12, 32, 45, 38, 24],
        borderColor: '#7CFC00',
        backgroundColor: 'rgba(124, 252, 0, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        },
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        }
      },
      plugins: {
        legend: {
          labels: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        }
      }
    }
  });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', function() {
  createBackgroundCubes();
  createFloatingBlocks();
  initPlayerChart();
  
  // 模拟玩家数量变化
  setInterval(() => {
    const currentCount = parseInt(document.getElementById('player-count').textContent);
    const newCount = Math.max(10, Math.min(99, currentCount + (Math.random() > 0.5 ? 1 : -1)));
    document.getElementById('player-count').textContent = `${newCount}/100`;
  }, 5000);
});