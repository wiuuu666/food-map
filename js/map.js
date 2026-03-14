// 地图功能模块

const FoodMap = {
    map: null,
    markers: [],
    schoolMarkers: [],

    // 初始化地图
    init() {
        // 创建地图实例，中心点设在大学城
        this.map = L.map('map', {
            center: [23.0560, 113.4180],
            zoom: 15,
            zoomControl: true
        });

        // 添加地图图层 (使用OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(this.map);

        // 添加学校标记
        this.addSchoolMarkers();

        // 添加餐厅标记
        this.addRestaurantMarkers();

        // 地图加载完成后的回调
        this.map.on('load', () => {
            console.log('地图加载完成');
        });
    },

    // 添加学校标记
    addSchoolMarkers() {
        foodMapData.schools.forEach(school => {
            // 创建自定义图标
            const schoolIcon = L.divIcon({
                className: 'school-marker',
                html: `
                    <div style="
                        background-color: ${school.color};
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: white;
                        font-weight: bold;
                        font-size: 12px;
                        border: 3px solid white;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                    ">
                        🏫
                    </div>
                `,
                iconSize: [40, 40],
                iconAnchor: [20, 20]
            });

            const marker = L.marker([school.lat, school.lng], { icon: schoolIcon })
                .addTo(this.map)
                .bindPopup(`
                    <div style="min-width: 150px;">
                        <h3 style="margin: 0 0 5px; font-weight: bold;">${school.name}</h3>
                        <p style="margin: 0; color: #666; font-size: 12px;">${school.description}</p>
                    </div>
                `);

            this.schoolMarkers.push(marker);
        });
    },

    // 添加餐厅标记
    addRestaurantMarkers(filters = {}) {
        // 清除现有标记
        this.clearMarkers();

        // 获取筛选后的餐厅
        const restaurants = foodMapData.filterRestaurants(filters);

        restaurants.forEach(restaurant => {
            // 获取学校信息
            const school = foodMapData.schools.find(s => s.id === restaurant.school);
            const schoolColor = school ? school.color : '#FF6B35';
            const isOpen = foodMapData.isRestaurantOpen(restaurant.hours);

            // 创建自定义图标
            const restaurantIcon = L.divIcon({
                className: 'restaurant-marker',
                html: `
                    <div style="
                        background-color: ${isOpen ? schoolColor : '#9ca3af'};
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 16px;
                        border: 2px solid white;
                        box-shadow: 0 2px 6px rgba(0,0,0,0.2);
                        cursor: pointer;
                        ${!isOpen ? 'opacity: 0.6;' : ''}
                    ">
                        ${this.getCategoryEmoji(restaurant.category)}
                    </div>
                `,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });

            const marker = L.marker([restaurant.lat, restaurant.lng], { icon: restaurantIcon })
                .addTo(this.map)
                .bindPopup(this.createPopupContent(restaurant), {
                    maxWidth: 280
                });

            // 点击时显示详情
            marker.on('click', () => {
                // 可以在这里添加更多交互
            });

            this.markers.push(marker);
        });
    },

    // 清除餐厅标记
    clearMarkers() {
        this.markers.forEach(marker => {
            this.map.removeLayer(marker);
        });
        this.markers = [];
    },

    // 创建弹窗内容
    createPopupContent(restaurant) {
        const stars = this.getStars(restaurant.rating);
        const isOpen = foodMapData.isRestaurantOpen(restaurant.hours);
        const school = foodMapData.schools.find(s => s.id === restaurant.school);
        const walkTime = school ? foodMapData.calculateWalkTime(school.lat, school.lng, restaurant.lat, restaurant.lng) : 5;

        return `
            <div style="min-width: 220px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                    <h3 style="margin: 0; font-weight: bold; font-size: 16px;">${restaurant.name}</h3>
                    <span style="padding: 2px 8px; border-radius: 12px; font-size: 11px; ${isOpen ? 'background: #dcfce7; color: #166534;' : 'background: #f3f4f6; color: #6b7280;'}">
                        ${isOpen ? '🟢 营业中' : '⚫ 已打烊'}
                    </span>
                </div>
                <div style="margin-bottom: 8px;">
                    <span style="color: #FFB800;">${stars}</span>
                    <span style="color: #666; font-size: 12px;">${restaurant.rating}分</span>
                    <span style="color: #999; font-size: 12px; margin-left: 8px;">${restaurant.reviews}条评价</span>
                </div>
                <div style="margin-bottom: 4px; font-size: 13px; display: flex; gap: 12px;">
                    <span><span style="color: #666;">💰 人均:</span> <span style="color: #FF6B35; font-weight: bold;">¥${restaurant.price}</span></span>
                    <span><span style="color: #666;">🚶</span> ${walkTime}分钟</span>
                </div>
                <div style="margin-bottom: 8px; font-size: 13px;">
                    <span style="color: #666;">📍</span>
                    <span style="color: #333;">${restaurant.address}</span>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 8px;">
                    ${restaurant.dishes.slice(0, 3).map(d => `<span style="background: #f0f0f0; padding: 2px 8px; border-radius: 12px; font-size: 11px;">${d}</span>`).join('')}
                </div>
                <div style="display: flex; gap: 8px;">
                    <button onclick="App.showDetail(${restaurant.id})" style="
                        flex: 1;
                        background: linear-gradient(135deg, #FF6B35, #FF8C42);
                        color: white;
                        border: none;
                        padding: 8px 12px;
                        border-radius: 8px;
                        cursor: pointer;
                        font-size: 12px;
                    ">
                        查看详情
                    </button>
                    <button onclick="FoodMap.navigate(${restaurant.lat}, ${restaurant.lng}, '${restaurant.name}')" style="
                        background: #f3f4f6;
                        color: #374151;
                        border: none;
                        padding: 8px 12px;
                        border-radius: 8px;
                        cursor: pointer;
                        font-size: 12px;
                    ">
                        🗺️ 导航
                    </button>
                </div>
            </div>
        `;
    },

    // 导航功能
    navigate(lat, lng, name) {
        const url = `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(name)}`;
        window.open(url, '_blank');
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
    },

    // 获取星级显示
    getStars(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        let stars = '★'.repeat(fullStars);
        if (halfStar) stars += '☆';
        return stars;
    },

    // 定位到指定餐厅
    focusRestaurant(restaurantId) {
        const restaurant = foodMapData.restaurants.find(r => r.id === restaurantId);
        if (restaurant) {
            this.map.setView([restaurant.lat, restaurant.lng], 17, {
                animate: true,
                duration: 0.5
            });
            // 打开对应的弹窗
            const marker = this.markers.find(m => {
                const pos = m.getLatLng();
                return Math.abs(pos.lat - restaurant.lat) < 0.0001 && Math.abs(pos.lng - restaurant.lng) < 0.0001;
            });
            if (marker) {
                setTimeout(() => marker.openPopup(), 300);
            }
        }
    },

    // 根据学校筛选
    filterBySchool(schoolId) {
        if (schoolId === 'all') {
            this.map.setView([23.0560, 113.4180], 15);
            this.addRestaurantMarkers({});
        } else {
            const school = foodMapData.schools.find(s => s.id === schoolId);
            if (school) {
                this.map.setView([school.lat, school.lng], 16, {
                    animate: true,
                    duration: 0.5
                });
                this.addRestaurantMarkers({ school: schoolId });
            }
        }
    }
};

// 导出
window.FoodMap = FoodMap;