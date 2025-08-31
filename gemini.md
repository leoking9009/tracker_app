# 운동관리 앱 개발 및 GitHub 배포 가이드

## 📱 프로젝트 개요
간단한 운동 기록 및 관리를 할 수 있는 웹 애플리케이션을 개발하고 GitHub Pages를 통해 배포하는 방법을 안내합니다.

## 🛠️ 기술 스택
- HTML5
- CSS3
- JavaScript (ES6+)
- Local Storage (데이터 저장)

## 📂 프로젝트 구조
```
workout-tracker/
├── index.html
├── styles.css
├── script.js
├── README.md
└── .gitignore
```

## 💻 소스 코드

### 1. index.html
```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>운동관리 앱</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>💪 운동관리 앱</h1>
        </header>
        
        <main>
            <section class="add-workout">
                <h2>운동 기록하기</h2>
                <form id="workoutForm">
                    <input type="text" id="exerciseName" placeholder="운동 종목" required>
                    <input type="number" id="duration" placeholder="시간 (분)" required>
                    <input type="number" id="calories" placeholder="칼로리" required>
                    <input type="date" id="workoutDate" required>
                    <button type="submit">기록 추가</button>
                </form>
            </section>
            
            <section class="workout-stats">
                <h2>통계</h2>
                <div class="stats-grid">
                    <div class="stat-card">
                        <h3>총 운동 횟수</h3>
                        <span id="totalWorkouts">0</span>
                    </div>
                    <div class="stat-card">
                        <h3>총 시간</h3>
                        <span id="totalDuration">0분</span>
                    </div>
                    <div class="stat-card">
                        <h3>총 칼로리</h3>
                        <span id="totalCalories">0kcal</span>
                    </div>
                </div>
            </section>
            
            <section class="workout-list">
                <h2>운동 기록</h2>
                <div id="workoutRecords"></div>
            </section>
        </main>
    </div>
    
    <script src="script.js"></script>
</body>
</html>
```

### 2. styles.css
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #333;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
}

header {
    text-align: center;
    margin-bottom: 30px;
}

header h1 {
    color: white;
    font-size: 2.5rem;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

main {
    background: white;
    border-radius: 15px;
    padding: 30px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.add-workout {
    margin-bottom: 30px;
}

.add-workout h2 {
    margin-bottom: 15px;
    color: #667eea;
}

#workoutForm {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
}

#workoutForm input {
    flex: 1;
    min-width: 150px;
    padding: 12px;
    border: 2px solid #e1e1e1;
    border-radius: 8px;
    font-size: 16px;
    transition: border-color 0.3s;
}

#workoutForm input:focus {
    outline: none;
    border-color: #667eea;
}

#workoutForm button {
    padding: 12px 24px;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.3s;
}

#workoutForm button:hover {
    background: #5a67d8;
}

.workout-stats {
    margin-bottom: 30px;
}

.workout-stats h2 {
    margin-bottom: 15px;
    color: #667eea;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
}

.stat-card {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    padding: 20px;
    border-radius: 10px;
    text-align: center;
}

.stat-card h3 {
    font-size: 14px;
    margin-bottom: 10px;
    opacity: 0.9;
}

.stat-card span {
    font-size: 24px;
    font-weight: bold;
}

.workout-list h2 {
    margin-bottom: 15px;
    color: #667eea;
}

.workout-record {
    background: #f8f9fa;
    padding: 15px;
    margin-bottom: 10px;
    border-radius: 8px;
    border-left: 4px solid #667eea;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.workout-info h3 {
    margin-bottom: 5px;
    color: #333;
}

.workout-details {
    font-size: 14px;
    color: #666;
}

.delete-btn {
    background: #e53e3e;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 5px;
    cursor: pointer;
    font-size: 12px;
}

.delete-btn:hover {
    background: #c53030;
}

@media (max-width: 768px) {
    .container {
        padding: 10px;
    }
    
    header h1 {
        font-size: 2rem;
    }
    
    main {
        padding: 20px;
    }
    
    #workoutForm {
        flex-direction: column;
    }
    
    #workoutForm input {
        min-width: 100%;
    }
}
```

### 3. script.js
```javascript
class WorkoutTracker {
    constructor() {
        this.workouts = JSON.parse(localStorage.getItem('workouts')) || [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderWorkouts();
        this.updateStats();
        this.setDefaultDate();
    }

    bindEvents() {
        document.getElementById('workoutForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addWorkout();
        });
    }

    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('workoutDate').value = today;
    }

    addWorkout() {
        const exerciseName = document.getElementById('exerciseName').value;
        const duration = parseInt(document.getElementById('duration').value);
        const calories = parseInt(document.getElementById('calories').value);
        const workoutDate = document.getElementById('workoutDate').value;

        if (!exerciseName || !duration || !calories || !workoutDate) {
            alert('모든 필드를 입력해주세요!');
            return;
        }

        const workout = {
            id: Date.now(),
            exerciseName,
            duration,
            calories,
            date: workoutDate
        };

        this.workouts.push(workout);
        this.saveToStorage();
        this.renderWorkouts();
        this.updateStats();
        this.clearForm();
    }

    deleteWorkout(id) {
        if (confirm('이 운동 기록을 삭제하시겠습니까?')) {
            this.workouts = this.workouts.filter(workout => workout.id !== id);
            this.saveToStorage();
            this.renderWorkouts();
            this.updateStats();
        }
    }

    saveToStorage() {
        localStorage.setItem('workouts', JSON.stringify(this.workouts));
    }

    renderWorkouts() {
        const container = document.getElementById('workoutRecords');
        
        if (this.workouts.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #666; font-style: italic;">아직 운동 기록이 없습니다.</p>';
            return;
        }

        const sortedWorkouts = this.workouts.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        container.innerHTML = sortedWorkouts.map(workout => `
            <div class="workout-record">
                <div class="workout-info">
                    <h3>${workout.exerciseName}</h3>
                    <div class="workout-details">
                        ${workout.date} | ${workout.duration}분 | ${workout.calories}kcal
                    </div>
                </div>
                <button class="delete-btn" onclick="tracker.deleteWorkout(${workout.id})">삭제</button>
            </div>
        `).join('');
    }

    updateStats() {
        const totalWorkouts = this.workouts.length;
        const totalDuration = this.workouts.reduce((sum, workout) => sum + workout.duration, 0);
        const totalCalories = this.workouts.reduce((sum, workout) => sum + workout.calories, 0);

        document.getElementById('totalWorkouts').textContent = totalWorkouts;
        document.getElementById('totalDuration').textContent = `${totalDuration}분`;
        document.getElementById('totalCalories').textContent = `${totalCalories}kcal`;
    }

    clearForm() {
        document.getElementById('exerciseName').value = '';
        document.getElementById('duration').value = '';
        document.getElementById('calories').value = '';
        this.setDefaultDate();
    }
}

// 앱 초기화
const tracker = new WorkoutTracker();
```

### 4. README.md
```markdown
# 💪 운동관리 앱

간단하고 직관적인 운동 기록 및 관리 웹 애플리케이션입니다.

## 🌟 주요 기능
- 운동 종목, 시간, 칼로리 기록
- 운동 통계 확인 (총 횟수, 시간, 칼로리)
- 운동 기록 조회 및 삭제
- 로컬 스토리지를 통한 데이터 저장

## 🚀 데모
[여기서 앱을 체험해보세요!](https://yourusername.github.io/workout-tracker/)

## 💻 로컬 실행 방법
1. 저장소 클론
```bash
git clone https://github.com/yourusername/workout-tracker.git
```

2. 프로젝트 디렉토리로 이동
```bash
cd workout-tracker
```

3. 브라우저에서 `index.html` 파일 열기

## 📱 사용 방법
1. 운동 종목명을 입력합니다
2. 운동 시간(분)을 입력합니다
3. 소모한 칼로리를 입력합니다
4. 운동한 날짜를 선택합니다
5. "기록 추가" 버튼을 클릭합니다

## 🛠️ 기술 스택
- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage

## 📄 라이선스
MIT License
```

### 5. .gitignore
```
# OS 파일
.DS_Store
Thumbs.db

# 에디터 파일
.vscode/
.idea/
*.swp
*.swo

# 임시 파일
*.tmp
*.bak
```

## 🚀 GitHub 배포 단계

### 1. GitHub 저장소 생성
1. GitHub에 로그인
2. "New repository" 클릭
3. 저장소 이름: `workout-tracker`
4. "Public" 선택
5. "Create repository" 클릭

### 2. 로컬에서 Git 초기화 및 업로드
```bash
# 프로젝트 디렉토리에서 실행
git init
git add .
git commit -m "Initial commit: 운동관리 앱"
git branch -M main
git remote add origin https://github.com/yourusername/workout-tracker.git
git push -u origin main
```

### 3. GitHub Pages 설정
1. GitHub 저장소 페이지에서 "Settings" 탭 클릭
2. 왼쪽 메뉴에서 "Pages" 클릭
3. Source에서 "Deploy from a branch" 선택
4. Branch에서 "main" 선택
5. "Save" 클릭
6. 몇 분 후 `https://yourusername.github.io/workout-tracker/` 주소로 접속 가능

### 4. 도메인 연결 (선택사항)
- 커스텀 도메인이 있다면 Pages 설정에서 연결 가능
- DNS 설정에서 CNAME 레코드 추가 필요

## 🔧 추가 개선 아이디어
- 운동 카테고리별 분류
- 그래프를 통한 통계 시각화
- 운동 목표 설정 기능
- 데이터 내보내기/가져오기
- PWA(Progressive Web App) 기능 추가
- 운동 타이머 기능

## 📞 문의사항
이슈나 개선사항이 있으시면 GitHub Issues를 통해 알려주세요!

---
*이 프로젝트는 학습 목적으로 제작되었습니다. 자유롭게 수정하고 사용하세요!*