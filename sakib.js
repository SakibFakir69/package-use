



document.addEventListener("DOMContentLoaded", (event) => {


    gsap.registerPlugin(Draggable, Flip, MotionPathHelper, MotionPathPlugin, MorphSVGPlugin, Observer, ScrambleTextPlugin, ScrollTrigger, ScrollSmoother, ScrollToPlugin, SplitText, TextPlugin, SlowMo)
    // gsap code here!


    // meeting

    const taskDAY = [
        { "id": 1, "title": "Task 1", "date": "2025-09-07", "description": "Description for Task 1" },
        { "id": 2, "title": "Task 2", "date": "2025-09-08", "description": "Description for Task 2" },
        { "id": 3, "title": "Task 3", "date": "2025-09-09", "description": "Description for Task 3" },
        { "id": 4, "title": "Task 4", "date": "2025-09-10", "description": "Description for Task 4" },
        { "id": 5, "title": "Task 5", "date": "2025-09-11", "description": "Description for Task 5" },
        { "id": 6, "title": "Task 6", "date": "2025-09-12", "description": "Description for Task 6" },
        { "id": 7, "title": "Task 7", "date": "2025-09-13", "description": "Description for Task 7" },
        { "id": 8, "title": "Task 8", "date": "2025-09-14", "description": "Description for Task 8" },
        { "id": 9, "title": "Task 9", "date": "2025-09-15", "description": "Description for Task 9" },
        { "id": 10, "title": "Task 10", "date": "2025-09-16", "description": "Description for Task 10" }
    ];





    // calender
    const calendarEl = document.getElementById('calendar')

    const calendar = new FullCalendar.Calendar(calendarEl, {

        // initails , event  , view 




        initialView: 'dayGridMonth',
        // 

        events: taskDAY.map((item) => ({
            date: item.date,
            description: item.description,
            title: item.title

        })),
        editable: true,

        dateClick: function (info) {
            alert("date click");
            console.log(info.event?._def?.extendedProps.
                description, " this is event")
        }


        ,
        eventDidMount: (info) => {

            // here we  can manuplaute calander


            const desc = info.event.extendedProps.description;

            if (desc) {
                const div = document.createElement('div');
                div.innerText = desc;
                div.style.fontSize = '0.7em';
                div.style.color = '#555';
                info.el.appendChild(div); // append inside the event box
            }
        }



    })










    calendar.render();


    // calander 
    calendar.on("dateClick", function (info) {
        alert(info.ScrollToPlugin)
    })




    // section 
    const section = document.getElementById("section");



    // gsap

    gsap.to("#section", {

        scale: 0.8,




        ease: "elastic",
        scrollTrigger: {
            trigger: "#section",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            markers: true
        }
    })


    // img
    gsap.to("#img", {
        duration: 10,
        delay: 0.5,
        scale: 1.4,
        zoom: 4,
        ease: "none",
        scrollTrigger: {
            trigger: "#img",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5
        }
    });

    // text 
    let text = SplitText.create("#text", { type: "words" })
    gsap.from(text.chars, {
        duration: 1,
        y: 100,       // animate from 100px below
        autoAlpha: 0, // fade in from opacity: 0 and visibility: hidden
        stagger: 0.05 // 0.05 seconds between each
    })


    gsap.fromTo("#text", {
        color: "red",
        scale: 1.3,
        fontSize: "10",
        duration: 4,
        delay: 1.3,

        scrollTrigger: {
            trigger: "#text",
            start: "top center",
            end: "bottom top",
            scrub: true
        }



    },
        {
            color: "red",
            scale: 1.3,
            fontSize: "10",
            duration: 4,
            delay: 1.3,

            scrollTrigger: {
                trigger: "#text",
                start: "top center",
                end: "bottom top",
                scrub: true
            }


        })

    // 

    const swiper = new Swiper('.swiper', {


        autoplay: {
            delay: 3000, // time in ms (3 seconds)
            disableOnInteraction: false, // keeps autoplay even if user interacts
        },
        autoplay: {
            delay: 5000,
        },
        // Optional parameters
        direction: 'horizontal',
        loop: true,

        // If we need pagination
        pagination: {
            el: '.swiper-pagination',
        },

        // Navigation arrows
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // And if we need scrollbar
        scrollbar: {
            el: '.swiper-scrollbar',
        },

    });

    console.log(swiper);










});