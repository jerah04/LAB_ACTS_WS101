// hard code
class Workout {
    constructor(type, duration, date) {
        this.type = type;
        this.duration = duration;
        this.date = new Date(date);
    }
}

class FitnessTracker {
    constructor() {
        this.workouts = [];
    }

    addWorkout(workout) {
        this.workouts.push(workout);
    }

    findLongestWorkout() {
        return this.workouts.reduce((longest, current) => {
            return current.duration > longest.duration ? current : longest;
        }, this.workouts[0]);
    }

    groupWorkoutsByWeek() {
        const groupedWorkouts = {};
        this.workouts.forEach(workout => {
            const weekNumber = getWeekNumber(workout.date);
            if (!groupedWorkouts[weekNumber]) {
                groupedWorkouts[weekNumber] = [];
            }
            groupedWorkouts[weekNumber].push(workout);
        });
        return groupedWorkouts;
    }
}

function getWeekNumber(date) {
    const oneJan = new Date(date.getFullYear(), 0, 1);
    return Math.ceil((((date - oneJan) / 86400000) + oneJan.getDay() + 1) / 7);
}

// Simulate fetching new workout records asynchronously
function fetchWorkouts() {
    return new Promise(resolve => {
        setTimeout(() => {
            const workouts = [
                new Workout('Running', 30, '2024-09-20'),
                new Workout('Swimming', 45, '2024-09-22'),
                new Workout('Cycling', 60, '2024-09-25'),
                new Workout('Running', 40, '2024-09-27'),
            ];
            resolve(workouts);
        }, 2000);
    });
}

// Usage
const fitnessTracker = new FitnessTracker();

fetchWorkouts().then(workouts => {
    workouts.forEach(workout => fitnessTracker.addWorkout(workout));
    console.log('Longest Workout:', fitnessTracker.findLongestWorkout());
    console.log('Workouts by Week:', fitnessTracker.groupWorkoutsByWeek());
});