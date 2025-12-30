const categoryButtons=document.querySelectorAll(".category-btn");
const workoutcards=document.querySelectorAll(".workout-card");

categoryButtons.forEach(button => {
    button.addEventListener("click",()=>{
        categoryButtons.forEach(btn=>{
            btn.classList.remove("active");
        })
        button.classList.add("active");

        const selectedCategory = button.getAttribute("data-category");
        workoutcards.forEach(card=>{
            const cardCategory = card.getAttribute("data-category");
             if (selectedCategory === "all") {
                card.style.display = "block";
            }
            else if (cardCategory === selectedCategory) {
                card.style.display = "block";
            }
            else {
                card.style.display = "none";
            }
        });

    });
});