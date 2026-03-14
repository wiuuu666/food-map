// 模拟数据

// 场景映射
const sceneMap = {
    solo: '一人食',
    group: '聚餐',
    date: '约会',
    late: '夜宵',
    study: '学习工作'
};

// 时段映射
const timeSlotMap = {
    breakfast: '早餐',
    lunch: '午餐',
    dinner: '晚餐',
    lateNight: '夜宵'
};

// 学校数据
const schools = [
    {
        id: 'university-city',
        name: '大学城本部',
        fullName: '大学城综合大学',
        color: '#3B82F6', // blue
        lat: 23.0555,
        lng: 113.4200,
        description: '综合性大学，学生人数最多'
    },
    {
        id: 'polytechnic',
        name: '理工大学',
        fullName: '省理工大学',
        color: '#22C55E', // green
        lat: 23.0580,
        lng: 113.4250,
        description: '理工科强校，男生比例高'
    },
    {
        id: 'normal',
        name: '师范大学',
        fullName: '师范大学校区',
        color: '#A855F7', // purple
        lat: 23.0520,
        lng: 113.4150,
        description: '师范类专业为主，女生比例高'
    },
    {
        id: 'medical',
        name: '医科大学',
        fullName: '医科大学城校区',
        color: '#EF4444', // red
        lat: 23.0600,
        lng: 113.4100,
        description: '医学类专业，学习压力大'
    }
];

// 餐厅分类映射
const categoryMap = {
    chinese: '中餐',
    western: '西餐',
    japanese: '日料',
    korean: '韩料',
    snack: '小吃',
    drink: '饮品',
    dessert: '甜品'
};

// 计算两点之间的步行时间（分钟）
// 简化计算：经纬度差值 * 111km * 15分钟/km
function calculateWalkTime(lat1, lng1, lat2, lng2) {
    const latDiff = Math.abs(lat1 - lat2);
    const lngDiff = Math.abs(lng1 - lng2);
    const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111; // km
    const walkTime = Math.round(distance * 15); // 15分钟/km
    return Math.max(1, walkTime);
}

// 计算从各学校到餐厅的步行时间
function getWalkTimes(restaurantLat, restaurantLng) {
    const times = {};
    schools.forEach(school => {
        times[school.id] = calculateWalkTime(school.lat, school.lng, restaurantLat, restaurantLng);
    });
    return times;
}

// 餐厅数据
const restaurants = [
    // 大学城本部周边
    {
        id: 1,
        name: '老王川菜馆',
        category: 'chinese',
        lat: 23.0545,
        lng: 113.4205,
        school: 'university-city',
        address: '大学城东门商业街A栋12号',
        phone: '020-12345678',
        hours: '10:00 - 22:00',
        price: 35,
        minSpend: 25,
        rating: 4.6,
        reviews: 1280,
        dishes: ['水煮鱼', '麻婆豆腐', '宫保鸡丁', '回锅肉'],
        description: '正宗川菜，口味地道，分量足',
        scenes: ['solo', 'group'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '小明', rating: 5, content: '水煮鱼太好吃了，辣度刚刚好！', date: '2024-03-10' },
            { user: '吃货小王', rating: 4, content: '性价比很高，人均30就能吃很饱', date: '2024-03-08' },
            { user: '踩雷君', rating: 2, content: '回锅肉太油腻了，不太推荐', date: '2024-03-05' }
        ]
    },
    {
        id: 2,
        name: '一杯茶',
        category: 'drink',
        lat: 23.0550,
        lng: 113.4195,
        school: 'university-city',
        address: '大学城南门美食街B区3号',
        phone: '020-23456789',
        hours: '09:00 - 22:00',
        price: 18,
        minSpend: 12,
        rating: 4.8,
        reviews: 2560,
        dishes: ['杨枝甘露', '多肉葡萄', '芋泥波波', '柠檬茶'],
        description: '网红奶茶店，主打鲜果茶饮',
        scenes: ['solo', 'study', 'date'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '奶茶控', rating: 5, content: '杨枝甘露绝绝子！', date: '2024-03-12' },
            { user: '学习党', rating: 5, content: '下午自习必备，提神醒脑', date: '2024-03-11' }
        ]
    },
    {
        id: 3,
        name: '日式拉面小屋',
        category: 'japanese',
        lat: 23.0560,
        lng: 113.4210,
        school: 'university-city',
        address: '大学城东门商业街C栋5号',
        phone: '020-34567890',
        hours: '11:00 - 21:00',
        price: 42,
        minSpend: 35,
        rating: 4.5,
        reviews: 890,
        dishes: ['豚骨拉面', '味噌拉面', '炸鸡块', '煎饺'],
        description: '日式风格拉面店，汤底浓郁',
        scenes: ['solo', 'date'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '拉面爱好者', rating: 5, content: '豚骨拉面汤底很浓厚！', date: '2024-03-09' }
        ]
    },
    {
        id: 4,
        name: '甜心甜品',
        category: 'dessert',
        lat: 23.0548,
        lng: 113.4208,
        school: 'university-city',
        address: '大学城东门商业街A栋8号',
        phone: '020-45678901',
        hours: '12:00 - 23:00',
        price: 25,
        minSpend: 18,
        rating: 4.7,
        reviews: 1560,
        dishes: ['双皮奶', '芒果班戟', '杨枝甘露', '龟苓膏'],
        description: '广式甜品店，学生约会圣地',
        scenes: ['date', 'solo'],
        timeSlots: ['lunch', 'dinner', 'lateNight'],
        images: [],
        userReviews: [
            { user: '甜品控', rating: 5, content: '双皮奶超正宗，每次必点', date: '2024-03-10' },
            { user: '约会达人', rating: 4, content: '环境不错，适合约会', date: '2024-03-07' }
        ]
    },

    // 理工大学周边
    {
        id: 5,
        name: '阿姨快餐',
        category: 'snack',
        lat: 23.0585,
        lng: 113.4255,
        school: 'polytechnic',
        address: '理工大学北门小吃街15号',
        phone: '020-56789012',
        hours: '07:00 - 20:00',
        price: 15,
        minSpend: 10,
        rating: 4.4,
        reviews: 3200,
        dishes: ['炒饭', '炒面', '煲仔饭', '蒸饺'],
        description: '平价快餐，理工男最爱',
        scenes: ['solo'],
        timeSlots: ['breakfast', 'lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '码农小张', rating: 5, content: '便宜大碗，适合我这种穷学生', date: '2024-03-12' },
            { user: '早起鸟', rating: 4, content: '早餐很实惠，分量足', date: '2024-03-11' }
        ]
    },
    {
        id: 6,
        name: '韩式炸鸡',
        category: 'korean',
        lat: 23.0575,
        lng: 113.4245,
        school: 'polytechnic',
        address: '理工大学西门美食城2楼',
        phone: '020-67890123',
        hours: '11:00 - 23:00',
        price: 48,
        minSpend: 38,
        rating: 4.6,
        reviews: 980,
        dishes: ['原味炸鸡', '香辣炸鸡', '芝士炸鸡', '部队锅'],
        description: '正宗韩式炸鸡，追剧必备',
        scenes: ['group', 'late'],
        timeSlots: ['lunch', 'dinner', 'lateNight'],
        images: [],
        userReviews: [
            { user: '追剧党', rating: 5, content: '配啤酒追剧太爽了', date: '2024-03-10' }
        ]
    },

    // 师范大学周边
    {
        id: 7,
        name: '小清新西餐',
        category: 'western',
        lat: 23.0515,
        lng: 113.4155,
        school: 'normal',
        address: '师范大学东门文艺街8号',
        phone: '020-78901234',
        hours: '10:00 - 22:00',
        price: 55,
        minSpend: 40,
        rating: 4.7,
        reviews: 1100,
        dishes: ['意大利面', '牛排', '披萨', '沙拉'],
        description: '环境优雅，适合拍照打卡',
        scenes: ['date', 'study'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '拍照达人', rating: 5, content: '拍照超级出片！食物也很精致', date: '2024-03-09' },
            { user: '文艺青年', rating: 5, content: '环境很棒，适合写作业', date: '2024-03-08' }
        ]
    },
    {
        id: 8,
        name: '鲜果捞',
        category: 'drink',
        lat: 23.0525,
        lng: 113.4145,
        school: 'normal',
        address: '师范大学南门小食街6号',
        phone: '020-89012345',
        hours: '10:00 - 22:00',
        price: 22,
        minSpend: 15,
        rating: 4.5,
        reviews: 1800,
        dishes: ['水果捞', '酸奶捞', '冰粉', '烧仙草'],
        description: '新鲜水果制作，健康美味',
        scenes: ['solo', 'date'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '养生达人', rating: 5, content: '水果很新鲜，搭配很丰富', date: '2024-03-11' }
        ]
    },

    // 医科大学周边
    {
        id: 9,
        name: '养生粥铺',
        category: 'chinese',
        lat: 23.0605,
        lng: 113.4105,
        school: 'medical',
        address: '医科大学东门健康街1号',
        phone: '020-90123456',
        hours: '06:00 - 22:00',
        price: 18,
        minSpend: 12,
        rating: 4.8,
        reviews: 2100,
        dishes: ['皮蛋瘦肉粥', '八宝粥', '生滚鱼片粥', '艇仔粥'],
        description: '营养粥品，医学生养生首选',
        scenes: ['solo', 'study'],
        timeSlots: ['breakfast', 'lunch', 'dinner', 'lateNight'],
        images: [],
        userReviews: [
            { user: '医学生小李', rating: 5, content: '熬夜后喝碗粥太舒服了', date: '2024-03-12' },
            { user: '养胃达人', rating: 5, content: '粥熬得很浓稠，胃病患者福音', date: '2024-03-10' }
        ]
    },
    {
        id: 10,
        name: '深夜食堂',
        category: 'snack',
        lat: 23.0595,
        lng: 113.4095,
        school: 'medical',
        address: '医科大学北门夜市A区',
        phone: '020-01234567',
        hours: '18:00 - 03:00',
        price: 28,
        minSpend: 20,
        rating: 4.6,
        reviews: 1350,
        dishes: ['烤串', '炒粉', '关东煮', '炸鸡柳'],
        description: '深夜营业，值班后宵夜好去处',
        scenes: ['late', 'solo'],
        timeSlots: ['dinner', 'lateNight'],
        images: [],
        userReviews: [
            { user: '夜班医生', rating: 5, content: '下夜班后的精神支柱', date: '2024-03-11' },
            { user: '考研党', rating: 4, content: '学习到很晚可以来吃', date: '2024-03-09' }
        ]
    },

    // 额外餐厅 - 交叉区域
    {
        id: 11,
        name: '火锅英雄',
        category: 'chinese',
        lat: 23.0570,
        lng: 113.4180,
        school: 'university-city',
        address: '大学城中心广场B1层',
        phone: '020-12345098',
        hours: '11:00 - 24:00',
        price: 68,
        minSpend: 50,
        rating: 4.4,
        reviews: 920,
        dishes: ['鸳鸯锅', '麻辣牛肉', '毛肚', '虾滑'],
        description: '学生聚餐首选，性价比高',
        scenes: ['group'],
        timeSlots: ['lunch', 'dinner', 'lateNight'],
        images: [],
        userReviews: [
            { user: '社团干部', rating: 5, content: '社团聚餐必来，人均60吃撑', date: '2024-03-08' },
            { user: '火锅控', rating: 2, content: '排队太久，等了1小时', date: '2024-03-06' }
        ]
    },
    {
        id: 12,
        name: '猫咖书屋',
        category: 'drink',
        lat: 23.0535,
        lng: 113.4170,
        school: 'normal',
        address: '大学城文化街3楼',
        phone: '020-23456109',
        hours: '10:00 - 21:00',
        price: 35,
        minSpend: 25,
        rating: 4.9,
        reviews: 2800,
        dishes: ['拿铁', '抹茶拿铁', '手冲咖啡', '芝士蛋糕'],
        description: '撸猫喝咖啡，学习放松两不误',
        scenes: ['study', 'date', 'solo'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '猫奴一枚', rating: 5, content: '猫咪超可爱！咖啡也很好喝', date: '2024-03-12' },
            { user: '备考党', rating: 5, content: '在猫咖学习效率超高', date: '2024-03-10' }
        ]
    },
    {
        id: 13,
        name: '东北饺子馆',
        category: 'chinese',
        lat: 23.0590,
        lng: 113.4230,
        school: 'polytechnic',
        address: '理工大学南门美食街20号',
        phone: '020-34567210',
        hours: '10:00 - 21:00',
        price: 25,
        minSpend: 18,
        rating: 4.5,
        reviews: 1450,
        dishes: ['猪肉白菜饺子', '三鲜饺子', '锅包肉', '地三鲜'],
        description: '正宗东北菜，量大实惠',
        scenes: ['solo', 'group'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '北方同学', rating: 5, content: '家乡味道，太想念了', date: '2024-03-07' }
        ]
    },
    {
        id: 14,
        name: '轻食沙拉',
        category: 'snack',
        lat: 23.0530,
        lng: 113.4160,
        school: 'normal',
        address: '师范大学西门健康街5号',
        phone: '020-45678321',
        hours: '09:00 - 20:00',
        price: 32,
        minSpend: 22,
        rating: 4.3,
        reviews: 680,
        dishes: ['鸡胸肉沙拉', '牛肉沙拉', '三文治', '酸奶碗'],
        description: '健康轻食，健身减脂首选',
        scenes: ['solo', 'study'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '健身达人', rating: 4, content: '减脂期常来，分量刚刚好', date: '2024-03-09' }
        ]
    },
    {
        id: 15,
        name: '汉堡王中王',
        category: 'western',
        lat: 23.0565,
        lng: 113.4220,
        school: 'university-city',
        address: '大学城东门商业街D栋1号',
        phone: '020-56789432',
        hours: '10:00 - 22:00',
        price: 38,
        minSpend: 28,
        rating: 4.2,
        reviews: 1560,
        dishes: ['双层牛肉堡', '鸡肉堡', '薯条', '洋葱圈'],
        description: '手工汉堡，比连锁好吃',
        scenes: ['solo', 'group'],
        timeSlots: ['lunch', 'dinner'],
        images: [],
        userReviews: [
            { user: '汉堡爱好者', rating: 4, content: '牛肉堡很厚实，性价比不错', date: '2024-03-10' },
            { user: '踩雷了', rating: 2, content: '等了半小时，薯条都软了', date: '2024-03-05' }
        ]
    }
];

// 获取学校名称
function getSchoolName(schoolId) {
    const school = schools.find(s => s.id === schoolId);
    return school ? school.name : '';
}

// 获取分类名称
function getCategoryName(category) {
    return categoryMap[category] || category;
}

// 获取场景名称
function getSceneName(scene) {
    return sceneMap[scene] || scene;
}

// 获取时段名称
function getTimeSlotName(timeSlot) {
    return timeSlotMap[timeSlot] || timeSlot;
}

// 解析营业时间，返回开店和关店时间（分钟）
function parseHours(hoursStr) {
    const match = hoursStr.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
    if (!match) return null;

    const openHour = parseInt(match[1]);
    const openMin = parseInt(match[2]);
    const closeHour = parseInt(match[3]);
    const closeMin = parseInt(match[4]);

    return {
        open: openHour * 60 + openMin,
        close: closeHour * 60 + closeMin,
        isOvernight: closeHour < openHour // 跨天营业
    };
}

// 检查餐厅是否营业
function isRestaurantOpen(hoursStr) {
    const parsed = parseHours(hoursStr);
    if (!parsed) return true; // 无法解析时默认营业

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    if (parsed.isOvernight) {
        // 跨天营业（如 18:00 - 03:00）
        return currentMinutes >= parsed.open || currentMinutes < parsed.close;
    } else {
        // 正常营业
        return currentMinutes >= parsed.open && currentMinutes < parsed.close;
    }
}

// 获取当前时段
function getCurrentTimeSlot() {
    const now = new Date();
    const hour = now.getHours();

    if (hour >= 6 && hour < 10) return 'breakfast';
    if (hour >= 10 && hour < 14) return 'lunch';
    if (hour >= 14 && hour < 17) return 'lunch';
    if (hour >= 17 && hour < 21) return 'dinner';
    return 'lateNight';
}

// 根据条件筛选餐厅
function filterRestaurants(filters = {}) {
    let result = [...restaurants];

    if (filters.school && filters.school !== 'all') {
        result = result.filter(r => r.school === filters.school);
    }

    if (filters.category && filters.category !== 'all') {
        result = result.filter(r => r.category === filters.category);
    }

    if (filters.price) {
        switch (filters.price) {
            case 'low':
                result = result.filter(r => r.price < 20);
                break;
            case 'medium':
                result = result.filter(r => r.price >= 20 && r.price <= 50);
                break;
            case 'high':
                result = result.filter(r => r.price > 50);
                break;
        }
    }

    if (filters.rating) {
        const minRating = parseFloat(filters.rating);
        result = result.filter(r => r.rating >= minRating);
    }

    if (filters.scene && filters.scene !== 'all') {
        result = result.filter(r => r.scenes && r.scenes.includes(filters.scene));
    }

    if (filters.timeSlot && filters.timeSlot !== 'all') {
        result = result.filter(r => r.timeSlots && r.timeSlots.includes(filters.timeSlot));
    }

    if (filters.openNow) {
        result = result.filter(r => isRestaurantOpen(r.hours));
    }

    if (filters.search) {
        const keyword = filters.search.toLowerCase();
        result = result.filter(r =>
            r.name.toLowerCase().includes(keyword) ||
            r.dishes.some(d => d.toLowerCase().includes(keyword)) ||
            r.description.toLowerCase().includes(keyword)
        );
    }

    if (filters.favorites) {
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        result = result.filter(r => favorites.includes(r.id));
    }

    return result;
}

// 获取排行榜
function getRankings() {
    // 按评分排序
    const byRating = [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 5);

    // 按评价数排序
    const byPopularity = [...restaurants].sort((a, b) => b.reviews - a.reviews).slice(0, 5);

    // 性价比 = 评分 / 价格 * 10 (价格越低评分越高，性价比越高)
    const byValue = [...restaurants]
        .sort((a, b) => (b.rating / b.price) - (a.rating / a.price))
        .slice(0, 5);

    return {
        rating: byRating,
        popularity: byPopularity,
        budget: byValue
    };
}

// 随机推荐
function getRandomRestaurant(options = {}) {
    let pool = filterRestaurants(options);

    // 如果指定了时段，优先推荐该时段的餐厅
    if (options.preferTimeSlot) {
        const timeSlotPool = pool.filter(r => r.timeSlots && r.timeSlots.includes(options.preferTimeSlot));
        if (timeSlotPool.length > 0) {
            pool = timeSlotPool;
        }
    }

    if (pool.length === 0) return null;
    return pool[Math.floor(Math.random() * pool.length)];
}

// 获取差评列表
function getBadReviews(restaurant) {
    return restaurant.userReviews.filter(r => r.rating <= 2);
}

// 导出数据和函数
window.foodMapData = {
    schools,
    restaurants,
    categoryMap,
    sceneMap,
    timeSlotMap,
    getSchoolName,
    getCategoryName,
    getSceneName,
    getTimeSlotName,
    filterRestaurants,
    getRankings,
    getRandomRestaurant,
    isRestaurantOpen,
    getCurrentTimeSlot,
    getWalkTimes,
    calculateWalkTime,
    getBadReviews
};