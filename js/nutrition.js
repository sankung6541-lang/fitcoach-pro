// ============================================
// Nutrition Module
// ============================================

// Common Thai foods database
const FoodsDB = [
    // Rice & Noodles
    { name: 'ข้าวสวย 1 จาน', calories: 200, protein: 4, carbs: 44, fat: 0.4 },
    { name: 'ข้าวผัด', calories: 350, protein: 8, carbs: 45, fat: 15 },
    { name: 'ข้าวมันไก่', calories: 450, protein: 25, carbs: 50, fat: 18 },
    { name: 'ข้าวหมูแดง', calories: 400, protein: 20, carbs: 55, fat: 12 },
    { name: 'ข้าวหมูกรอบ', calories: 550, protein: 22, carbs: 50, fat: 28 },
    { name: 'ก๋วยเตี๋ยวน้ำใส', calories: 300, protein: 15, carbs: 40, fat: 8 },
    { name: 'ก๋วยเตี๋ยวต้มยำ', calories: 350, protein: 18, carbs: 38, fat: 12 },
    { name: 'ผัดไทย', calories: 400, protein: 15, carbs: 50, fat: 16 },
    { name: 'ผัดซีอิ๊ว', calories: 380, protein: 12, carbs: 48, fat: 14 },
    { name: 'บะหมี่แห้ง', calories: 320, protein: 14, carbs: 42, fat: 10 },

    // Curries & Stir-fry
    { name: 'แกงเขียวหวาน', calories: 250, protein: 15, carbs: 10, fat: 18 },
    { name: 'แกงมัสมั่น', calories: 350, protein: 18, carbs: 20, fat: 22 },
    { name: 'แกงส้ม', calories: 150, protein: 12, carbs: 15, fat: 5 },
    { name: 'ต้มยำกุ้ง', calories: 120, protein: 15, carbs: 8, fat: 4 },
    { name: 'ผัดกะเพราหมูสับ', calories: 400, protein: 22, carbs: 8, fat: 32 },
    { name: 'ผัดพริกแกงหมู', calories: 350, protein: 20, carbs: 10, fat: 26 },
    { name: 'ไข่เจียว', calories: 250, protein: 14, carbs: 2, fat: 20 },
    { name: 'ไข่ดาว', calories: 150, protein: 12, carbs: 1, fat: 11 },

    // Protein
    { name: 'อกไก่ย่าง', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
    { name: 'ปลานึ่ง', calories: 120, protein: 25, carbs: 0, fat: 2 },
    { name: 'หมูย่าง', calories: 280, protein: 26, carbs: 0, fat: 19 },
    { name: 'เนื้อย่าง', calories: 250, protein: 26, carbs: 0, fat: 15 },
    { name: 'ไข่ต้ม 1 ฟอง', calories: 78, protein: 6, carbs: 0.6, fat: 5 },

    // Fruits
    { name: 'กล้วยหอม 1 ลูก', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
    { name: 'แอปเปิ้ล 1 ลูก', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
    { name: 'ส้ม 1 ลูก', calories: 62, protein: 1.2, carbs: 15, fat: 0.2 },
    { name: 'มะม่วง 1 ลูก', calories: 150, protein: 1.5, carbs: 35, fat: 1 },
    { name: 'สับปะรด 1 ถ้วย', calories: 82, protein: 0.9, carbs: 21, fat: 0.2 },

    // Drinks
    { name: 'นมจืด 1 แก้ว', calories: 150, protein: 8, carbs: 12, fat: 8 },
    { name: 'น้ำส้มคั้น', calories: 110, protein: 2, carbs: 26, fat: 0.5 },
    { name: 'กาแฟดำ', calories: 5, protein: 0.3, carbs: 0, fat: 0 },
    { name: 'ชาเขียวไม่หวาน', calories: 0, protein: 0, carbs: 0, fat: 0 },
    { name: 'น้ำเปล่า', calories: 0, protein: 0, carbs: 0, fat: 0 },

    // Snacks
    { name: 'ถั่วอบ 1 กำมือ', calories: 170, protein: 6, carbs: 6, fat: 15 },
    { name: 'โยเกิร์ต 1 ถ้วย', calories: 150, protein: 8, carbs: 17, fat: 5 },
    { name: 'ขนมปังโฮลวีต 1 แผ่น', calories: 80, protein: 4, carbs: 15, fat: 1 }
];

// Current selected meal
let currentMeal = 'breakfast';

// Initialize nutrition page
function initNutrition() {
    // Set today's date
    const today = new Date();
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    document.getElementById('nutritionDate').textContent =
        today.toLocaleDateString('th-TH', options);

    // Meal tabs
    const mealTabs = document.querySelectorAll('.meal-tab');
    mealTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            mealTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentMeal = tab.dataset.meal;
        });
    });

    // Food search
    const foodSearch = document.getElementById('foodSearch');
    if (foodSearch) {
        foodSearch.addEventListener('input', (e) => {
            renderFoodSuggestions(e.target.value);
        });
    }

    // Add food form
    const addFoodForm = document.getElementById('addFoodForm');
    if (addFoodForm) {
        addFoodForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const food = {
                name: document.getElementById('foodName').value,
                calories: parseInt(document.getElementById('foodCalories').value) || 0,
                protein: parseInt(document.getElementById('foodProtein').value) || 0,
                carbs: parseInt(document.getElementById('foodCarbs').value) || 0,
                fat: parseInt(document.getElementById('foodFat').value) || 0,
                meal: currentMeal
            };

            StorageManager.addFood(food);
            closeModal('addFoodModal');
            addFoodForm.reset();
            updateNutritionUI();
            showToast('เพิ่มอาหารแล้ว');
        });
    }

    renderFoodSuggestions('');
    renderMealSuggestions();
    updateNutritionUI();
}

// Render food suggestions
function renderFoodSuggestions(query) {
    const container = document.getElementById('foodSuggestions');
    if (!container) return;

    let foods = FoodsDB;
    if (query) {
        foods = FoodsDB.filter(f => f.name.includes(query));
    }

    // Show first 10
    container.innerHTML = foods.slice(0, 10).map(food => `
        <span class="food-suggestion" onclick="quickAddFood('${food.name}', ${food.calories}, ${food.protein}, ${food.carbs}, ${food.fat})">
            ${food.name} (${food.calories} kcal)
        </span>
    `).join('');
}

// Quick add food
function quickAddFood(name, calories, protein, carbs, fat) {
    StorageManager.addFood({
        name: name,
        calories: calories,
        protein: protein,
        carbs: carbs,
        fat: fat,
        meal: currentMeal
    });
    updateNutritionUI();
    showToast('เพิ่ม ' + name + ' แล้ว');
}

// Show add food modal
function showAddFoodModal() {
    openModal('addFoodModal');
}

// Render meal suggestions
function renderMealSuggestions() {
    const container = document.getElementById('mealSuggestions');
    if (!container) return;

    const profile = StorageManager.getProfile();
    const tdee = calculateTDEE(profile);
    const targetCalories = calculateTargetCalories(tdee, profile.goal);

    const suggestions = [
        {
            icon: '🥗',
            name: 'สลัดอกไก่',
            description: `อกไก่ย่าง + ผักสด + น้ำสลัด (~350 kcal)`,
            calories: 350
        },
        {
            icon: '🍳',
            name: 'ไข่ต้ม + ขนมปัง',
            description: `ไข่ต้ม 2 ฟอง + ขนมปังโฮลวีต (~240 kcal)`,
            calories: 240
        },
        {
            icon: '🍲',
            name: 'ข้าวกล้อง + ปลานึ่ง',
            description: `ข้าวกล้อง + ปลานึ่งซีอิ๊ว (~320 kcal)`,
            calories: 320
        },
        {
            icon: '🥤',
            name: 'สมูทตี้โปรตีน',
            description: `กล้วย + นม + โปรตีน (~250 kcal)`,
            calories: 250
        }
    ];

    container.innerHTML = suggestions.map(meal => `
        <div class="meal-suggestion" onclick="quickAddFood('${meal.name}', ${meal.calories}, 20, 30, 10)">
            <div class="meal-suggestion-icon">${meal.icon}</div>
            <div class="meal-suggestion-info">
                <h4>${meal.name}</h4>
                <p>${meal.description}</p>
            </div>
        </div>
    `).join('');
}

// Update nutrition UI
function updateNutritionUI() {
    const profile = StorageManager.getProfile();
    const todayFood = StorageManager.getTodayFood();

    // Calculate totals
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    todayFood.forEach(food => {
        totalCalories += food.calories || 0;
        totalProtein += food.protein || 0;
        totalCarbs += food.carbs || 0;
        totalFat += food.fat || 0;
    });

    // Get target
    const tdee = calculateTDEE(profile);
    const targetCalories = calculateTargetCalories(tdee, profile.goal) || 2000;

    // Update display
    document.getElementById('consumedCalories').textContent = totalCalories;
    document.getElementById('targetCalories').textContent = targetCalories;

    // Update ring
    const ring = document.getElementById('caloriesRing');
    const percentage = Math.min((totalCalories / targetCalories) * 100, 100);
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (percentage / 100) * circumference;
    ring.style.strokeDashoffset = offset;

    // Update macros
    const proteinTarget = Math.round(targetCalories * 0.3 / 4); // 30% of calories
    const carbsTarget = Math.round(targetCalories * 0.4 / 4);   // 40% of calories
    const fatTarget = Math.round(targetCalories * 0.3 / 9);     // 30% of calories

    document.getElementById('proteinBar').style.width =
        `${Math.min((totalProtein / proteinTarget) * 100, 100)}%`;
    document.getElementById('carbsBar').style.width =
        `${Math.min((totalCarbs / carbsTarget) * 100, 100)}%`;
    document.getElementById('fatBar').style.width =
        `${Math.min((totalFat / fatTarget) * 100, 100)}%`;

    document.getElementById('proteinValue').textContent = `${totalProtein}g`;
    document.getElementById('carbsValue').textContent = `${totalCarbs}g`;
    document.getElementById('fatValue').textContent = `${totalFat}g`;

    // Render food log
    renderFoodLog(todayFood);
}

// Render food log
function renderFoodLog(foods) {
    const container = document.getElementById('foodLog');
    if (!container) return;

    if (foods.length === 0) {
        container.innerHTML = '<p class="no-food">ยังไม่มีบันทึกอาหาร</p>';
        return;
    }

    // Group by meal
    const grouped = {
        breakfast: foods.filter(f => f.meal === 'breakfast'),
        lunch: foods.filter(f => f.meal === 'lunch'),
        dinner: foods.filter(f => f.meal === 'dinner'),
        snack: foods.filter(f => f.meal === 'snack')
    };

    const mealNames = {
        breakfast: 'มื้อเช้า',
        lunch: 'มื้อกลางวัน',
        dinner: 'มื้อเย็น',
        snack: 'ของว่าง'
    };

    let html = '';
    Object.entries(grouped).forEach(([meal, items]) => {
        if (items.length > 0) {
            html += `<h4 style="color: var(--text-muted); margin: 16px 0 8px;">${mealNames[meal]}</h4>`;
            items.forEach(food => {
                html += `
                    <div class="food-item">
                        <div class="food-item-info">
                            <h4>${food.name}</h4>
                            <span>P: ${food.protein}g • C: ${food.carbs}g • F: ${food.fat}g</span>
                        </div>
                        <span class="food-item-calories">${food.calories} kcal</span>
                    </div>
                `;
            });
        }
    });

    container.innerHTML = html;
}

// Calculate TDEE
function calculateTDEE(profile) {
    if (!profile.weight || !profile.height || !profile.age || !profile.gender) {
        return 2000; // Default
    }

    // Mifflin-St Jeor Equation
    let bmr;
    if (profile.gender === 'male') {
        bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5;
    } else {
        bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age - 161;
    }

    // Activity multiplier
    const multipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9
    };

    const multiplier = multipliers[profile.activity] || 1.55;
    return Math.round(bmr * multiplier);
}

// Calculate target calories based on goal
function calculateTargetCalories(tdee, goal) {
    switch (goal) {
        case 'lose':
            return Math.round(tdee - 500); // Deficit for weight loss
        case 'gain':
            return Math.round(tdee + 300); // Surplus for muscle gain
        case 'maintain':
        default:
            return tdee;
    }
}
