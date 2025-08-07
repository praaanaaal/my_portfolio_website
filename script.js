
const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('section');
const header = document.querySelector('header');
const profileImg = document.querySelector('.profile-image');
const skillCategories = document.querySelectorAll('.skill-category');
const contactItems = document.querySelectorAll('.contact-item a');
const socialIcons = document.querySelectorAll('.social-icon');

const debounce = (func, delay = 100) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(null, args);
        }, delay);
    };
};


navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
        });
        
      
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        link.classList.add('active');
    });
});


const handleScroll = debounce(() => {
    const scrollPosition = window.scrollY;
    
    
    if (scrollPosition > 100) {
        header.style.backgroundColor = 'rgba(2, 12, 27, 0.98)';
        header.style.padding = '1rem 0';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.backgroundColor = 'rgba(2, 12, 27, 0.9)';
        header.style.padding = '1.5rem 0';
        header.style.boxShadow = 'none';
    }
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop - 200 && scrollPosition < sectionTop + sectionHeight - 200) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});


profileImg.addEventListener('mouseenter', () => {
    profileImg.style.transform = 'scale(1.05)';
    profileImg.style.boxShadow = '0 0 50px rgba(100, 255, 218, 0.5)';
});

profileImg.addEventListener('mouseleave', () => {
    profileImg.style.transform = 'scale(1)';
    profileImg.style.boxShadow = '0 0 30px rgba(100, 255, 218, 0.3)';
});


skillCategories.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
        card.style.borderColor = '#64ffda';
        card.style.boxShadow = '0 10px 30px rgba(100, 255, 218, 0.1)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.borderColor = 'rgba(100, 255, 218, 0.1)';
        card.style.boxShadow = 'none';
    });
});


contactItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.color = '#64ffda';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.color = '#e6f1ff';
    });
});


socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'translateY(-5px)';
        icon.style.background = '#64ffda';
        icon.style.color = '#020c1b';
    });
    
    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'translateY(0)';
        icon.style.background = 'rgba(100, 255, 218, 0.1)';
        icon.style.color = '#e6f1ff';
    });
});


const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
    section.classList.add('fade-in');
});


const mobileMenuToggle = () => {
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '<span></span><span></span><span></span>';
    header.appendChild(hamburger);
    
    hamburger.addEventListener('click', () => {
        document.querySelector('nav').classList.toggle('active');
        hamburger.classList.toggle('active');
    });
};


document.addEventListener('DOMContentLoaded', () => {
    
    navLinks[0].classList.add('active');
    
   
    window.addEventListener('scroll', handleScroll);
    
   
    if (window.innerWidth < 768) {
        mobileMenuToggle();
    }
});


window.addEventListener('resize', debounce(() => {
    if (window.innerWidth < 768) {
        const hamburger = document.querySelector('.hamburger');
        if (!hamburger) mobileMenuToggle();
    }
}, 200));