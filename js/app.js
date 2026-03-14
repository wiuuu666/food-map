// 主应用逻辑

const App = {
    currentFilters: {
        school: 'all',
        category: 'all',
        price: 'all',
        rating: 'all',
        scene: 'all',
        timeSlot: 'all',
        search: '',
        openNow: false,
        favorites: false
    },

    currentRestaurantId: null,

    // 初始化应用
    init() {
        // 初始化地图
        FoodMap.init();

        // 初始化学校选择器
        this.initSchoolSelector();

        // 初始化筛选器
        this.initFilters();

        // 初始化快速筛选
        this.initQuickFilters();

        // 初始化随机推荐
        this.initRandomButton();

        // 初始化摇一摇
        this.initShakeButton();

        // 初始化时段显示
        this.updateTimeSlotHint();

        // 初始化排行榜
        this.initRankings();

        // 渲染餐厅列表
        this.renderRestaurants();

        // 初始化模态框
        this.initModal();
    },

    // 更新时段提示
    updateTimeSlotHint() {
        const timeSlot = foodMapData.getCurrentTimeSlot();
        const timeSlotNames = {
            breakfast: '早餐时间 ☀️',
            lunch: '午餐时间 🍱',
            dinner: '晚餐时间 🍜',
            lateNight: '夜宵时间 🌙'
        };

        const hints = {
            breakfast: '来份热腾腾的早餐开启新的一天！',
            lunch: '中午吃点什么呢？',
            dinner: '晚上想犒劳一下自己？',
            lateNight: '深夜食堂，等你来吃！'
        };

        document.getElementById('time-slot-hint').textContent = hints[timeSlot];
        document.getElementById('current-time').textContent = `现在是 ${timeSlotNames[timeSlot]}`;

        // 每10秒更新一次
        setTimeout(() => this.updateTimeSlotHint(), 10000);
    },

    // 初始化学校选择器
    initSchoolSelector() {
        const selector = document.getElementById('school-selector');
        foodMapData.schools.forEach(school => {
            const option = document.createElement('option');
            option.value = school.id;
            option.textContent = school.name;
            selector.appendChild(option);
        });

        selector.addEventListener('change', (e) => {
            this.currentFilters.school = e.target.value;
            FoodMap.filterBySchool(e.target.value);
            this.renderRestaurants();
            this.initRankings();
        });
    },

    // 初始化筛选器
    initFilters() {
        // 场景筛选
        document.getElementById('scene-filter').addEventListener('change', (e) => {
            this.currentFilters.scene = e.target.value;
            this.applyFilters();
        });

        // 分类筛选
        document.getElementById('category-filter').addEventListener('change', (e) => {
            this.currentFilters.category = e.target.value;
            this.applyFilters();
        });

        // 价格筛选
        document.getElementById('price-filter').addEventListener('change', (e) => {
            this.currentFilters.price = e.target.value;
            this.applyFilters();
        });

        // 评分筛选
        document.getElementById('rating-filter').addEventListener('change', (e) => {
            this.currentFilters.rating = e.target.value;
            this.applyFilters();
        });

        // 营业中筛选
        document.getElementById('open-now-filter').addEventListener('change', (e) => {
            this.currentFilters.openNow = e.target.checked;
            this.applyFilters();
        });

        // 搜索
        const searchInput = document.getElementById('search-input');
        let debounceTimer;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                this.currentFilters.search = e.target.value;
                this.applyFilters();
            }, 300);
        });
    },

    // 初始化快速筛选
    initQuickFilters() {
        const quickFilters = document.querySelectorAll('.quick-filter');
        quickFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                // 更新激活状态
                quickFilters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.dataset.filter;

                // 重置所有快速筛选
                this.currentFilters.openNow = false;
                this.currentFilters.favorites = false;
                this.currentFilters.scene = 'all';

                if (filter === 'all') {
                    // 显示全部
                } else if (filter === 'openNow') {
                    this.currentFilters.openNow = true;
                } else if (filter === 'favorites') {
                    this.currentFilters.favorites = true;
                } else if (filter.startsWith('scene-')) {
                    this.currentFilters.scene = filter.replace('scene-', '');
                }

                this.applyFilters();
            });
        });
    },

    // 清除筛选条件
    clearFilters() {
        this.currentFilters = {
            school: 'all',
            category: 'all',
            price: 'all',
            rating: 'all',
            scene: 'all',
            timeSlot: 'all',
            search: '',
            openNow: false,
            favorites: false
        };

        // 重置表单
        document.getElementById('scene-filter').value = 'all';
        document.getElementById('category-filter').value = 'all';
        document.getElementById('price-filter').value = 'all';
        document.getElementById('rating-filter').value = 'all';
        document.getElementById('open-now-filter').checked = false;
        document.getElementById('search-input').value = '';

        // 重置快速筛选
        document.querySelectorAll('.quick-filter').forEach(b => b.classList.remove('active'));
        document.querySelector('.quick-filter[data-filter="all"]').classList.add('active');

        this.applyFilters();
    },

    // 应用筛选
    applyFilters() {
        const restaurants = foodMapData.filterRestaurants(this.currentFilters);
        this.renderRestaurants(restaurants);
        FoodMap.addRestaurantMarkers(this.currentFilters);
    },

    // 渲染餐厅列表
    renderRestaurants(restaurantList = null) {
        const grid = document.getElementById('restaurant-grid');
        const noResults = document.getElementById('no-results');
        const restaurants = restaurantList || foodMapData.filterRestaurants(this.currentFilters);

        if (restaurants.length === 0) {
            grid.innerHTML = '';
            noResults.classList.remove('hidden');
            return;
        }

        noResults.classList.add('hidden');
        grid.innerHTML = restaurants.map(r => this.createRestaurantCard(r)).join('');

        // 添加卡片点击事件
        grid.querySelectorAll('.restaurant-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.favorite-btn')) {
                    const id = parseInt(card.dataset.id);
                    this.showDetail(id);
                }
            });
        });

        // 添加收藏按钮事件
        grid.querySelectorAll('.favorite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                this.toggleFavorite(id);
                btn.textContent = this.isFavorite(id) ? '❤️' : '🤍';
            });
        });
    },

    // 创建餐厅卡片
    createRestaurantCard(restaurant) {
        const stars = this.getStars(restaurant.rating);
        const schoolName = foodMapData.getSchoolName(restaurant.school);
        const categoryName = foodMapData.getCategoryName(restaurant.category);
        const emoji = this.getCategoryEmoji(restaurant.category);
        const isOpen = foodMapData.isRestaurantOpen(restaurant.hours);
        const isFav = this.isFavorite(restaurant.id);

        // 计算步行时间
        const school = foodMapData.schools.find(s => s.id === restaurant.school);
        const walkTime = school ? foodMapData.calculateWalkTime(school.lat, school.lng, restaurant.lat, restaurant.lng) : 5;

        // 打烊时添加灰度样式
        const closedClass = !isOpen ? 'opacity-60' : '';

        return `
            <div class="restaurant-card bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer relative ${closedClass}" data-id="${restaurant.id}">
                <!-- 营业状态标签 -->
                <div class="absolute top-2 left-2 z-10">
                    <span class="px-2 py-1 rounded-full text-xs font-medium ${isOpen ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}">
                        ${isOpen ? '🟢 营业中' : '⚫ 已打烊'}
                    </span>
                </div>
                <!-- 收藏按钮 -->
                <button class="favorite-btn absolute top-2 right-2 z-10 bg-white/80 rounded-full w-8 h-8 flex items-center justify-center hover:bg-white transition" data-id="${restaurant.id}">
                    ${isFav ? '❤️' : '🤍'}
                </button>
                <div class="h-40 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-6xl">
                    ${emoji}
                </div>
                <div class="p-4">
                    <div class="flex items-start justify-between mb-2">
                        <h3 class="font-bold text-gray-800 text-lg truncate flex-1">${restaurant.name}</h3>
                        <span class="text-yellow-500 text-sm ml-2">${stars}</span>
                    </div>
                    <div class="flex items-center text-sm text-gray-500 mb-2">
                        <span class="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs mr-2">${categoryName}</span>
                        <span>${schoolName}</span>
                    </div>
                    <div class="flex items-center justify-between text-sm mb-2">
                        <span class="text-primary font-bold">¥${restaurant.price}/人</span>
                        <span class="text-gray-400 flex items-center">
                            🚶 ${walkTime}分钟
                        </span>
                    </div>
                    <div class="flex items-center justify-between text-xs text-gray-400">
                        <span>吃饱最低 ¥${restaurant.minSpend}</span>
                        <span>${restaurant.reviews}条评价</span>
                    </div>
                    <div class="mt-2 flex flex-wrap gap-1">
                        ${restaurant.dishes.slice(0, 2).map(d => `<span class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">${d}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    // 初始化随机推荐
    initRandomButton() {
        const btn = document.getElementById('random-btn');
        const result = document.getElementById('random-result');
        const nameEl = document.getElementById('random-name');
        const infoEl = document.getElementById('random-info');
        const walkEl = document.getElementById('random-walk');
        const statusEl = document.getElementById('random-status');

        btn.addEventListener('click', () => {
            const timeSlot = foodMapData.getCurrentTimeSlot();
            const restaurant = foodMapData.getRandomRestaurant({
                school: this.currentFilters.school,
                preferTimeSlot: timeSlot
            });

            if (restaurant) {
                const isOpen = foodMapData.isRestaurantOpen(restaurant.hours);
                const school = foodMapData.schools.find(s => s.id === restaurant.school);
                const walkTime = school ? foodMapData.calculateWalkTime(school.lat, school.lng, restaurant.lat, restaurant.lng) : 5;

                nameEl.textContent = `🎉 ${restaurant.name}`;
                infoEl.textContent = `${foodMapData.getCategoryName(restaurant.category)} · 人均¥${restaurant.price} · ⭐${restaurant.rating}分`;
                walkEl.textContent = `🚶 步行${walkTime}分钟`;
                statusEl.textContent = isOpen ? '🟢 营业中' : '⚫ 已打烊';
                result.classList.remove('hidden');

                // 添加动画效果
                result.querySelector('div').classList.add('animate-pulse-once');

                // 1秒后定位到地图
                setTimeout(() => {
                    FoodMap.focusRestaurant(restaurant.id);
                }, 500);
            }
        });
    },

    // 初始化摇一摇
    initShakeButton() {
        const btn = document.getElementById('shake-btn');

        btn.addEventListener('click', () => {
            // 添加摇晃动画
            btn.classList.add('animate-shake');

            // 播放随机推荐
            document.getElementById('random-btn').click();

            setTimeout(() => {
                btn.classList.remove('animate-shake');
            }, 500);
        });
    },

    // 初始化排行榜
    initRankings() {
        const rankings = foodMapData.getRankings();

        // 评分排行
        this.renderRankingList('rating-ranking', rankings.rating, 'rating');

        // 人气排行
        this.renderRankingList('popularity-ranking', rankings.popularity, 'reviews');

        // 性价比排行
        this.renderRankingList('budget-ranking', rankings.budget, 'value');
    },

    // 渲染排行榜列表
    renderRankingList(containerId, restaurants, type) {
        const container = document.getElementById(containerId);

        container.innerHTML = restaurants.map((r, index) => {
            const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
            const isOpen = foodMapData.isRestaurantOpen(r.hours);
            let subInfo = '';

            if (type === 'rating') {
                subInfo = `⭐ ${r.rating}分`;
            } else if (type === 'reviews') {
                subInfo = `🔥 ${r.reviews}条评价`;
            } else {
                subInfo = `💰 ¥${r.price} · 最低¥${r.minSpend}`;
            }

            return `
                <div class="flex items-center justify-between py-2 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 rounded px-1 transition" onclick="App.showDetail(${r.id})">
                    <div class="flex items-center space-x-2">
                        <span class="w-6 text-center">${medal}</span>
                        <div>
                            <span class="font-medium text-gray-700">${r.name}</span>
                            <span class="ml-2 text-xs ${isOpen ? 'text-green-500' : 'text-gray-400'}">${isOpen ? '●' : '○'}</span>
                        </div>
                    </div>
                    <span class="text-sm text-gray-500">${subInfo}</span>
                </div>
            `;
        }).join('');
    },

    // 显示餐厅详情
    showDetail(restaurantId) {
        const restaurant = foodMapData.restaurants.find(r => r.id === restaurantId);
        if (!restaurant) return;

        this.currentRestaurantId = restaurantId;
        const modal = document.getElementById('detail-modal');
        const isOpen = foodMapData.isRestaurantOpen(restaurant.hours);

        // 填充详情
        document.getElementById('modal-name').textContent = restaurant.name;

        // 营业状态
        const statusEl = document.getElementById('modal-status');
        statusEl.textContent = isOpen ? '🟢 营业中' : '⚫ 已打烊';
        statusEl.className = `px-3 py-1 rounded-full text-sm font-medium ${isOpen ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`;

        document.getElementById('modal-rating').innerHTML = `⭐ ${restaurant.rating}分`;
        document.getElementById('modal-price').textContent = `人均 ¥${restaurant.price}`;
        document.getElementById('modal-category').textContent = foodMapData.getCategoryName(restaurant.category);
        document.getElementById('modal-address').textContent = restaurant.address;
        document.getElementById('modal-hours').textContent = restaurant.hours;
        document.getElementById('modal-phone').textContent = restaurant.phone;

        // 价格信息
        document.getElementById('modal-avg-price').textContent = `¥${restaurant.price}`;
        document.getElementById('modal-min-spend').textContent = `¥${restaurant.minSpend}`;

        // 步行时间
        const walkTimesContainer = document.getElementById('modal-walk-times');
        const walkTimes = foodMapData.getWalkTimes(restaurant.lat, restaurant.lng);
        walkTimesContainer.innerHTML = foodMapData.schools.map(school => `
            <span class="text-xs bg-gray-100 px-2 py-1 rounded-full">
                <span style="color: ${school.color}">${school.name}</span>
                <span class="text-gray-600 ml-1">🚶 ${walkTimes[school.id]}分钟</span>
            </span>
        `).join('');

        // 踩雷预警
        const warningEl = document.getElementById('modal-warning');
        const badReviews = foodMapData.getBadReviews(restaurant);
        if (badReviews.length > 0) {
            warningEl.classList.remove('hidden');
            document.getElementById('modal-warning-text').textContent = `有${badReviews.length}条差评: "${badReviews[0].content}"`;
        } else {
            warningEl.classList.add('hidden');
        }

        // 推荐菜品
        const dishesContainer = document.getElementById('modal-dishes');
        dishesContainer.innerHTML = restaurant.dishes.map(d =>
            `<span class="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm">${d}</span>`
        ).join('');

        // 场景标签
        const scenesContainer = document.getElementById('modal-scenes');
        scenesContainer.innerHTML = restaurant.scenes.map(s =>
            `<span class="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">${foodMapData.getSceneName(s)}</span>`
        ).join('');

        // 用户评价
        const reviewsContainer = document.getElementById('modal-reviews');
        reviewsContainer.innerHTML = restaurant.userReviews.map(review => {
            const isBad = review.rating <= 2;
            return `
                <div class="rounded-lg p-3 ${isBad ? 'bg-red-50 border border-red-100' : 'bg-gray-50'}">
                    <div class="flex items-center justify-between mb-2">
                        <span class="font-medium text-gray-700">${review.user}</span>
                        <span class="${isBad ? 'text-red-500' : 'text-yellow-500'} text-sm">
                            ${isBad ? '⚠️ ' : ''}${'⭐'.repeat(review.rating)}
                        </span>
                    </div>
                    <p class="text-gray-600 text-sm">${review.content}</p>
                    <span class="text-gray-400 text-xs">${review.date}</span>
                </div>
            `;
        }).join('');

        // 收藏状态
        const favBtn = document.getElementById('favorite-btn');
        favBtn.textContent = this.isFavorite(restaurantId) ? '❤️' : '🤍';

        // 显示模态框
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    },

    // 初始化模态框
    initModal() {
        const modal = document.getElementById('detail-modal');
        const closeBtn = document.getElementById('close-modal');
        const favBtn = document.getElementById('favorite-btn');
        const navBtn = document.getElementById('navigate-btn');
        const shareBtn = document.getElementById('share-btn');

        // 点击关闭按钮
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        });

        // 点击背景关闭
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        });

        // ESC键关闭
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        });

        // 收藏按钮
        favBtn.addEventListener('click', () => {
            if (this.currentRestaurantId) {
                this.toggleFavorite(this.currentRestaurantId);
                favBtn.textContent = this.isFavorite(this.currentRestaurantId) ? '❤️' : '🤍';
                // 更新列表中的收藏状态
                this.renderRestaurants();
            }
        });

        // 导航按钮
        navBtn.addEventListener('click', () => {
            const restaurant = foodMapData.restaurants.find(r => r.id === this.currentRestaurantId);
            if (restaurant) {
                // 打开地图导航
                const url = `https://uri.amap.com/marker?position=${restaurant.lng},${restaurant.lat}&name=${encodeURIComponent(restaurant.name)}`;
                window.open(url, '_blank');
            }
        });

        // 分享按钮
        shareBtn.addEventListener('click', () => {
            const restaurant = foodMapData.restaurants.find(r => r.id === this.currentRestaurantId);
            if (restaurant) {
                const text = `📍${restaurant.name}\n💰人均¥${restaurant.price}\n⭐${restaurant.rating}分\n📍${restaurant.address}\n\n来自【大学城美食地图】`;
                if (navigator.share) {
                    navigator.share({
                        title: restaurant.name,
                        text: text
                    });
                } else {
                    navigator.clipboard.writeText(text).then(() => {
                        this.showToast('已复制到剪贴板');
                    });
                }
            }
        });
    },

    // 收藏相关方法
    isFavorite(id) {
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        return favorites.includes(id);
    },

    toggleFavorite(id) {
        let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        if (favorites.includes(id)) {
            favorites = favorites.filter(f => f !== id);
            this.showToast('已取消收藏');
        } else {
            favorites.push(id);
            this.showToast('已添加收藏 ❤️');
        }
        localStorage.setItem('favorites', JSON.stringify(favorites));
    },

    // 显示Toast提示
    showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        toastMessage.textContent = message;
        toast.classList.remove('hidden');

        setTimeout(() => {
            toast.classList.add('hidden');
        }, 2000);
    },

    // 获取星级显示
    getStars(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        let stars = '★'.repeat(fullStars);
        if (halfStar) stars += '★';
        return stars.padEnd(5, '☆').slice(0, 5);
    },

    // 获取分类对应的emoji
    getCategoryEmoji(category) {
        const emojiMap = {
            chinese: '🥢',
            western: '🍔',
            japanese: '🍜',
            korean: '🍗',
            snack: '🍢',
            drink: '🧋',
            dessert: '🍰'
        };
        return emojiMap[category] || '🍽️';
    }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// 导出
window.App = App;