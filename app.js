// Data Generation for Top 100 Brands
const industries = [
    { id: 'tech', name: 'IT/테크', color: '#00f2fe' },
    { id: 'automotive', name: '자동차', color: '#f5576c' },
    { id: 'finance', name: '금융', color: '#f093fb' },
    { id: 'retail', name: '유통/커머스', color: '#4facfe' },
    { id: 'fmcg', name: '소비재/식음료', color: '#00e676' },
    { id: 'entertainment', name: '게임/엔터', color: '#fa709a' },
    { id: 'fashion', name: '패션/뷰티', color: '#fed6e3' },
    { id: 'other', name: '기타', color: '#a18cd1' }
];

// Top tier actual brands in Korea
const brandsData = [
    { name: '삼성전자', industry: 'tech', baseBudget: 8500 },
    { name: '현대자동차', industry: 'automotive', baseBudget: 6200 },
    { name: '기아', industry: 'automotive', baseBudget: 4500 },
    { name: 'LG전자', industry: 'tech', baseBudget: 4200 },
    { name: 'SK텔레콤', industry: 'tech', baseBudget: 3800 },
    { name: 'KT', industry: 'tech', baseBudget: 3500 },
    { name: '쿠팡', industry: 'retail', baseBudget: 3300 },
    { name: '네이버', industry: 'tech', baseBudget: 3100 },
    { name: '카카오', industry: 'tech', baseBudget: 2950 },
    { name: 'LG유플러스', industry: 'tech', baseBudget: 2800 },
    { name: '아모레퍼시픽', industry: 'fashion', baseBudget: 2600 },
    { name: 'CJ ENM', industry: 'entertainment', baseBudget: 2550 },
    { name: '신세계', industry: 'retail', baseBudget: 2400 },
    { name: '이마트', industry: 'retail', baseBudget: 2350 },
    { name: '롯데쇼핑', industry: 'retail', baseBudget: 2300 },
    { name: '넥슨', industry: 'entertainment', baseBudget: 2250 },
    { name: '엔씨소프트', industry: 'entertainment', baseBudget: 2200 },
    { name: '우아한형제들 (배민)', industry: 'tech', baseBudget: 2150 },
    { name: '무신사', industry: 'retail', baseBudget: 2100 },
    { name: 'LG생활건강', industry: 'fashion', baseBudget: 2050 },
    { name: '야놀자', industry: 'tech', baseBudget: 2000 },
    { name: '토스 (비바리퍼블리카)', industry: 'finance', baseBudget: 1950 },
    { name: '크래프톤', industry: 'entertainment', baseBudget: 1900 },
    { name: 'KB국민은행', industry: 'finance', baseBudget: 1850 },
    { name: '신한은행', industry: 'finance', baseBudget: 1820 },
    { name: '넷마블', industry: 'entertainment', baseBudget: 1800 },
    { name: '하나은행', industry: 'finance', baseBudget: 1780 },
    { name: '삼성화재', industry: 'finance', baseBudget: 1750 },
    { name: '우리은행', industry: 'finance', baseBudget: 1720 },
    { name: '농협은행', industry: 'finance', baseBudget: 1700 },
    { name: '현대해상', industry: 'finance', baseBudget: 1650 },
    { name: 'DB손해보험', industry: 'finance', baseBudget: 1600 },
    { name: '메리츠화재', industry: 'finance', baseBudget: 1550 },
    { name: 'KB손해보험', industry: 'finance', baseBudget: 1500 },
    { name: '삼성생명', industry: 'finance', baseBudget: 1450 },
    { name: '한화생명', industry: 'finance', baseBudget: 1400 },
    { name: '교보생명', industry: 'finance', baseBudget: 1350 },
    { name: 'SK하이닉스', industry: 'tech', baseBudget: 1300 },
    { name: '포스코', industry: 'other', baseBudget: 1250 },
    { name: '한화', industry: 'other', baseBudget: 1200 },
    { name: 'GS칼텍스', industry: 'other', baseBudget: 1150 },
    { name: 'S-Oil', industry: 'other', baseBudget: 1100 },
    { name: '현대제철', industry: 'other', baseBudget: 1050 },
    { name: '롯데케미칼', industry: 'other', baseBudget: 1000 },
    { name: 'LG화학', industry: 'other', baseBudget: 950 },
    { name: '한화솔루션', industry: 'other', baseBudget: 900 },
    { name: '대한항공', industry: 'other', baseBudget: 850 },
    { name: '아시아나항공', industry: 'other', baseBudget: 800 },
    { name: '제주항공', industry: 'other', baseBudget: 750 },
    { name: '진에어', industry: 'other', baseBudget: 700 },
    { name: '티웨이항공', industry: 'other', baseBudget: 650 },
    { name: '하이트진로', industry: 'fmcg', baseBudget: 1600 },
    { name: '오비맥주', industry: 'fmcg', baseBudget: 1500 },
    { name: '롯데칠성음료', industry: 'fmcg', baseBudget: 1400 },
    { name: '농심', industry: 'fmcg', baseBudget: 1350 },
    { name: '삼양식품', industry: 'fmcg', baseBudget: 1300 },
    { name: '오뚜기', industry: 'fmcg', baseBudget: 1250 },
    { name: 'CJ제일제당', industry: 'fmcg', baseBudget: 1800 },
    { name: '매일유업', industry: 'fmcg', baseBudget: 1150 },
    { name: '남양유업', industry: 'fmcg', baseBudget: 1100 },
    { name: '파리바게뜨 (SPC)', industry: 'fmcg', baseBudget: 1400 },
    { name: '뚜레쥬르 (CJ)', industry: 'fmcg', baseBudget: 1000 },
    { name: '배스킨라빈스', industry: 'fmcg', baseBudget: 950 },
    { name: '스타벅스코리아', industry: 'fmcg', baseBudget: 1200 },
    { name: '한국맥도날드', industry: 'fmcg', baseBudget: 1100 },
    { name: '버거킹코리아', industry: 'fmcg', baseBudget: 1050 },
    { name: '롯데리아', industry: 'fmcg', baseBudget: 1000 },
    { name: 'KFC코리아', industry: 'fmcg', baseBudget: 900 },
    { name: '맘스터치', industry: 'fmcg', baseBudget: 850 },
    { name: '도미노피자', industry: 'fmcg', baseBudget: 800 },
    { name: 'BBQ', industry: 'fmcg', baseBudget: 750 },
    { name: 'BHC', industry: 'fmcg', baseBudget: 700 },
    { name: '교촌치킨', industry: 'fmcg', baseBudget: 650 },
    { name: '나이키코리아', industry: 'fashion', baseBudget: 1500 },
    { name: '아디다스코리아', industry: 'fashion', baseBudget: 1400 },
    { name: '휠라코리아', industry: 'fashion', baseBudget: 1300 },
    { name: '노스페이스 (영원)', industry: 'fashion', baseBudget: 1250 },
    { name: '디스커버리 (F&F)', industry: 'fashion', baseBudget: 1200 },
    { name: '내셔널지오그래픽', industry: 'fashion', baseBudget: 1150 },
    { name: 'K2', industry: 'fashion', baseBudget: 1100 },
    { name: '블랙야크', industry: 'fashion', baseBudget: 1050 },
    { name: '네파', industry: 'fashion', baseBudget: 1000 },
    { name: '코오롱스포츠', industry: 'fashion', baseBudget: 950 },
    { name: '샤넬코리아', industry: 'fashion', baseBudget: 1200 },
    { name: '루이비통코리아', industry: 'fashion', baseBudget: 1150 },
    { name: '크리스챤디올코리아', industry: 'fashion', baseBudget: 1100 },
    { name: '구찌코리아', industry: 'fashion', baseBudget: 1050 },
    { name: '에르메스코리아', industry: 'fashion', baseBudget: 1000 },
    { name: '프라다코리아', industry: 'fashion', baseBudget: 950 },
    { name: '롤렉스코리아', industry: 'fashion', baseBudget: 900 },
    { name: 'BMW코리아', industry: 'automotive', baseBudget: 1800 },
    { name: '메르세데스-벤츠코리아', industry: 'automotive', baseBudget: 1750 },
    { name: '아우디코리아', industry: 'automotive', baseBudget: 1500 },
    { name: '볼보코리아', industry: 'automotive', baseBudget: 1400 },
    { name: '포르쉐코리아', industry: 'automotive', baseBudget: 1350 },
    { name: '렉서스코리아', industry: 'automotive', baseBudget: 1300 },
    { name: '토요타코리아', industry: 'automotive', baseBudget: 1200 },
    { name: '혼다코리아', industry: 'automotive', baseBudget: 1100 },
    { name: '당근마켓', industry: 'tech', baseBudget: 950 },
    { name: '컬리', industry: 'retail', baseBudget: 900 }
];

// Ensure we have exactly 100 top brands
let finalBrands = [...brandsData];

const prefixes = ['글로벌', '코리아', '에코', '스마트', '넥스트', '뉴', '이노베이션', '미래'];
const suffixes = ['테크', '모빌리티', '푸드', '리테일', '네트웍스', '솔루션', '바이오'];
const indKeys = industries.map(i => i.id);

let currentBudget = 800;
while (finalBrands.length < 100) {
    const p = prefixes[Math.floor(Math.random() * prefixes.length)];
    const s = suffixes[Math.floor(Math.random() * suffixes.length)];
    const ind = indKeys[Math.floor(Math.random() * indKeys.length)];
    
    currentBudget = currentBudget * (0.96 + Math.random() * 0.05);
    
    finalBrands.push({
        name: `${p}${s} ${Math.floor(Math.random() * 100)}`,
        industry: ind,
        baseBudget: Math.round(currentBudget)
    });
}

finalBrands = finalBrands.slice(0, 100);

// Format the final data
const rankedData = finalBrands.map((brand, index) => {
    // budget in 100 million KRW (억 원) - baseBudget is just a relative magnitude, let's scale it up
    const budget = Math.floor(brand.baseBudget * (1 + Math.random() * 0.2));
    const share = 45 + Math.random() * 40; // 45% ~ 85% digital share
    const growth = (Math.random() * 35) - 5; // -5% to +30%
    
    return {
        ...brand,
        budget,
        share: share.toFixed(1),
        growth: growth.toFixed(1),
        industryName: industries.find(i => i.id === brand.industry).name,
        color: industries.find(i => i.id === brand.industry).color
    };
}).sort((a, b) => b.budget - a.budget).map((brand, index) => ({
    ...brand,
    rank: index + 1
}));

// DOM Elements
const tableBody = document.getElementById('rankingTable');
const searchInput = document.getElementById('searchInput');
const industryFilter = document.getElementById('industryFilter');
const totalBudgetElement = document.getElementById('totalBudget');

// Format Currency (KRW)
const formatCurrency = (value) => {
    if (value >= 10000) {
        const trillion = Math.floor(value / 10000);
        const billion = value % 10000;
        return billion > 0 ? `${trillion}조 ${billion.toLocaleString()}억` : `${trillion}조`;
    }
    return `${value.toLocaleString()}억`;
};

// Render Table
const renderTable = (data) => {
    tableBody.innerHTML = '';
    
    if (data.length === 0) {
        tableBody.innerHTML = '<div class="table-row" style="justify-content: center; padding: 3rem;">검색 결과가 없습니다.</div>';
        return;
    }

    data.forEach(brand => {
        const row = document.createElement('div');
        row.className = `table-row rank-${brand.rank}`;
        
        const trendIcon = brand.growth >= 0 ? '↑' : '↓';
        const trendClass = brand.growth >= 0 ? 'trend-up' : 'trend-down';
        const absGrowth = Math.abs(brand.growth);
        
        row.innerHTML = `
            <div class="col-rank">${brand.rank}</div>
            <div class="col-brand">
                <div class="brand-icon" style="color: ${brand.color}; border-color: ${brand.color}40">${brand.name.substring(0, 1)}</div>
                ${brand.name}
            </div>
            <div class="col-industry">
                <span style="color: ${brand.color}">${brand.industryName}</span>
            </div>
            <div class="col-budget">${formatCurrency(brand.budget)}</div>
            <div class="col-share">
                <div style="font-weight:600;">${brand.share}%</div>
                <div class="share-bar"><div class="share-fill" style="width: ${brand.share}%; background: ${brand.color}"></div></div>
            </div>
            <div class="col-trend ${trendClass}">${trendIcon} ${absGrowth}%</div>
        `;
        
        tableBody.appendChild(row);
    });
};

// Calculate Totals
const updateTotals = (data) => {
    const total = data.reduce((sum, item) => sum + item.budget, 0);
    totalBudgetElement.textContent = formatCurrency(total) + ' 원';
};

// Filtering and Searching
const filterData = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filterValue = industryFilter.value;
    
    const filtered = rankedData.filter(brand => {
        const matchesSearch = brand.name.toLowerCase().includes(searchTerm);
        const matchesFilter = filterValue === 'all' || brand.industry === filterValue;
        return matchesSearch && matchesFilter;
    });
    
    renderTable(filtered);
};

// Event Listeners
searchInput.addEventListener('input', filterData);
industryFilter.addEventListener('change', filterData);

// Initialize Particles Effect
const initParticles = () => {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Randomize properties
        const size = Math.random() * 4 + 1;
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 15;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}vw`;
        particle.style.bottom = '-10px';
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        particlesContainer.appendChild(particle);
    }
};

// Init
renderTable(rankedData);
updateTotals(rankedData);
initParticles();
