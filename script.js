// Initialize JS Active state
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio script initialized');
    
    // Add js-active class to body
    document.body.classList.add('js-active');

const projects = [
    {
        id: 1,
        title: 'نظام بقالتي المتكامل',
        shortDesc: 'نظام إدارة متكامل للبقالات والمحلات التجارية يشمل المشتريات، المبيعات، والمخزون.',
        fullDesc: `
            <div class="project-features">
                <div class="feature-item">
                    <h4>1. الرئيسية</h4>
                    <p>نظرة بانورامية سريعة على الأموال والمنتجات المنتهية.</p>
                </div>
                <div class="feature-item">
                    <h4>2. إدارة المنتجات</h4>
                    <p>لتعريف الأصناف الجديدة وتحديد تكلفتها الأولية.</p>
                </div>
                <div class="feature-item">
                    <h4>3. المشتريات</h4>
                    <p>لتوثيق فواتير الشراء من الموردين ومتابعة التدفقات الداخلة.</p>
                </div>
                <div class="feature-item">
                    <h4>4. المبيعات</h4>
                    <p>لتسجيل عمليات البيع اليومية وحساب الأرباح اللحظية لكل فاتورة.</p>
                </div>
                <div class="feature-item">
                    <h4>5. المخزن</h4>
                    <p>أداة رقابية لمتابعة كميات الجرد الحالية وقيمة البضاعة المتوفرة.</p>
                </div>
                <div class="feature-item">
                    <h4>6. التقارير</h4>
                    <p>تحليل ذكي يوضح المنتجات الأكثر ربحية ونسبة الهامش الربحي لكل صنف.</p>
                </div>
            </div>
        `,
        icon: '🏪',
        images: [
            { url: 'images2/1.png', caption: 'الرئيسية: نظرة بانورامية سريعة على الأموال والمنتجات المنتهية' },
            { url: 'images2/2.png', caption: 'إدارة المنتجات: لتعريف الأصناف الجديدة وتحديد تكلفتها الأولية' },
            { url: 'images2/3.png', caption: 'المشتريات: لتوثيق فواتير الشراء من الموردين ومتابعة التدفقات الداخلة' },
            { url: 'images2/4.png', caption: 'المبيعات: لتسجيل عمليات البيع اليومية وحساب الأرباح اللحظية لكل فاتورة' },
            { url: 'images2/5.png', caption: 'المخزن: أداة رقابية لمتابعة كميات الجرد الحالية وقيمة البضاعة المتوفرة' },
            { url: 'images2/6.png', caption: 'التقارير: تحليل ذكي يوضح المنتجات الأكثر ربحية ونسبة الهامش الربحي لكل صنف' }
        ],
        tags: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL']
    },
    {
        id: 2,
        title: 'نظام متجري الذكي لإدارة المبيعات',
        shortDesc: 'نظام متكامل لإدارة المبيعات والمخازن مع دعم الإحصائيات والنسخ الاحتياطي.',
        fullDesc: `
            <div class="project-features">
                <div class="feature-item">
                    <h4>1. شاشة تسجيل الدخول</h4>
                    <p>بوابة الدخول للنظام، تتيح للمستخدم إدخال اسم المستخدم وكلمة المرور مع تحديد نوع الحساب (مدير أو موظف).</p>
                </div>
                <div class="feature-item">
                    <h4>2. لوحة التحكم</h4>
                    <p>الشاشة الرئيسية التي تعرض ملخصاً عاماً للأداء (إجمالي المبيعات، الأرباح، المصاريف) مع جداول سريعة لأحدث العمليات وحالة المخزون.</p>
                </div>
                <div class="feature-item">
                    <h4>3. سجل المبيعات</h4>
                    <p>قائمة تفصيلية بجميع عمليات البيع المنفذة، تشمل اسم المنتج، السعر، الكمية، والربح المحقق لكل عملية.</p>
                </div>
                <div class="feature-item">
                    <h4>4. المشتريات</h4>
                    <p>واجهة مخصصة لإضافة فواتير شراء جديدة من الموردين وتسجيلها في النظام لزيادة المخزون.</p>
                </div>
                <div class="feature-item">
                    <h4>5. حالة المخزون</h4>
                    <p>عرض مباشر للكميات المتوفرة من كل منتج، مع تنبيهات لونية توضح المنتجات المتوفرة أو التي أوشكت على النفاذ.</p>
                </div>
                <div class="feature-item">
                    <h4>6. إدارة المنتجات</h4>
                    <p>لوحة للتحكم في بيانات المنتجات (إضافة، تعديل، أو حذف) وتحديد أسعار البيع والشراء لكل صنف.</p>
                </div>
                <div class="feature-item">
                    <h4>7. إدارة المصاريف</h4>
                    <p>سجل لتوثيق كافة التكاليف التشغيلية (مثل الإيجار، الرواتب، والكهرباء) لمتابعة الإنفاق بدقة.</p>
                </div>
                <div class="feature-item">
                    <h4>8. الإحصائيات</h4>
                    <p>رسوم بيانية تحلل أداء المتجر، توضح المبيعات حسب التاريخ، والمنتجات الأكثر مبيعاً، وعدد الزبائن.</p>
                </div>
                <div class="feature-item">
                    <h4>9. إدارة الديون</h4>
                    <p>نظام لمتابعة المبالغ المستحقة على العملاء، يوضح إجمالي الدين، المبالغ المدفوعة، والمتبقية مع بيانات التواصل.</p>
                </div>
                <div class="feature-item">
                    <h4>10. النسخ الاحتياطي</h4>
                    <p>واجهة تقنية لتأمين البيانات، تتيح أخذ نسخ احتياطية يدوية أو جدولتها تلقائياً لضمان عدم ضياع المعلومات.</p>
                </div>
            </div>
        `,
        icon: '💻',
        images: [
            { url: 'images/1.png', caption: 'الصورة 1 (شاشة تسجيل الدخول): بوابة الدخول للنظام' },
            { url: 'images/2.png', caption: 'الصورة 2 (لوحة التحكم): الشاشة الرئيسية وملخص الأداء' },
            { url: 'images/3.png', caption: 'الصورة 3 (سجل المبيعات): قائمة تفصيلية بالعمليات المنفذة' },
            { url: 'images/4.png', caption: 'الصورة 4 (المشتريات): واجهة إضافة فواتير الموردين' },
            { url: 'images/5.png', caption: 'الصورة 5 (حالة المخزون): عرض الكميات وتنبيهات النفاذ' },
            { url: 'images/6.png', caption: 'الصورة 6 (إدارة المنتجات): التحكم في بيانات الأصناف والأسعار' },
            { url: 'images/7.png', caption: 'الصورة 7 (إدارة المصاريف): توثيق التكاليف التشغيلية' },
            { url: 'images/8.png', caption: 'الصورة 8 (الإحصائيات): رسوم بيانية لتحليل الأداء' },
            { url: 'images/9.png', caption: 'الصورة 9 (إدارة الديون): متابعة مستحقات العملاء' },
            { url: 'images/10.png', caption: 'الصورة 10 (النسخ الاحتياطي): تأمين البيانات وحفظها' }
        ],
        tags: ['HTML', 'CSS', 'JS', 'Tailwind CSS', 'Responsive Design', 'UI / UX Principles', 'Performance Optimization']
    }
];

const skills = [
    { name: 'HTML5 / Semantic Web', icon: '🌐' },
    { name: 'CSS3 / Animations', icon: '🎨' },
    { name: 'JavaScript (ES6+)', icon: '📜' },
    { name: 'PHP / Backend', icon: '🐘' },
    { name: 'MySQL / Database', icon: '🗄️' },
    { name: 'Tailwind CSS', icon: '🌊' },
    { name: 'Responsive Design', icon: '📱' },
    { name: 'UI / UX Principles', icon: '✨' },
    { name: 'Performance Optimization', icon: '⚡' }
];

const certifications = [
    { title: 'دورة نظام HR', issuer: 'مركز إبداع سوفت', date: '2024', grade: 'امتياز (94%)' },
    { title: 'ICDL v6', issuer: 'المعهد العام للاتصالات', date: '2021', grade: 'امتياز' },
    { title: 'أساسيات الشبكات', issuer: 'Cisco Networking Academy', date: '2024', grade: '' },
    { title: 'العنف القائم على النوع الاجتماعي', issuer: 'UNHCR & UNICEF', date: '2024', grade: '' }
];

// DOM Elements
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const skillsGrid = document.getElementById('skills-grid');
const certificationsGrid = document.getElementById('certifications-grid');
const portfolioGrid = document.getElementById('portfolio-grid');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');

if (!skillsGrid || !certificationsGrid || !portfolioGrid) {
    console.error('Required grid elements not found');
    return;
}

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.textContent = '☰';
    });
});

// Render Skills
skills.forEach(skill => {
    const card = document.createElement('div');
    card.className = 'skill-card hidden-scroll';
    card.innerHTML = `
        <span>${skill.icon}</span>
        <h3>${skill.name}</h3>
    `;
    skillsGrid.appendChild(card);
});

// Render Certifications
certifications.forEach(cert => {
    const card = document.createElement('div');
    card.className = 'skill-card hidden-scroll';
    card.style.padding = '2rem';
    card.style.textAlign = 'right';
    card.innerHTML = `
        <h3 style="color: var(--primary); margin-bottom: 0.5rem;">${cert.title}</h3>
        <p style="font-size: 0.9rem; font-weight: 600;">${cert.issuer}</p>
        <div style="display: flex; justify-content: space-between; margin-top: 1rem; font-size: 0.85rem; color: var(--text-light);">
            <span>${cert.date}</span>
            ${cert.grade ? `<span style="color: #10B981;">${cert.grade}</span>` : ''}
        </div>
    `;
    certificationsGrid.appendChild(card);
});

// Render Portfolio
projects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card hidden-scroll';
    card.innerHTML = `
        <div class="project-img-preview">
            <img src="${project.images[0].url}" alt="${project.title}" referrerPolicy="no-referrer" onerror="this.src='https://picsum.photos/seed/${project.id}/1000/600'">
        </div>
        <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.shortDesc}</p>
            <button class="btn btn-outline" style="padding: 0.5rem 1.5rem; font-size: 0.9rem;">تفاصيل المشروع</button>
        </div>
    `;
    card.addEventListener('click', () => openProject(project));
    portfolioGrid.appendChild(card);
});

// Modal Logic
function openProject(project) {
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${project.title}</h2>
            <div class="tag-container">
                ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
        <div class="modal-desc">${project.fullDesc}</div>
        <div class="image-gallery">
            ${project.images.map((img, i) => `
        <div class="gallery-item">
            <img src="${img.url}" alt="${project.title} ${i + 1}" referrerPolicy="no-referrer" onerror="this.src='https://picsum.photos/seed/${project.id}-${i}/1000/600'">
            <div style="padding: 1rem; background: #f9fafb; border-top: 1px solid var(--border); font-size: 0.9rem; color: var(--text-light); text-align: center;">
                ${img.caption}
            </div>
        </div>
            `).join('')}
        </div>
    `;
    modalOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeProject() {
    modalOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeProject);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeProject();
});

// Intersection Observer for Animations
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

document.querySelectorAll('.hidden-scroll').forEach(el => observer.observe(el));

// Handle dynamic elements added after initial load
const observerForDynamic = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
            if (node.nodeType === 1) { // Element
                if (node.classList.contains('hidden-scroll')) {
                    observer.observe(node);
                }
                node.querySelectorAll('.hidden-scroll').forEach(el => observer.observe(el));
            }
        });
    });
});

observerForDynamic.observe(document.body, { childList: true, subtree: true });

    // Safety timeout: If after 2 seconds some elements are still hidden, show them
    setTimeout(() => {
        document.querySelectorAll('.hidden-scroll:not(.show)').forEach(el => {
            el.classList.add('show');
        });
    }, 2000);
});
