let loginform = document.querySelector('.h .login-form');

document.querySelector('#login-btn').onclick = () =>{
    loginform.classList.toggle('active');
    navbar.classList.remove('active');
}




//pet show
//select all filter buttons and filterable cards


const filterbuttons = document.querySelectorAll(".filter_buttons button");
const filterablecards = document.querySelectorAll(".filterable_cards .card");


//define the filtercards function
const filtercards = e =>{
  document.querySelector(".active").classList.remove("active");
  e.target.classList.add("active");
  

//iterate over each  filterable card
filterablecards.forEach(card => {
//add "hide" class
  card.classList.add("hide");
//check if the card  matches the selected filter or "all" is select
if(card.dataset.name === e.target.dataset.name || e.target.dataset.name === "all"){
  card.classList.remove("hide");
}

}); 


};


//console.log(filterbuttons,filterablecards);


//add click event listener to each filter button
filterbuttons.forEach(button =>button.addEventListener("click",filtercards));




 
 //Appoinment


document.getElementById('form').addEventListener('submit',function(event){
event.preventDefault();

   const service = document.getElementById('service').value;
   const date = document.getElementById('date').value;
   const time = document.getElementById('time').value;

   const confirmmsg = `Your appointment for ${service.replace('_', ' ')} on ${date} at ${time} has been scheduled.`;

 document.getElementById('confirm').textContent = confirmmsg;

});



//contact

document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let phone = document.getElementById('phone').value.trim();
    let message = document.getElementById('message').value.trim();
    let formMessage = document.getElementById('formMessage');

    // Clear previous messages
    formMessage.innerHTML = '';
    
    // Email validation regex
    let emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    // Form validation
    if (name === '' || email === '' || phone === '' || message === '') {
        formMessage.innerHTML = '<p id="error">All fields are required.</p>';
        return;
    }

    if (!emailPattern.test(email)) {
        formMessage.innerHTML = '<p id="error">Please enter a valid email address.</p>';
        return;
    }

    // If all validations pass
    formMessage.innerHTML = '<p id="success">Your message has been sent successfully!</p>';

    // Clear the form
    document.getElementById('contactForm').reset();
});


document.querySelector('.hamburger').addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('active');
    });