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