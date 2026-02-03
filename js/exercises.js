// ============================================
// Exercises Library
// ============================================

const ExercisesDB = {
    exercises: [
        // Chest
        {
            id: 1,
            name: 'Push Ups',
            nameTH: 'วิดพื้น',
            category: 'chest',
            categoryTH: 'หน้าอก',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['หน้าอก', 'ไหล่', 'แขน'],
            sets: 3,
            reps: 15,
            calories: 8,
            icon: 'fa-hand-fist',
            instructions: [
                'วางมือบนพื้นกว้างกว่าไหล่เล็กน้อย',
                'เหยียดขาตรง ปลายเท้าแตะพื้น',
                'ลดตัวลงจนหน้าอกเกือบแตะพื้น',
                'ดันตัวขึ้นกลับท่าเริ่มต้น',
                'รักษาลำตัวตรงตลอดการเคลื่อนไหว'
            ]
        },
        {
            id: 2,
            name: 'Wide Push Ups',
            nameTH: 'วิดพื้นกว้าง',
            category: 'chest',
            categoryTH: 'หน้าอก',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['หน้าอกด้านนอก', 'ไหล่'],
            sets: 3,
            reps: 12,
            calories: 9,
            icon: 'fa-hand-fist',
            instructions: [
                'วางมือบนพื้นกว้างกว่าไหล่มาก',
                'เหยียดขาตรง ปลายเท้าแตะพื้น',
                'ลดตัวลงช้าๆ',
                'ดันตัวขึ้นกลับท่าเริ่มต้น'
            ]
        },
        {
            id: 3,
            name: 'Diamond Push Ups',
            nameTH: 'วิดพื้นเพชร',
            category: 'chest',
            categoryTH: 'หน้าอก',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['หน้าอกด้านใน', 'ไตรเซ็ป'],
            sets: 3,
            reps: 10,
            calories: 10,
            icon: 'fa-hand-fist',
            instructions: [
                'วางมือชิดกันใต้หน้าอก ทำรูปเพชร',
                'เหยียดขาตรง',
                'ลดตัวลงช้าๆ',
                'ดันตัวขึ้นใช้แรงจากแขน'
            ]
        },

        // Back
        {
            id: 4,
            name: 'Superman',
            nameTH: 'ซูเปอร์แมน',
            category: 'back',
            categoryTH: 'หลัง',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['หลังล่าง', 'ก้น'],
            sets: 3,
            reps: 15,
            calories: 5,
            icon: 'fa-person-falling',
            instructions: [
                'นอนคว่ำบนพื้น เหยียดแขนไปข้างหน้า',
                'ยกแขนและขาพร้อมกัน',
                'ค้างไว้ 2-3 วินาที',
                'ลดลงกลับท่าเริ่มต้น'
            ]
        },
        {
            id: 5,
            name: 'Reverse Snow Angels',
            nameTH: 'นางฟ้าหิมะกลับด้าน',
            category: 'back',
            categoryTH: 'หลัง',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['หลังบน', 'ไหล่'],
            sets: 3,
            reps: 12,
            calories: 5,
            icon: 'fa-snowflake',
            instructions: [
                'นอนคว่ำ เหยียดแขนไปข้างหน้า',
                'ยกแขนขึ้นเหนือพื้นเล็กน้อย',
                'กวาดแขนมาด้านข้างจนถึงสะโพก',
                'กลับท่าเริ่มต้น'
            ]
        },

        // Shoulders
        {
            id: 6,
            name: 'Pike Push Ups',
            nameTH: 'วิดพื้นท่าหอก',
            category: 'shoulders',
            categoryTH: 'ไหล่',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ไหล่หน้า', 'ไตรเซ็ป'],
            sets: 3,
            reps: 10,
            calories: 8,
            icon: 'fa-person',
            instructions: [
                'ตั้งท่าวิดพื้น ยกก้นขึ้นสูง',
                'ลำตัวทำมุมรูปตัว V กลับหัว',
                'งอข้อศอก ลดศีรษะลงใกล้พื้น',
                'ดันตัวกลับขึ้น'
            ]
        },
        {
            id: 7,
            name: 'Arm Circles',
            nameTH: 'หมุนแขน',
            category: 'shoulders',
            categoryTH: 'ไหล่',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ไหล่'],
            sets: 3,
            reps: 20,
            calories: 3,
            icon: 'fa-rotate',
            instructions: [
                'ยืนตรง เหยียดแขนออกด้านข้าง',
                'หมุนแขนเป็นวงกลมเล็กๆ',
                'ค่อยๆ ขยายวงกลมใหญ่ขึ้น',
                'สลับทิศทาง'
            ]
        },

        // Arms
        {
            id: 8,
            name: 'Tricep Dips',
            nameTH: 'ดิปไตรเซ็ป',
            category: 'arms',
            categoryTH: 'แขน',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ไตรเซ็ป', 'ไหล่'],
            sets: 3,
            reps: 12,
            calories: 7,
            icon: 'fa-chair',
            instructions: [
                'นั่งบนขอบเก้าอี้ มือจับขอบ',
                'เลื่อนก้นออกจากเก้าอี้',
                'งอข้อศอก ลดตัวลง',
                'ดันตัวขึ้นกลับท่าเริ่มต้น'
            ]
        },
        {
            id: 9,
            name: 'Diamond Push Ups',
            nameTH: 'วิดพื้นไตรเซ็ป',
            category: 'arms',
            categoryTH: 'แขน',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['ไตรเซ็ป'],
            sets: 3,
            reps: 10,
            calories: 8,
            icon: 'fa-gem',
            instructions: [
                'ตั้งท่าวิดพื้น มือชิดกันรูปเพชร',
                'ลดตัวลงช้าๆ',
                'รู้สึกตึงที่หลังแขน',
                'ดันตัวขึ้น'
            ]
        },

        // Legs
        {
            id: 10,
            name: 'Squats',
            nameTH: 'สควอท',
            category: 'legs',
            categoryTH: 'ขา',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ต้นขา', 'ก้น', 'น่อง'],
            sets: 3,
            reps: 15,
            calories: 10,
            icon: 'fa-person-arrow-down-to-line',
            instructions: [
                'ยืนแยกขากว้างเท่าไหล่',
                'ยื่นแขนไปข้างหน้าเพื่อทรงตัว',
                'ย่อตัวลงเหมือนนั่งเก้าอี้',
                'ลงจนต้นขาขนานพื้น',
                'ดันตัวขึ้นกลับท่าเริ่มต้น'
            ]
        },
        {
            id: 11,
            name: 'Lunges',
            nameTH: 'ลันจ์',
            category: 'legs',
            categoryTH: 'ขา',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ต้นขา', 'ก้น'],
            sets: 3,
            reps: 12,
            calories: 9,
            icon: 'fa-person-walking',
            instructions: [
                'ยืนตรง มือเท้าเอว',
                'ก้าวขาหนึ่งไปข้างหน้า',
                'ย่อตัวลงจนเข่าหลังเกือบแตะพื้น',
                'ดันตัวกลับท่าเริ่มต้น',
                'สลับขา'
            ]
        },
        {
            id: 12,
            name: 'Jump Squats',
            nameTH: 'สควอทกระโดด',
            category: 'legs',
            categoryTH: 'ขา',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['ต้นขา', 'ก้น', 'น่อง'],
            sets: 3,
            reps: 10,
            calories: 12,
            icon: 'fa-person-running',
            instructions: [
                'เริ่มท่าสควอทปกติ',
                'ย่อตัวลง',
                'กระโดดขึ้นสูงสุด',
                'ลงอ่อนเข่ารับแรงกระแทก'
            ]
        },
        {
            id: 13,
            name: 'Calf Raises',
            nameTH: 'ยืนเขย่งเท้า',
            category: 'legs',
            categoryTH: 'ขา',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['น่อง'],
            sets: 3,
            reps: 20,
            calories: 4,
            icon: 'fa-shoe-prints',
            instructions: [
                'ยืนตรง เท้าชิดกัน',
                'เขย่งขึ้นบนปลายเท้า',
                'ค้างไว้ 1 วินาที',
                'ลดส้นเท้าลง'
            ]
        },
        {
            id: 14,
            name: 'Wall Sit',
            nameTH: 'นั่งพิงกำแพง',
            category: 'legs',
            categoryTH: 'ขา',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ต้นขา'],
            sets: 3,
            reps: 1,
            duration: 30,
            calories: 6,
            icon: 'fa-person',
            instructions: [
                'พิงหลังกับกำแพง',
                'เลื่อนตัวลงจนต้นขาขนานพื้น',
                'เข่าทำมุม 90 องศา',
                'ค้างท่าไว้ 30 วินาที'
            ]
        },

        // Core
        {
            id: 15,
            name: 'Plank',
            nameTH: 'แพลงค์',
            category: 'core',
            categoryTH: 'แกนกลาง',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ท้อง', 'หลัง', 'ไหล่'],
            sets: 3,
            reps: 1,
            duration: 30,
            calories: 5,
            icon: 'fa-minus',
            instructions: [
                'ตั้งท่าวิดพื้น แต่พักน้ำหนักบนข้อศอก',
                'รักษาลำตัวตรงจากหัวถึงเท้า',
                'กระชับหน้าท้อง',
                'ค้างท่าไว้ตามเวลาที่กำหนด'
            ]
        },
        {
            id: 16,
            name: 'Crunches',
            nameTH: 'ครันช์',
            category: 'core',
            categoryTH: 'แกนกลาง',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ท้องบน'],
            sets: 3,
            reps: 20,
            calories: 5,
            icon: 'fa-person',
            instructions: [
                'นอนหงาย งอเข่า เท้าแตะพื้น',
                'มือประสานหลังหัว',
                'ยกไหล่ขึ้นจากพื้น',
                'รู้สึกตึงที่หน้าท้อง',
                'ลดตัวกลับลง'
            ]
        },
        {
            id: 17,
            name: 'Bicycle Crunches',
            nameTH: 'ครันช์จักรยาน',
            category: 'core',
            categoryTH: 'แกนกลาง',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ท้อง', 'ท้องข้าง'],
            sets: 3,
            reps: 16,
            calories: 7,
            icon: 'fa-bicycle',
            instructions: [
                'นอนหงาย ยกขาขึ้น งอเข่า',
                'มือประสานหลังหัว',
                'บิดลำตัว ศอกแตะเข่าตรงข้าม',
                'สลับข้างเหมือนปั่นจักรยาน'
            ]
        },
        {
            id: 18,
            name: 'Mountain Climbers',
            nameTH: 'ปีนเขา',
            category: 'core',
            categoryTH: 'แกนกลาง',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['ท้อง', 'ขา', 'ไหล่'],
            sets: 3,
            reps: 20,
            calories: 10,
            icon: 'fa-mountain',
            instructions: [
                'ตั้งท่าวิดพื้น',
                'ดึงเข่าซ้ายเข้าหาอก',
                'สลับขาอย่างรวดเร็ว',
                'เหมือนปีนเขาในท่านอน'
            ]
        },
        {
            id: 19,
            name: 'Leg Raises',
            nameTH: 'ยกขา',
            category: 'core',
            categoryTH: 'แกนกลาง',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ท้องล่าง'],
            sets: 3,
            reps: 12,
            calories: 6,
            icon: 'fa-person',
            instructions: [
                'นอนหงาย มือวางข้างลำตัว',
                'เหยียดขาตรง',
                'ยกขาขึ้นทำมุม 90 องศา',
                'ลดขาลงช้าๆ อย่าให้แตะพื้น'
            ]
        },
        {
            id: 20,
            name: 'Russian Twist',
            nameTH: 'บิดตัวรัสเซีย',
            category: 'core',
            categoryTH: 'แกนกลาง',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ท้องข้าง'],
            sets: 3,
            reps: 16,
            calories: 6,
            icon: 'fa-rotate',
            instructions: [
                'นั่งงอเข่า ยกเท้าขึ้นเล็กน้อย',
                'โน้มตัวไปข้างหลังเล็กน้อย',
                'ประสานมือหน้าอก',
                'บิดลำตัวไปซ้ายและขวาสลับกัน'
            ]
        },

        // Cardio
        {
            id: 21,
            name: 'Jumping Jacks',
            nameTH: 'กระโดดกาง-หุบ',
            category: 'cardio',
            categoryTH: 'คาร์ดิโอ',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ทั้งตัว'],
            sets: 3,
            reps: 30,
            calories: 10,
            icon: 'fa-person-rays',
            instructions: [
                'ยืนตรง มือแนบลำตัว',
                'กระโดดกางขาออก พร้อมยกแขนขึ้นเหนือหัว',
                'กระโดดกลับท่าเริ่มต้น',
                'ทำซ้ำอย่างรวดเร็ว'
            ]
        },
        {
            id: 22,
            name: 'High Knees',
            nameTH: 'วิ่งยกเข่าสูง',
            category: 'cardio',
            categoryTH: 'คาร์ดิโอ',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ขา', 'ท้อง'],
            sets: 3,
            reps: 30,
            calories: 12,
            icon: 'fa-person-running',
            instructions: [
                'ยืนตรง',
                'วิ่งอยู่กับที่',
                'ยกเข่าขึ้นสูงถึงระดับสะโพก',
                'สลับขาอย่างรวดเร็ว'
            ]
        },
        {
            id: 23,
            name: 'Burpees',
            nameTH: 'เบอร์ปี้',
            category: 'cardio',
            categoryTH: 'คาร์ดิโอ',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['ทั้งตัว'],
            sets: 3,
            reps: 10,
            calories: 15,
            icon: 'fa-bolt',
            instructions: [
                'ยืนตรง',
                'ย่อตัวลง วางมือบนพื้น',
                'กระโดดเท้าไปข้างหลังเป็นท่าวิดพื้น',
                'ทำวิดพื้น 1 ครั้ง',
                'กระโดดเท้ากลับมา',
                'กระโดดขึ้นพร้อมยกแขนเหนือหัว'
            ]
        },
        {
            id: 24,
            name: 'Butt Kicks',
            nameTH: 'วิ่งเตะก้น',
            category: 'cardio',
            categoryTH: 'คาร์ดิโอ',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ขา'],
            sets: 3,
            reps: 30,
            calories: 8,
            icon: 'fa-shoe-prints',
            instructions: [
                'ยืนตรง',
                'วิ่งอยู่กับที่',
                'เตะส้นเท้าขึ้นแตะก้น',
                'สลับขาอย่างรวดเร็ว'
            ]
        },
        {
            id: 25,
            name: 'Skaters',
            nameTH: 'สเกต',
            category: 'cardio',
            categoryTH: 'คาร์ดิโอ',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ขา', 'ก้น'],
            sets: 3,
            reps: 20,
            calories: 10,
            icon: 'fa-person-skating',
            instructions: [
                'ยืนตรง',
                'กระโดดไปด้านข้าง ลงน้ำหนักขาเดียว',
                'ขาอีกข้างไขว้ไปด้านหลัง',
                'สลับข้างเหมือนการเล่นสเกต'
            ]
        },

        // ============================================
        // EQUIPMENT EXERCISES - ท่าใช้อุปกรณ์
        // ============================================

        // DUMBBELL EXERCISES - ดัมเบล
        {
            id: 26,
            name: 'Dumbbell Bench Press',
            nameTH: 'เบนช์เพรสดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['หน้าอก', 'ไตรเซ็ป', 'ไหล่หน้า'],
            sets: 4,
            reps: 10,
            calories: 12,
            icon: 'fa-dumbbell',
            instructions: [
                'นอนหงายบนม้านั่ง ถือดัมเบลทั้งสองมือ',
                'ดันดัมเบลขึ้นเหนืออก แขนเหยียดตรง',
                'ลดดัมเบลลงช้าๆ จนอยู่ระดับอก',
                'ดันกลับขึ้นแล้วเกร็งหน้าอก'
            ]
        },
        {
            id: 27,
            name: 'Dumbbell Shoulder Press',
            nameTH: 'โชลเดอร์เพรสดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ไหล่', 'ไตรเซ็ป'],
            sets: 4,
            reps: 10,
            calories: 10,
            icon: 'fa-dumbbell',
            instructions: [
                'นั่งหรือยืนตรง ถือดัมเบลที่ระดับไหล่',
                'ฝ่ามือหันออก',
                'ดันดัมเบลขึ้นเหนือหัว',
                'ลดลงมาที่ระดับไหล่ควบคุม'
            ]
        },
        {
            id: 28,
            name: 'Dumbbell Bicep Curl',
            nameTH: 'เคิร์ลดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ไบเซ็ป'],
            sets: 3,
            reps: 12,
            calories: 6,
            icon: 'fa-dumbbell',
            instructions: [
                'ยืนตรง ถือดัมเบลแนบลำตัว ฝ่ามือหันออก',
                'งอข้อศอก ยกดัมเบลขึ้นมาที่ไหล่',
                'เกร็งไบเซ็ปค้างไว้ 1 วินาที',
                'ลดลงช้าๆ ควบคุมตลอด'
            ]
        },
        {
            id: 29,
            name: 'Dumbbell Tricep Extension',
            nameTH: 'ไตรเซ็ปเอ็กซ์เทนชันดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ไตรเซ็ป'],
            sets: 3,
            reps: 12,
            calories: 6,
            icon: 'fa-dumbbell',
            instructions: [
                'ยืนหรือนั่ง ถือดัมเบลเหนือหัวด้วยสองมือ',
                'งอข้อศอก ลดดัมเบลไปด้านหลังหัว',
                'เหยียดแขนกลับขึ้น เกร็งไตรเซ็ป',
                'ควบคุมการเคลื่อนไหวตลอด'
            ]
        },
        {
            id: 30,
            name: 'Dumbbell Row',
            nameTH: 'โรว์ดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['หลัง', 'ไบเซ็ป'],
            sets: 3,
            reps: 10,
            calories: 10,
            icon: 'fa-dumbbell',
            instructions: [
                'วางเข่าและมือข้างหนึ่งบนม้านั่ง',
                'ถือดัมเบลอีกมือ ปล่อยแขนลง',
                'ดึงดัมเบลขึ้นมาที่สีข้าง',
                'ลดลงช้าๆ แล้วสลับข้าง'
            ]
        },
        {
            id: 31,
            name: 'Dumbbell Lunges',
            nameTH: 'ลันจ์ดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ต้นขา', 'ก้น'],
            sets: 3,
            reps: 10,
            calories: 12,
            icon: 'fa-dumbbell',
            instructions: [
                'ยืนตรง ถือดัมเบลสองข้าง',
                'ก้าวขาไปข้างหน้า ย่อตัวลง',
                'เข่าหลังเกือบแตะพื้น',
                'ดันตัวกลับขึ้น สลับขา'
            ]
        },
        {
            id: 32,
            name: 'Dumbbell Goblet Squat',
            nameTH: 'ก็อบเล็ตสควอทดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ต้นขา', 'ก้น', 'แกนกลาง'],
            sets: 3,
            reps: 12,
            calories: 12,
            icon: 'fa-dumbbell',
            instructions: [
                'ถือดัมเบลแนวตั้งไว้หน้าอก',
                'ย่อตัวลงจนต้นขาขนานพื้น',
                'รักษาหลังตรง หน้าอกยกสูง',
                'ดันตัวขึ้นกลับท่าเริ่มต้น'
            ]
        },
        {
            id: 33,
            name: 'Dumbbell Lateral Raise',
            nameTH: 'ยกข้างดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ไหล่ข้าง'],
            sets: 3,
            reps: 12,
            calories: 5,
            icon: 'fa-dumbbell',
            instructions: [
                'ยืนตรง ถือดัมเบลแนบลำตัว',
                'ยกแขนขึ้นด้านข้างจนขนานพื้น',
                'ค้างไว้ 1 วินาที',
                'ลดลงช้าๆ'
            ]
        },
        {
            id: 34,
            name: 'Dumbbell Fly',
            nameTH: 'ฟลายดัมเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'dumbbell',
            equipmentTH: 'ดัมเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['หน้าอก'],
            sets: 3,
            reps: 12,
            calories: 8,
            icon: 'fa-dumbbell',
            instructions: [
                'นอนหงายบนม้านั่ง ถือดัมเบลเหนืออก',
                'กางแขนออกด้านข้างช้าๆ งอศอกเล็กน้อย',
                'รู้สึกตึงที่หน้าอก',
                'หุบแขนกลับมาด้านบน'
            ]
        },

        // BARBELL EXERCISES - บาร์เบล
        {
            id: 35,
            name: 'Barbell Squat',
            nameTH: 'สควอทบาร์เบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'barbell',
            equipmentTH: 'บาร์เบล',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['ต้นขา', 'ก้น', 'หลังล่าง'],
            sets: 4,
            reps: 8,
            calories: 15,
            icon: 'fa-weight-hanging',
            instructions: [
                'วางบาร์เบลบนบ่า ยืนแยกขากว้างเท่าไหล่',
                'ย่อตัวลงช้าๆ รักษาหลังตรง',
                'ลงจนต้นขาขนานพื้นหรือต่ำกว่า',
                'ดันตัวขึ้นใช้แรงจากขา'
            ]
        },
        {
            id: 36,
            name: 'Barbell Deadlift',
            nameTH: 'เดดลิฟท์บาร์เบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'barbell',
            equipmentTH: 'บาร์เบล',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['หลัง', 'ก้น', 'ต้นขา'],
            sets: 4,
            reps: 6,
            calories: 18,
            icon: 'fa-weight-hanging',
            instructions: [
                'ยืนหน้าบาร์เบล เท้ากว้างเท่าสะโพก',
                'ย่อตัวลงจับบาร์ รักษาหลังตรง',
                'ยืนขึ้นตรง บาร์ชิดลำตัว',
                'ลดลงควบคุม ไม่ปล่อยตก'
            ]
        },
        {
            id: 37,
            name: 'Barbell Bench Press',
            nameTH: 'เบนช์เพรสบาร์เบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'barbell',
            equipmentTH: 'บาร์เบล',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['หน้าอก', 'ไตรเซ็ป', 'ไหล่หน้า'],
            sets: 4,
            reps: 8,
            calories: 12,
            icon: 'fa-weight-hanging',
            instructions: [
                'นอนหงายบนม้านั่ง จับบาร์กว้างกว่าไหล่',
                'ลดบาร์ลงมาที่หน้าอก',
                'ดันบาร์ขึ้นเหยียดแขน',
                'ควบคุมการเคลื่อนไหวตลอด'
            ]
        },
        {
            id: 38,
            name: 'Barbell Row',
            nameTH: 'โรว์บาร์เบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'barbell',
            equipmentTH: 'บาร์เบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['หลัง', 'ไบเซ็ป'],
            sets: 4,
            reps: 10,
            calories: 12,
            icon: 'fa-weight-hanging',
            instructions: [
                'ยืนจับบาร์ ย่อตัวไปข้างหน้า 45 องศา',
                'ปล่อยบาร์ลงตรง',
                'ดึงบาร์ขึ้นมาที่หน้าท้อง',
                'บีบหลัง แล้วลดลงช้าๆ'
            ]
        },
        {
            id: 39,
            name: 'Barbell Overhead Press',
            nameTH: 'โอเวอร์เฮดเพรสบาร์เบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'barbell',
            equipmentTH: 'บาร์เบล',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['ไหล่', 'ไตรเซ็ป'],
            sets: 4,
            reps: 8,
            calories: 10,
            icon: 'fa-weight-hanging',
            instructions: [
                'ยืนตรง จับบาร์ที่ระดับไหล่',
                'ดันบาร์ขึ้นตรงเหนือหัว',
                'เหยียดแขนตรง',
                'ลดลงมาที่ไหล่ควบคุม'
            ]
        },
        {
            id: 40,
            name: 'Barbell Curl',
            nameTH: 'เคิร์ลบาร์เบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'barbell',
            equipmentTH: 'บาร์เบล',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ไบเซ็ป'],
            sets: 3,
            reps: 12,
            calories: 6,
            icon: 'fa-weight-hanging',
            instructions: [
                'ยืนตรง จับบาร์กว้างเท่าไหล่ ฝ่ามือหันขึ้น',
                'งอข้อศอก ยกบาร์ขึ้น',
                'เกร็งไบเซ็ปที่จุดสูงสุด',
                'ลดลงช้าๆ'
            ]
        },

        // KETTLEBELL EXERCISES - เคตเทิลเบล
        {
            id: 41,
            name: 'Kettlebell Swing',
            nameTH: 'สวิงเคตเทิลเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'kettlebell',
            equipmentTH: 'เคตเทิลเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ก้น', 'ต้นขา', 'หลัง', 'ไหล่'],
            sets: 3,
            reps: 15,
            calories: 15,
            icon: 'fa-bowling-ball',
            instructions: [
                'ยืนแยกขา จับเคตเทิลเบลสองมือ',
                'แกว่งลงระหว่างขา งอสะโพก',
                'ดันสะโพกไปข้างหน้า แกว่งขึ้นระดับอก',
                'ควบคุมการแกว่งลงมา'
            ]
        },
        {
            id: 42,
            name: 'Kettlebell Goblet Squat',
            nameTH: 'ก็อบเล็ตสควอทเคตเทิลเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'kettlebell',
            equipmentTH: 'เคตเทิลเบล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ต้นขา', 'ก้น'],
            sets: 3,
            reps: 12,
            calories: 12,
            icon: 'fa-bowling-ball',
            instructions: [
                'ถือเคตเทิลเบลที่หน้าอก',
                'ย่อตัวลงจนต้นขาขนานพื้น',
                'รักษาหลังตรง หน้าอกยกสูง',
                'ดันตัวขึ้นกลับท่าเริ่มต้น'
            ]
        },
        {
            id: 43,
            name: 'Kettlebell Clean & Press',
            nameTH: 'คลีนแอนด์เพรสเคตเทิลเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'kettlebell',
            equipmentTH: 'เคตเทิลเบล',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['ไหล่', 'หลัง', 'ขา'],
            sets: 3,
            reps: 8,
            calories: 14,
            icon: 'fa-bowling-ball',
            instructions: [
                'จับเคตเทิลเบล ดึงขึ้นมาที่ไหล่ (Clean)',
                'หมุนมือให้หลังมือหันออก',
                'ดันขึ้นเหนือหัว (Press)',
                'กลับลงมาที่ไหล่ แล้วลงพื้น'
            ]
        },
        {
            id: 44,
            name: 'Kettlebell Turkish Get Up',
            nameTH: 'เตอร์กิชเก็ตอัพเคตเทิลเบล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'kettlebell',
            equipmentTH: 'เคตเทิลเบล',
            difficulty: 'hard',
            difficultyTH: 'ยาก',
            muscles: ['ทั้งตัว', 'แกนกลาง', 'ไหล่'],
            sets: 3,
            reps: 5,
            calories: 12,
            icon: 'fa-bowling-ball',
            instructions: [
                'นอนหงาย ถือเคตเทิลเบลยกตรงเหนืออก',
                'ลุกขึ้นทีละขั้น รักษาแขนเหยียดตรง',
                'ลุกขึ้นยืนตรง',
                'กลับลงนอนทีละขั้น'
            ]
        },

        // RESISTANCE BAND EXERCISES - ยางยืด
        {
            id: 45,
            name: 'Band Pull Apart',
            nameTH: 'ดึงยางออก',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'band',
            equipmentTH: 'ยางยืด',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['หลัง', 'ไหล่หลัง'],
            sets: 3,
            reps: 15,
            calories: 4,
            icon: 'fa-grip-lines',
            instructions: [
                'ถือยางยืดหน้าอก แขนเหยียดตรง',
                'ดึงยางออกไปด้านข้างจนแตะอก',
                'บีบสะบัก ค้างไว้',
                'กลับท่าเริ่มต้นช้าๆ'
            ]
        },
        {
            id: 46,
            name: 'Band Bicep Curl',
            nameTH: 'เคิร์ลยางยืด',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'band',
            equipmentTH: 'ยางยืด',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ไบเซ็ป'],
            sets: 3,
            reps: 15,
            calories: 4,
            icon: 'fa-grip-lines',
            instructions: [
                'เหยียบยางยืด ถือปลายสองข้าง',
                'งอข้อศอก ดึงขึ้นมาที่ไหล่',
                'เกร็งไบเซ็ป',
                'ลดลงช้าๆ'
            ]
        },
        {
            id: 47,
            name: 'Band Squat',
            nameTH: 'สควอทยางยืด',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'band',
            equipmentTH: 'ยางยืด',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ต้นขา', 'ก้น'],
            sets: 3,
            reps: 15,
            calories: 10,
            icon: 'fa-grip-lines',
            instructions: [
                'เหยียบกลางยาง ถือปลายที่ไหล่',
                'ย่อตัวลงทำสควอท',
                'ยางจะให้แรงต้านตอนยืนขึ้น',
                'ดันตัวขึ้นกลับท่าเริ่มต้น'
            ]
        },
        {
            id: 48,
            name: 'Band Lat Pulldown',
            nameTH: 'แลทพูลดาวน์ยางยืด',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'band',
            equipmentTH: 'ยางยืด',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['หลัง', 'ไบเซ็ป'],
            sets: 3,
            reps: 12,
            calories: 8,
            icon: 'fa-grip-lines',
            instructions: [
                'คล้องยางกับจุดสูง ถือสองมือ',
                'นั่งหรือคุกเข่า',
                'ดึงยางลงมาที่อก',
                'บีบหลัง แล้วปล่อยขึ้นช้าๆ'
            ]
        },
        {
            id: 49,
            name: 'Band Face Pull',
            nameTH: 'เฟซพูลยางยืด',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'band',
            equipmentTH: 'ยางยืด',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ไหล่หลัง', 'หลังบน'],
            sets: 3,
            reps: 15,
            calories: 5,
            icon: 'fa-grip-lines',
            instructions: [
                'คล้องยางกับจุดสูงระดับหน้า',
                'ถือสองมือ ยืนถอยหลัง',
                'ดึงยางเข้าหาหน้า กางศอกออก',
                'กลับท่าเริ่มต้นช้าๆ'
            ]
        },
        {
            id: 50,
            name: 'Band Glute Bridge',
            nameTH: 'บริดจ์ก้นยางยืด',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'band',
            equipmentTH: 'ยางยืด',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ก้น', 'ต้นขา'],
            sets: 3,
            reps: 15,
            calories: 6,
            icon: 'fa-grip-lines',
            instructions: [
                'รัดยางรอบต้นขาเหนือเข่า',
                'นอนหงาย งอเข่า เท้าแตะพื้น',
                'ยกสะโพกขึ้น กางเข่าต้านยาง',
                'ลดลงช้าๆ'
            ]
        },

        // CABLE MACHINE EXERCISES - เคเบิ้ล
        {
            id: 51,
            name: 'Cable Fly',
            nameTH: 'ฟลายเคเบิ้ล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'cable',
            equipmentTH: 'เคเบิ้ล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['หน้าอก'],
            sets: 3,
            reps: 12,
            calories: 8,
            icon: 'fa-arrows-left-right',
            instructions: [
                'ยืนตรงกลางเครื่องเคเบิ้ล',
                'จับด้ามทั้งสองข้าง แขนกางออก',
                'ดึงมือเข้าหากันตรงหน้าอก',
                'กลับออกด้านข้างช้าๆ'
            ]
        },
        {
            id: 52,
            name: 'Cable Tricep Pushdown',
            nameTH: 'พุชดาวน์ไตรเซ็ปเคเบิ้ล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'cable',
            equipmentTH: 'เคเบิ้ล',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ไตรเซ็ป'],
            sets: 3,
            reps: 12,
            calories: 5,
            icon: 'fa-arrows-left-right',
            instructions: [
                'จับด้ามเคเบิ้ลด้านบน',
                'งอศอก 90 องศา ศอกแนบลำตัว',
                'ดันลงจนแขนเหยียดตรง',
                'กลับขึ้นช้าๆ'
            ]
        },
        {
            id: 53,
            name: 'Cable Row',
            nameTH: 'โรว์เคเบิ้ล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'cable',
            equipmentTH: 'เคเบิ้ล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['หลัง', 'ไบเซ็ป'],
            sets: 3,
            reps: 12,
            calories: 10,
            icon: 'fa-arrows-left-right',
            instructions: [
                'นั่งบนเครื่อง เท้ายันที่พัก',
                'จับด้ามเคเบิ้ล เหยียดแขน',
                'ดึงเข้ามาที่หน้าท้อง บีบหลัง',
                'ปล่อยกลับไปช้าๆ'
            ]
        },
        {
            id: 54,
            name: 'Cable Lateral Raise',
            nameTH: 'ยกข้างเคเบิ้ล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'cable',
            equipmentTH: 'เคเบิ้ล',
            difficulty: 'easy',
            difficultyTH: 'ง่าย',
            muscles: ['ไหล่ข้าง'],
            sets: 3,
            reps: 12,
            calories: 5,
            icon: 'fa-arrows-left-right',
            instructions: [
                'ยืนข้างเครื่อง จับด้ามมือไกล',
                'แขนเหยียดลงข้างลำตัว',
                'ยกแขนขึ้นด้านข้างจนขนานพื้น',
                'ลดลงช้าๆ'
            ]
        },
        {
            id: 55,
            name: 'Cable Crunch',
            nameTH: 'ครันช์เคเบิ้ล',
            category: 'equipment',
            categoryTH: 'อุปกรณ์',
            equipment: 'cable',
            equipmentTH: 'เคเบิ้ล',
            difficulty: 'medium',
            difficultyTH: 'ปานกลาง',
            muscles: ['ท้อง'],
            sets: 3,
            reps: 15,
            calories: 6,
            icon: 'fa-arrows-left-right',
            instructions: [
                'คุกเข่าหน้าเครื่องเคเบิ้ล',
                'จับเชือกด้านบนไว้หลังหัว',
                'งอตัวลง เกร็งหน้าท้อง',
                'กลับขึ้นช้าๆ'
            ]
        }
    ],

    // Get all exercises
    getAll() {
        return this.exercises;
    },

    // Get by category
    getByCategory(category) {
        if (category === 'all') return this.exercises;
        return this.exercises.filter(e => e.category === category);
    },

    // Get by ID
    getById(id) {
        return this.exercises.find(e => e.id === id);
    },

    // Search exercises
    search(query) {
        const lowerQuery = query.toLowerCase();
        return this.exercises.filter(e =>
            e.name.toLowerCase().includes(lowerQuery) ||
            e.nameTH.includes(query) ||
            e.categoryTH.includes(query)
        );
    },

    // Get random exercises for category
    getRandom(category, count = 5) {
        let exercises = category === 'all' ? this.exercises : this.getByCategory(category);
        exercises = [...exercises].sort(() => Math.random() - 0.5);
        return exercises.slice(0, count);
    },

    // Get by equipment type
    getByEquipment(equipmentType) {
        if (equipmentType === 'all') {
            return this.exercises.filter(e => e.equipment);
        }
        return this.exercises.filter(e => e.equipment === equipmentType);
    },

    // Get all equipment types
    getEquipmentTypes() {
        return [
            { id: 'all', name: 'ทั้งหมด', icon: 'fa-dumbbell' },
            { id: 'dumbbell', name: 'ดัมเบล', icon: 'fa-dumbbell' },
            { id: 'barbell', name: 'บาร์เบล', icon: 'fa-weight-hanging' },
            { id: 'kettlebell', name: 'เคตเทิลเบล', icon: 'fa-bowling-ball' },
            { id: 'band', name: 'ยางยืด', icon: 'fa-ruler-horizontal' },
            { id: 'cable', name: 'เคเบิ้ล', icon: 'fa-link' }
        ];
    }
};

// Render exercises to grid
function renderExercises(exercises) {
    const grid = document.getElementById('exercisesGrid');
    if (!grid) return;

    if (exercises.length === 0) {
        grid.innerHTML = '<p class="no-plans" style="grid-column: 1/-1;">ไม่พบท่าออกกำลังกาย</p>';
        return;
    }

    grid.innerHTML = exercises.map(ex => {
        // Equipment badge for equipment exercises
        let equipmentBadge = '';
        if (ex.equipment) {
            const equipmentIcons = {
                'dumbbell': 'fa-dumbbell',
                'barbell': 'fa-weight-hanging',
                'kettlebell': 'fa-bowling-ball',
                'band': 'fa-ruler-horizontal',
                'cable': 'fa-link'
            };
            equipmentBadge = `
                <span class="equipment-badge ${ex.equipment}">
                    <i class="fas ${equipmentIcons[ex.equipment] || 'fa-dumbbell'}"></i>
                    ${ex.equipmentTH}
                </span>
            `;
        }

        return `
            <div class="exercise-card ripple" onclick="showExerciseDetail(${ex.id})">
                <div class="exercise-image">
                    <i class="fas ${ex.icon}"></i>
                </div>
                <div class="exercise-info">
                    <h4>${ex.nameTH}</h4>
                    <p>${ex.muscles.join(', ')}</p>
                    <div class="exercise-meta">
                        ${equipmentBadge || `<span>${ex.categoryTH}</span>`}
                        <span class="difficulty-${ex.difficulty}">${ex.difficultyTH}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Show exercise detail modal
function showExerciseDetail(id) {
    const exercise = ExercisesDB.getById(id);
    if (!exercise) return;

    const detail = document.getElementById('exerciseDetail');
    detail.innerHTML = `
        <div class="exercise-detail-image">
            <i class="fas ${exercise.icon}"></i>
        </div>
        <h2>${exercise.nameTH}</h2>
        <p class="exercise-detail-category">${exercise.categoryTH} • ${exercise.difficultyTH}</p>
        
        <div class="exercise-detail-instructions">
            <h4>วิธีทำ</h4>
            <ol>
                ${exercise.instructions.map(i => `<li>${i}</li>`).join('')}
            </ol>
        </div>
        
        <div class="exercise-detail-meta">
            <div>
                <span>${exercise.sets}</span>
                <label>เซ็ต</label>
            </div>
            <div>
                <span>${exercise.duration ? exercise.duration + 's' : exercise.reps}</span>
                <label>${exercise.duration ? 'วินาที' : 'ครั้ง'}</label>
            </div>
            <div>
                <span>${exercise.calories * exercise.sets}</span>
                <label>แคลอรี่</label>
            </div>
        </div>
    `;

    openModal('exerciseModal');
}

// Filter exercises
let currentEquipmentFilter = 'all';

function initExerciseFilters() {
    const searchInput = document.getElementById('exerciseSearch');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const searchCard = document.querySelector('.search-card');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            if (query) {
                renderExercises(ExercisesDB.search(query));
            } else {
                const activeFilter = document.querySelector('.filter-tab.active');
                const category = activeFilter ? activeFilter.dataset.filter : 'all';
                if (category === 'equipment') {
                    renderExercises(ExercisesDB.getByEquipment(currentEquipmentFilter));
                } else {
                    renderExercises(ExercisesDB.getByCategory(category));
                }
            }
        });
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.dataset.filter;

            // Show/hide equipment sub-filters
            let equipmentFilterDiv = document.getElementById('equipmentSubFilter');

            if (category === 'equipment') {
                // Create equipment sub-filter if not exists
                if (!equipmentFilterDiv && searchCard) {
                    equipmentFilterDiv = document.createElement('div');
                    equipmentFilterDiv.id = 'equipmentSubFilter';
                    equipmentFilterDiv.className = 'equipment-filter slide-up';

                    const types = ExercisesDB.getEquipmentTypes();
                    equipmentFilterDiv.innerHTML = types.map(type => `
                        <button class="equipment-filter-btn ${type.id === currentEquipmentFilter ? 'active' : ''}" 
                                data-equipment="${type.id}">
                            <i class="fas ${type.icon}"></i>
                            ${type.name}
                        </button>
                    `).join('');

                    searchCard.appendChild(equipmentFilterDiv);

                    // Add click handlers
                    equipmentFilterDiv.querySelectorAll('.equipment-filter-btn').forEach(btn => {
                        btn.addEventListener('click', () => {
                            equipmentFilterDiv.querySelectorAll('.equipment-filter-btn').forEach(b =>
                                b.classList.remove('active'));
                            btn.classList.add('active');
                            currentEquipmentFilter = btn.dataset.equipment;
                            renderExercises(ExercisesDB.getByEquipment(currentEquipmentFilter));
                        });
                    });
                } else if (equipmentFilterDiv) {
                    equipmentFilterDiv.style.display = 'flex';
                }

                renderExercises(ExercisesDB.getByEquipment(currentEquipmentFilter));
            } else {
                // Hide equipment sub-filter
                if (equipmentFilterDiv) {
                    equipmentFilterDiv.style.display = 'none';
                }
                renderExercises(ExercisesDB.getByCategory(category));
            }

            // Clear search
            if (searchInput) searchInput.value = '';
        });
    });
}
