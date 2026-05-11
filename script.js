let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

const workoutForm = document.getElementById("workoutForm");
const workoutList = document.getElementById("workoutList");

function showWorkouts() {
    workoutList.innerHTML = "";

    workouts.forEach(function(workout, index) {
        const workoutCard = document.createElement("div");
        workoutCard.className = "workout-card";

        workoutCard.innerHTML = `
            <h3>${workout.exercise}</h3>
            <p>Sets: ${workout.sets}</p>
            <p>Reps: ${workout.reps}</p>
            <p>Weight: ${workout.weight}kg</p>
            <p>Date: ${workout.date}</p>
            <button class="delete-btn" onclick="deleteWorkout(${index})">Delete</button>
        `;

        workoutList.appendChild(workoutCard);
    });
}

workoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const workout = {
        exercise: document.getElementById("exercise").value,
        sets: document.getElementById("sets").value,
        reps: document.getElementById("reps").value,
        weight: document.getElementById("weight").value,
        date: document.getElementById("date").value
    };

    workouts.push(workout);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    workoutForm.reset();

    showWorkouts();
});

function deleteWorkout(index) {
    workouts.splice(index, 1);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    showWorkouts();
}

showWorkouts();