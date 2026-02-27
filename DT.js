// Run as soon as the page loads to bring back saved data
document.addEventListener('DOMContentLoaded', RestoreAllLists);

function AddToList(button) {
    let bubble = button.closest('.Bubble1');
    let TaskInput = bubble.querySelector('.Event');
    let TimeInput = bubble.querySelector('.time');
    let TimeToEndInput = bubble.querySelector('.time-to-end')
    
    let Task = TaskInput.value;
    let Time = TimeInput.value;
    let TOET = TimeToEndInput.value
    
    if (Task === '') return;

    // Initialize array if it doesn't exist
    if (!bubble.work) bubble.work = [];
    
    bubble.work.push({ Task1: Task, Time1: Time,TOE : TOET });

    // Save and Update UI
    SaveToLocal(bubble);
    RenderList(bubble);

    // Clear inputs
    TaskInput.value = '';
    TimeInput.value = '';
}

function RenderList(bubble) {
    let container = bubble.querySelector('.Work');
    let HTMLtoDo = '';

    // Safeguard in case bubble.work is undefined
    const list = bubble.work || [];

    list.forEach((WorkObj, Index) => {
        HTMLtoDo += `
        <div class='TDTL'>
            <p class='FontSizer'>→ ${WorkObj.Task1} from ${WorkObj.Time1} to ${WorkObj.TOE}</p>
            <button class='DBX' onclick='DeleteWork(${Index}, this)'>✔</button>
        </div>
        `;
    });
    
    container.innerHTML = HTMLtoDo;
}

function DeleteWork(Index, button) {
    let bubble = button.closest('.Bubble1');
    bubble.work.splice(Index, 1);
    SaveToLocal(bubble);
    RenderList(bubble);
}

// --- STORAGE HELPERS ---

function SaveToLocal(bubble) {
    const category = bubble.dataset.id;
    // Turn the array into a JSON string
    const jsonString = JSON.stringify(bubble.work);
    localStorage.setItem(`UniPlanner_${category}`, jsonString);
}

function RestoreAllLists() {
    const bubbles = document.querySelectorAll('.Bubble1');
    
    bubbles.forEach(bubble => {
        const category = bubble.dataset.id;
        const savedData = localStorage.getItem(`UniPlanner_${category}`);

        if (savedData) {
            // Turn the JSON string back into a JS array
            bubble.work = JSON.parse(savedData);
            RenderList(bubble);
        } else {
            bubble.work = [];
        }
    });
}
