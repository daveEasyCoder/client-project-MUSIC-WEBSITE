   
    gsap.registerPlugin(ScrollTrigger);

    //lenis smooth scrolling
    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });


gsap.ticker.lagSmoothing(0);
    gsap.from(".hero-text h1", {x: -100, opacity: 0, duration: 1,delay:1});
    gsap.from(".hero-text p", {x: -100, opacity: 0, duration: 1, delay: 1});
    gsap.from(".cta-btn", {y: 50, opacity: 0, duration: 1, delay: 1});

    /* CUSTOM CURSOR */
    const cursor = document.querySelector(".cursor");
   if (window.innerWidth > 500) {
      document.addEventListener('mousemove',(e) => {
        gsap.to(cursor,{
          opacity:1,
          x:e.clientX,
          y:e.clientY,
          duration: 0.6,
          ease: "power2.out",
        })
    })
   }

  //  NAVBAR
      window.addEventListener('scroll', () => {
      const navbar = document.getElementById('navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

        gsap.from("#navbar", {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power4.out"
    });

    // Stagger fade-in of the nav links
    gsap.from("#navbar .nav-links a", {
      opacity: 0,
      y: -20,
      duration: 0.8,
      delay: 0.5,
      stagger: 0.15,
      ease: "power2.out"
    });


 // Change cursor appearance when hovering over links or buttons
  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("mouseenter", () => {
      gsap.to(cursor, { scale: 0.3,opacity:0.7 });
    });
    element.addEventListener("mouseleave", () => {
      gsap.to(cursor, { scale: 1,opacity:1 });
    });
  });



  // animate for OUR SERVICE section

  gsap.from(".section-title span", {
    y: 50,
    opacity: 0,
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".services",
      start: "top 70%",
      end: "top 40%",
      scrub:true,
      toggleActions: "play none none reverse",
    }
  });

  document.querySelectorAll(".service-item").forEach((item, i) => {
    let text = item.querySelector(".service-text");
    let image = item.querySelector(".service-image");

    // alternate direction (even = image left, odd = image right)
    let imageFrom = (i % 2 === 0) ? -80 : 80; 
    let textFrom = (i % 2 === 0) ? 80 : -80;

    // Image animation
    gsap.from(image, {
      x: imageFrom,
      opacity: 0,
      scale: 0.95,          // slight zoom-in effect
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 80%",
        toggleActions: "play none none reverse",
      }
    });

    // Text animation (slight delay so it doesn’t stack)
    gsap.from(text, {
      x: textFrom,
      opacity: 0,
      scale: 0.95,
      duration: 1.2,
      delay: 0.3,           // staggered entrance
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 80%",
        toggleActions: "play none none reverse",
      }
    });
  });

  // animation for OUR INSTRUCTOR section

  
  gsap.from(".instructors-section-title span", {
    y: 50,
    opacity: 0,
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".instructors",
      start: "top 80%",
      end: "top 40%",
      scrub:true,
      toggleActions: "play none none reverse",
    }
  });

  gsap.from(".section-subtitle", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.5,
  scrollTrigger: {
    trigger: ".instructors",
    start: "top 80%",
    end: "top 40%",
    scrub: true,
    toggleActions: "play none none reverse",
  }
});

  gsap.from(".instructor-card", {
    opacity: 0,
    top: "80px",
    duration: 1,
    ease: "power3.out",
    stagger: 0.3,
    scrollTrigger: {
      trigger: ".instructor-grid",
      start: "top 80%",
      toggleActions: "play none none reverse",
    }
  });


// CONTACT US title animation
  gsap.from(".contact-us-section-title span", {
    opacity: 0,
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".contact-section",
      start: "top 95%",
      end: "top 50%",
      scrub:true,
      toggleActions: "play none none reverse",
    }
  });

// LOCATION  title animation
  gsap.from(".location-title span", {
    opacity: 0,
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".location-section",
      start: "top 95%",
      end: "top 50%",
      scrub:true,
      markers: true,
      toggleActions: "play none none reverse",
    }
  });

