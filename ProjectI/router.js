function page(page){
    const content=document.getElementById('content');
    let file;
    if(page=='home'){
        file='Pages/Home.html';
    }
    else if(page=='about'){
       file='Pages/About.html';
    }
    else if(page=='contact'){
        file='Pages/Contact.html';
    }
    else if(page=='services'){
        file='Pages/Services.html';
    }
    fetch(file)
    .then((res)=> res.text())
    .then((data)=>{content.innerHTML=data;})
    .catch((err)=>{content.innerHTML='<h1>Error loading page</h1>';})
}
page('home');
function Handlecontact() {
        const form = document.getElementById("contact-form");

        form.addEventListener("submit", function (e) {
          e.preventDefault();

          const name = document.getElementById("name").value;
          const email = document.getElementById("email").value;
          const message = document.getElementById("message").value;

          if (!name || !email || !message) {
            alert("Please fill all fields");
            return;
          }

          console.log("Form submitted:", { name, email, message });
          alert("Thank you for submitting");
          form.reset();
           return;
        });
      }
