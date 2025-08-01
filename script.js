// Mobile Menu
const mobileMenu = document.getElementById('mobile-menu');
const navbar = document.querySelector('#navbar ul'); // Alterado para selecionar diretamente a UL

mobileMenu.addEventListener('click', () => {
    navbar.classList.toggle('active');
    // Alternar entre ícone de menu e X
    mobileMenu.innerHTML = navbar.classList.contains('active') ? 
        '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Fechar menu ao clicar em um link
document.querySelectorAll('#navbar ul li a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        mobileMenu.innerHTML = '<i class="fas fa-bars"></i>';
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const backToTop = document.getElementById('back-to-top');
    
    // Mostrar/ocultar o botão ao rolar
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });
    
    // Adicionar função de clique para voltar ao topo
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

(function(){
    emailjs.init("F55VGS2_54MMBBuhT"); // Substitua pelo seu User ID
})();

// Seletor do formulário
const contactForm = document.getElementById('form-group');

// Envio do formulário
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Envia o formulário usando EmailJS
    emailjs.sendForm("service_685ndrd", "template_fnhx4ik", contactForm)
        .then(function(response) {
            alert("Obrigado! Sua mensagem foi enviada com sucesso.");
            contactForm.reset(); // Limpa o formulário
        }, function(error) {
            console.error("Erro ao enviar:", error); // Logar o erro no console
            alert("Houve um erro ao enviar sua mensagem. Tente novamente.");
        });
});

// Alternando a visibilidade do menu de hambúrguer
const mobileMenuButton = document.getElementById('mobile-menu-button');

mobileMenuButton.addEventListener('click', function() {
    const isOpen = mobileMenu.classList.contains('hidden');
    if (isOpen) {
        mobileMenu.classList.remove('hidden');
        mobileMenuButton.setAttribute('aria-expanded', 'true');
    } else {
        mobileMenu.classList.add('hidden');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
    }
});



