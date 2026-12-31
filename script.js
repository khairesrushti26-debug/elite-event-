// ELITE Event Management — Interactive 3D & Backend Integration

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Toggle
    const menuBtn = document.querySelector(".menu-btn");
    const navMenu = document.querySelector(".navbar nav");
    if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", () => {
            navMenu.classList.toggle("mobile-open");
        });
        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => navMenu.classList.remove("mobile-open"));
        });
    }

    // 2. Smooth 3D Tilt Effect on Cards & Images
    const tiltElements = document.querySelectorAll(".tilt-3d");
    tiltElements.forEach((el) => {
        el.addEventListener("mousemove", (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        el.addEventListener("mouseleave", () => {
            el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        });
    });

    // 3. Scroll Reveal 3D Animation
    const reveals = document.querySelectorAll(".reveal-3d");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );
    reveals.forEach((el) => observer.observe(el));

    // 4. Toast Notification Helper
    const toast = document.getElementById("eliteToast");
    function showToast(message, type = "success") {
        if (!toast) return;
        toast.textContent = message;
        toast.className = `elite-toast show ${type}`;
        setTimeout(() => {
            toast.classList.remove("show");
        }, 4200);
    }

    // 5. Connect Contact Form to Python Flask Backend (/api/enquiries)
    const form = document.getElementById("eventForm");
    const submitBtn = document.getElementById("submitBtn");

    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const payload = {
                name: form.querySelector("[name='name']").value.trim(),
                email: form.querySelector("[name='email']").value.trim(),
                event_type: form.querySelector("[name='event_type']").value.trim(),
                message: form.querySelector("[name='message']").value.trim(),
            };

            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = "Sending... <span>⏳</span>";

            try {
                const res = await fetch("/api/enquiries", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });

                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.error || "Could not submit enquiry.");
                }

                showToast(data.message || "Enquiry received! Our team will contact you soon.", "success");
                form.reset();
            } catch (err) {
                showToast(err.message || "Server error. Please try again.", "error");
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }
});
