/* close banner */
document.getElementById("closeBanner").onclick=()=>{
 document.getElementById("welcomeBanner").style.display="none";
 document.body.style.paddingTop="0";
};

menu.onclick=()=>nav.classList.toggle("show");

window.addEventListener("scroll",()=>{
header.classList.toggle("shadow",window.scrollY>20);

const h=document.documentElement;
const scrolled=(h.scrollTop)/(h.scrollHeight-h.clientHeight)*100;
document.getElementById("progress").style.width=scrolled+"%";
});

const observer=new IntersectionObserver(entries=>{
entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show");});
});
document.querySelectorAll(".section,.hero").forEach(el=>{
el.classList.add("reveal");observer.observe(el);
});

// appointment form message
appointmentForm.onsubmit=e=>{
e.preventDefault();
bookMsg.textContent="✔ Appointment request received. We will contact you shortly.";
bookMsg.style.color="#059669";
appointmentForm.reset();
};

// contact form message
contactForm.onsubmit=e=>{
e.preventDefault();
contactMsg.textContent="✔ Message sent successfully. Our team will respond soon.";
contactMsg.style.color="#0284c7";
contactForm.reset();
};
