// AI Coding Plan 导航站 - 主脚本

document.addEventListener('DOMContentLoaded', function() {
  // 移动端菜单切换（如果需要）
  const navLinks = document.querySelector('.nav-links');
  
  // 平滑滚动
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 卡片悬停效果增强
  document.querySelectorAll('.tool-card, .quick-link').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s ease';
    });
  });

  // 点击统计（可选，接入分析平台）
  document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener('click', function() {
      const url = this.href;
      console.log('External link clicked:', url);
      // 可以在这里接入百度统计、Google Analytics 等
    });
  });
});
