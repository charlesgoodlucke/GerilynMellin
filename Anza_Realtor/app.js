// ==========================================
// PROPERTY DATABASE (Mock listings)
// ==========================================
const listings = [
    {
        id: 1,
        title: "Cahuilla Crest Mountain Ranch",
        type: "Ranch",
        price: 849000,
        acreage: 20,
        address: "38950 Terwilliger Rd, Anza, CA 92539",
        beds: 4,
        baths: 3,
        sqft: 2850,
        image: "assets/listing_1.png",
        lat: 33.518,
        lng: -116.652,
        features: ["Equestrian Barn (4 Stalls)", "15 GPM High-Flow Well", "Fully Fenced Arena", "Solar Array + Battery Backups", "Panoramic Mountain Views"],
        description: "Encompassing 20 pristine acres under the shadow of Cahuilla Mountain, this modern equine ranch offers the ultimate high-desert homestead lifestyle. The custom-built 4-bedroom home features high ceilings, solar power with battery walls, and direct trail access. Perfect for horse lovers or anyone seeking space, privacy, and state-of-the-art off-grid resilience."
    },
    {
        id: 2,
        title: "Eco-Modern Desert Oasis",
        type: "Residential",
        price: 625000,
        acreage: 5,
        address: "41200 Cary Rd, Anza, CA 92539",
        beds: 3,
        baths: 2,
        sqft: 1950,
        image: "assets/listing_2.png",
        lat: 33.565,
        lng: -116.692,
        features: ["Net-Zero Solar System", "Grid Connected", "Custom Steel Framework", "Drought-Tolerant Landscaping", "High-Efficiency Well System"],
        description: "A stunning masterpiece of modern, sustainable architecture. Situated on 5 private acres in Aguanga/Anza, this architectural digest-style home is net-zero, generating its own power via a premium rooftop solar array. Large floor-to-ceiling glass windows capture dramatic desert sunsets while the premium concrete-polished floors keep the home perfectly insulated year-round."
    },
    {
        id: 3,
        title: "Scenic Equestrian Ranch Lot",
        type: "Land",
        price: 195000,
        acreage: 18.5,
        address: "Table Mountain Road, Anza, CA 92539",
        beds: 0,
        baths: 0,
        sqft: 0,
        image: "assets/listing_3.png",
        lat: 33.542,
        lng: -116.632,
        features: ["Drilled Well (8 GPM)", "Power at Property Line", "Gentle Rolling Terrain", "Cleared Building Pad", "Zoned for Agriculture/Horses"],
        description: "An incredible opportunity to build your dream estate. This 18.5-acre parcel is fully zoned for horses and agriculture, offering gentle slopes, rich soil, and unmatched privacy. The well has already been drilled and tested at 8 GPM. Power is available right at the property line, paving the way for an easy homestead build."
    },
    {
        id: 4,
        title: "High-Desert Vista Estate",
        type: "Residential",
        price: 749000,
        acreage: 10,
        address: "39400 Mitchell Rd, Anza, CA 92539",
        beds: 3,
        baths: 2.5,
        sqft: 2200,
        image: "assets/listing_1.png", // Reusing for content density
        lat: 33.535,
        lng: -116.668,
        features: ["Guest Quarters/ADU", "Shared Well Agreement", "Panoramic Vista Views", "Established Fruit Orchard", "Equestrian Trails Adjacent"],
        description: "This custom-built ranch home is perched atop a scenic rise, offering 360-degree views of the Anza Valley. Set on 10 acres, the property features a main 3-bedroom residence, a separate detached guest studio (perfect for rentals or family), and an established orchard. Fully fenced and connected to riding trails."
    },
    {
        id: 5,
        title: "Aguanga Valley Vineyard Land",
        type: "Land",
        price: 295000,
        acreage: 30,
        address: "State Route 371, Aguanga, CA 92536",
        beds: 0,
        baths: 0,
        sqft: 0,
        image: "assets/listing_3.png",
        lat: 33.498,
        lng: -116.715,
        features: ["High Capacity Well (25 GPM)", "Soil Vetted for Wine Grapes", "Highway Frontage Access", "Fully Fenced Perimeter", "Agricultural Tax Benefits"],
        description: "Perfect for the aspiring viticulturist or developer, this massive 30-acre tract sits right on the border of Temecula Wine Country. Featuring a high-flow 25 GPM agricultural well and ideal microclimate soil, this land is ready to plant. Easy access directly off Highway 371."
    }
];

// ==========================================
// DOM INITIALIZATION & STATE
// ==========================================
document.addEventListener("DOMContentLoaded", () => {

    // Header Scroll Effect
    const header = document.querySelector(".app-header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileNavPanel = document.getElementById("mobile-nav-panel");

    mobileMenuBtn.addEventListener("click", () => {
        mobileNavPanel.classList.toggle("open");
        const isOpen = mobileNavPanel.classList.contains("open");
        mobileMenuBtn.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });

    // Close mobile nav when clicking a link
    mobileNavPanel.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileNavPanel.classList.remove("open");
            mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });

    // ==========================================
    // LISTING RENDERING & FILTERING
    // ==========================================
    const grid = document.getElementById("listings-grid");

    function renderListings(filteredListings) {
        grid.innerHTML = "";

        if (filteredListings.length === 0) {
            grid.innerHTML = `
                <div class="no-listings-card" style="grid-column: 1 / -1; padding: 4rem; text-align: center; background: #fff; border-radius: 12px; border: 1px solid var(--color-border);">
                    <i class="fa-solid fa-house-chimney-crack" style="font-size: 3rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
                    <h3>No Listings Found</h3>
                    <p style="color: var(--color-text-muted);">Try adjusting your search filters to view other premium properties.</p>
                </div>
            `;
            return;
        }

        filteredListings.forEach(item => {
            const isLand = item.type === "Land";
            const card = document.createElement("div");
            card.className = "listing-card";
            card.setAttribute("data-id", item.id);

            card.innerHTML = `
                <div class="listing-img-wrap">
                    <img src="${item.image}" alt="${item.title}" class="listing-img">
                    <span class="listing-badge ${item.type.toLowerCase()}">${item.type}</span>
                </div>
                <div class="listing-content">
                    <div class="listing-price-wrap">
                        <span class="listing-price">$${item.price.toLocaleString()}</span>
                        <span class="listing-price-label">${isLand ? "Raw Land" : "Price"}</span>
                    </div>
                    <h3 class="listing-title">${item.title}</h3>
                    <p class="listing-address"><i class="fa-solid fa-map-pin"></i> ${item.address}</p>
                    <div class="listing-features">
                        <div class="feature-item"><i class="fa-solid fa-chart-area"></i> ${item.acreage} Ac</div>
                        ${!isLand ? `
                            <div class="feature-item"><i class="fa-solid fa-bed"></i> ${item.beds} Beds</div>
                            <div class="feature-item"><i class="fa-solid fa-bath"></i> ${item.baths} Baths</div>
                        ` : `
                            <div class="feature-item"><i class="fa-solid fa-faucet-drip"></i> Well Drilled</div>
                            <div class="feature-item"><i class="fa-solid fa-tree"></i> Zoned Rural</div>
                        `}
                    </div>
                    <button class="btn btn-secondary listing-card-cta" onclick="openDetails(${item.id})">View Details</button>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Initial Listing Render
    renderListings(listings);

    // Filtering Tabs for Grid Section
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterType = btn.getAttribute("data-filter");
            if (filterType === "all") {
                renderListings(listings);
            } else {
                const filtered = listings.filter(item => item.type === filterType);
                renderListings(filtered);
            }
        });
    });

    // ==========================================
    // HERO SEARCH & CATEGORIES
    // ==========================================
    let activeHeroTab = "all";
    const heroTabs = document.querySelectorAll(".search-tab");

    heroTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            heroTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            activeHeroTab = tab.getAttribute("data-type");
        });
    });

    const searchSubmitBtn = document.getElementById("search-submit");
    searchSubmitBtn.addEventListener("click", () => {
        const maxPrice = document.getElementById("search-max-price").value;
        const minAcreage = document.getElementById("search-min-acreage").value;
        const keyword = document.getElementById("search-keyword").value.toLowerCase();

        let filtered = listings;

        // Tab type filter
        if (activeHeroTab !== "all") {
            filtered = filtered.filter(item => item.type === activeHeroTab);
        }

        // Max Price filter
        if (maxPrice !== "any") {
            filtered = filtered.filter(item => item.price <= parseInt(maxPrice));
        }

        // Min Acreage filter
        if (minAcreage !== "any") {
            filtered = filtered.filter(item => item.acreage >= parseFloat(minAcreage));
        }

        // Keyword text filter
        if (keyword.trim() !== "") {
            filtered = filtered.filter(item =>
                item.title.toLowerCase().includes(keyword) ||
                item.description.toLowerCase().includes(keyword) ||
                item.features.some(f => f.toLowerCase().includes(keyword))
            );
        }

        // Render & scroll to grid
        renderListings(filtered);

        // Reset category filter highlights in the list section to match
        filterButtons.forEach(b => {
            if (b.getAttribute("data-filter") === activeHeroTab) {
                b.classList.add("active");
            } else {
                b.classList.remove("active");
            }
        });

        document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
    });

    // ==========================================
    // MORTGAGE CALCULATOR LOGIC
    // ==========================================
    const homePriceInput = document.getElementById("calc-home-price");
    const downPaymentInput = document.getElementById("calc-down-payment");
    const interestRateInput = document.getElementById("calc-interest-rate");
    const loanTermSelect = document.getElementById("calc-loan-term");

    const valHomePrice = document.getElementById("val-home-price");
    const valDownPayment = document.getElementById("val-down-payment");
    const valInterestRate = document.getElementById("val-interest-rate");
    const valLoanTerm = document.getElementById("val-loan-term");
    const calcResultPayment = document.getElementById("calc-result-payment");

    function calculateMortgage() {
        const homePrice = parseInt(homePriceInput.value);
        let downPayment = parseInt(downPaymentInput.value);

        // Ensure down payment doesn't exceed home price
        if (downPayment > homePrice) {
            downPayment = homePrice;
            downPaymentInput.value = homePrice;
        }

        // Set dynamic slider max for down payment
        downPaymentInput.max = homePrice;

        const interestRate = parseFloat(interestRateInput.value);
        const termYears = parseInt(loanTermSelect.value);

        const principal = homePrice - downPayment;
        const monthlyRate = (interestRate / 12) / 100;
        const totalPayments = termYears * 12;

        let monthlyPayment = 0;

        if (principal > 0) {
            if (monthlyRate === 0) {
                monthlyPayment = principal / totalPayments;
            } else {
                monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
            }
        }

        // UI updates
        valHomePrice.textContent = `$${homePrice.toLocaleString()}`;

        const dpPercent = Math.round((downPayment / homePrice) * 100);
        valDownPayment.textContent = `$${downPayment.toLocaleString()} (${dpPercent}%)`;

        valInterestRate.textContent = `${interestRate.toFixed(1)}%`;
        valLoanTerm.textContent = `${termYears} Years`;

        calcResultPayment.textContent = `$${monthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    homePriceInput.addEventListener("input", calculateMortgage);
    downPaymentInput.addEventListener("input", calculateMortgage);
    interestRateInput.addEventListener("input", calculateMortgage);
    loanTermSelect.addEventListener("change", calculateMortgage);

    // Run calculator initially
    calculateMortgage();

    // ==========================================
    // PROPERTY VALUATION STEP WIZARD
    // ==========================================
    const wizardNextButtons = document.querySelectorAll(".wizard-next");
    const wizardPrevButtons = document.querySelectorAll(".wizard-prev");
    const valSubmitBtn = document.getElementById("val-submit-btn");

    wizardNextButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const nextStepId = btn.getAttribute("data-next");

            // Basic step validations
            if (nextStepId === "2") {
                const address = document.getElementById("val-address").value.trim();
                const acreage = document.getElementById("val-acreage").value.trim();
                if (!address) {
                    alert("Please provide the property address.");
                    return;
                }
                if (!acreage || parseFloat(acreage) <= 0) {
                    alert("Please specify a valid property acreage.");
                    return;
                }
            } else if (nextStepId === "3") {
                // Step 2 features (Optional, but checks logic)
            }

            goToStep(nextStepId);
        });
    });

    wizardPrevButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const prevStepId = btn.getAttribute("data-prev");
            goToStep(prevStepId);
        });
    });

    function goToStep(stepNum) {
        // Hide all panels
        document.querySelectorAll(".wizard-panel").forEach(p => p.classList.remove("active"));
        // Show target panel
        document.getElementById(`w-panel-${stepNum}`).classList.add("active");

        // Progress steps highlight
        document.querySelectorAll(".progress-step").forEach((p, idx) => {
            const pNum = idx + 1;
            if (pNum < stepNum) {
                p.classList.add("completed");
                p.classList.remove("active");
            } else if (pNum === parseInt(stepNum)) {
                p.classList.add("active");
                p.classList.remove("completed");
            } else {
                p.classList.remove("active", "completed");
            }
        });

        // Progress line highlights
        document.querySelectorAll(".progress-line").forEach((l, idx) => {
            if (idx + 1 < stepNum) {
                l.classList.add("active");
            } else {
                l.classList.remove("active");
            }
        });
    }

    valSubmitBtn.addEventListener("click", () => {
        const name = document.getElementById("val-name").value.trim();
        const email = document.getElementById("val-email").value.trim();
        const phone = document.getElementById("val-phone").value.trim();

        if (!name || !email || !phone) {
            alert("Please complete all contact details to receive your report.");
            return;
        }

        // Submitting state animation
        valSubmitBtn.disabled = true;
        valSubmitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';

        setTimeout(() => {
            const wizardCard = document.querySelector(".val-wizard-card");
            wizardCard.innerHTML = `
                <div class="text-center" style="animation: fadeIn 0.5s ease-out; padding: 2rem 0;">
                    <span style="font-size: 4.5rem; color: var(--color-success); margin-bottom: 1.5rem; display: inline-block;">
                        <i class="fa-regular fa-circle-check"></i>
                    </span>
                    <h3 style="font-family: var(--font-heading); font-size: 2rem; margin-bottom: 0.75rem;">Analysis Request Received!</h3>
                    <p style="color: var(--color-text-muted); max-width: 500px; margin: 0 auto 2rem; font-size: 1rem;">
                        Hi ${name}, our property assessment wizard has queued your valuation. Gerilyn B Mellin will review details for <strong>${document.getElementById("val-address").value}</strong> and send your custom CMA report within 24 hours.
                    </p>
                    <button class="btn btn-primary" onclick="window.location.reload()">Request Another Valuation</button>
                </div>
            `;
        }, 1800);
    });

    // ==========================================
    // INTERACTIVE MAP & GUIDE
    // ==========================================
    const mapCenter = [33.5500, -116.6719]; // Center on Anza, CA
    const map = L.map("local-guide-map", {
        scrollWheelZoom: false
    }).setView(mapCenter, 11);

    // Warm, light map theme Voyager
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 20
    }).addTo(map);

    // Dynamic guide information container
    const guideBox = document.getElementById("map-info-box");

    // Community hotspots database
    const spots = [
        {
            title: "Anza Town Center",
            desc: "The hub of the valley featuring local stores, restaurants, veterinary clinics, and the CGS Real Estate office.",
            lat: 33.556,
            lng: -116.674,
            type: "Town Hub"
        },
        {
            title: "Cahuilla Mountain Trail",
            desc: "A gorgeous local hiking trail offering scenic panoramic lookouts of the valley and lush chaparral plant species.",
            lat: 33.585,
            lng: -116.711,
            type: "Nature Trails"
        },
        {
            title: "Hawk's Ridge Winery",
            desc: "One of Anza's neighboring boutique vineyards. Highlights the microclimates of high-altitude agricultural farming.",
            lat: 33.492,
            lng: -116.735,
            type: "Winery & Vineyard"
        },
        {
            title: "Anza Valley Horse Arena",
            desc: "Community arena hosting local rodeos, barrel races, and equine training. Proves Anza is a true equestrian community.",
            lat: 33.541,
            lng: -116.680,
            type: "Equestrian Center"
        }
    ];

    // Build Custom Icons
    const locationIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `<div style="background-color: var(--color-primary); width: 14px; height: 14px; border-radius: 50%; border: 3px solid #FFF; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
    });

    const listingIcon = L.divIcon({
        className: 'custom-listing-marker',
        html: `<div style="background-color: var(--color-secondary); width: 18px; height: 18px; border-radius: 50%; border: 3px solid var(--color-accent); box-shadow: 0 2px 8px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; color:#FFF; font-size: 8px;"><i class="fa-solid fa-house"></i></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
    });

    // Plot Community Spots
    spots.forEach(spot => {
        const marker = L.marker([spot.lat, spot.lng], { icon: locationIcon }).addTo(map);

        const popupContent = `
            <div class="custom-popup-content">
                <h4>${spot.title}</h4>
                <p><strong>${spot.type}</strong></p>
                <p>${spot.desc}</p>
            </div>
        `;

        marker.bindPopup(popupContent, { className: "custom-map-popup" });

        // Hover listeners for sidebar updating
        marker.on("mouseover", () => {
            guideBox.innerHTML = `
                <span class="section-subtitle" style="margin-bottom:0.25rem;">${spot.type}</span>
                <h3>${spot.title}</h3>
                <p style="margin-top:0.5rem; font-size: 0.9rem;">${spot.desc}</p>
            `;
            marker.openPopup();
        });
    });

    // Plot Property Listings
    listings.forEach(listing => {
        const marker = L.marker([listing.lat, listing.lng], { icon: listingIcon }).addTo(map);

        const popupContent = `
            <div class="custom-popup-content">
                <h4 style="color:var(--color-primary);">${listing.title}</h4>
                <p><strong>$${listing.price.toLocaleString()}</strong> | ${listing.acreage} Acres</p>
                <button class="btn btn-primary" style="padding: 0.25rem 0.75rem; font-size: 10px; margin-top: 0.5rem; border-radius: 4px;" onclick="openDetails(${listing.id})">Open Details</button>
            </div>
        `;

        marker.bindPopup(popupContent, { className: "custom-map-popup" });

        marker.on("click", () => {
            guideBox.innerHTML = `
                <span class="section-subtitle" style="margin-bottom:0.25rem;">Listing Spotlight</span>
                <h3>${listing.title}</h3>
                <p style="margin-top:0.5rem; font-size: 0.9rem;"><strong>Price:</strong> $${listing.price.toLocaleString()}<br><strong>Acreage:</strong> ${listing.acreage} Acres<br>${listing.description.substring(0, 120)}...</p>
            `;
        });
    });

    // ==========================================
    // TESTIMONIAL SLIDER
    // ==========================================
    const sliderTrack = document.getElementById("testimonial-slider-track");
    const prevBtn = document.getElementById("prev-testimonial");
    const nextBtn = document.getElementById("next-testimonial");
    const dotsContainer = document.getElementById("slider-dots-container");
    const testimonialCards = document.querySelectorAll(".testimonial-card");

    let currentSlide = 0;
    const totalSlides = testimonialCards.length;

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement("div");
        dot.className = i === 0 ? "dot active" : "dot";
        dot.addEventListener("click", () => slideTo(i));
        dotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll(".dot");

    function slideTo(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        sliderTrack.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(d => d.classList.remove("active"));
        dots[index].classList.add("active");
        currentSlide = index;
    }

    prevBtn.addEventListener("click", () => slideTo(currentSlide - 1));
    nextBtn.addEventListener("click", () => slideTo(currentSlide + 1));

    // Autoplay testimonials
    let slideTimer = setInterval(() => slideTo(currentSlide + 1), 6000);

    const sliderContainer = document.querySelector(".testimonials-slider-container");
    sliderContainer.addEventListener("mouseenter", () => clearInterval(slideTimer));
    sliderContainer.addEventListener("mouseleave", () => {
        slideTimer = setInterval(() => slideTo(currentSlide + 1), 6000);
    });

    // ==========================================
    // CALENDAR CONSULTATION SCHEDULER
    // ==========================================
    const calendarDaysGrid = document.getElementById("calendar-days-grid");
    const calendarMonthYear = document.getElementById("calendar-month-year");
    const calendarPrevMonth = document.getElementById("calendar-prev-month");
    const calendarNextMonth = document.getElementById("calendar-next-month");
    const timeSlotsContainer = document.getElementById("time-slots-container");

    const schedStep1 = document.getElementById("sched-step-1");
    const schedStep2 = document.getElementById("sched-step-2");
    const schedStepSuccess = document.getElementById("sched-step-success");

    const schedSummary = document.getElementById("sched-selection-summary");
    const schedConfirmBtn = document.getElementById("sched-confirm-btn");
    const schedBackBtn = document.getElementById("sched-back-btn");
    const schedResetBtn = document.getElementById("sched-reset-btn");

    let currentCalDate = new Date(2026, 6, 1); // July 2026
    let selectedCalDate = null;
    let selectedTimeSlot = null;

    const availableTimeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

    function renderCalendar() {
        calendarDaysGrid.innerHTML = "";

        const year = currentCalDate.getFullYear();
        const month = currentCalDate.getMonth();

        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        calendarMonthYear.textContent = `${monthNames[month]} ${year}`;

        const firstDayIndex = new Date(year, month, 1).getDay();
        const lastDay = new Date(year, month + 1, 0).getDate();

        // Blank spaces for previous month overflow
        for (let i = 0; i < firstDayIndex; i++) {
            const blank = document.createElement("div");
            calendarDaysGrid.appendChild(blank);
        }

        // Render month days
        for (let day = 1; day <= lastDay; day++) {
            const dayEl = document.createElement("div");
            dayEl.className = "calendar-day";
            dayEl.textContent = day;

            // Format check
            const dayOfWeek = new Date(year, month, day).getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6; // Sun / Sat

            if (isWeekend) {
                dayEl.classList.add("disabled");
            } else {
                // Pre-selected styling
                if (selectedCalDate && selectedCalDate.getDate() === day && selectedCalDate.getMonth() === month && selectedCalDate.getFullYear() === year) {
                    dayEl.classList.add("active");
                }

                dayEl.addEventListener("click", () => {
                    document.querySelectorAll(".calendar-day").forEach(d => d.classList.remove("active"));
                    dayEl.classList.add("active");
                    selectedCalDate = new Date(year, month, day);
                    renderTimeSlots();
                });
            }

            calendarDaysGrid.appendChild(dayEl);
        }
    }

    function renderTimeSlots() {
        timeSlotsContainer.innerHTML = "";
        if (!selectedCalDate) return;

        availableTimeSlots.forEach((slot, index) => {
            const slotEl = document.createElement("div");
            slotEl.className = "time-slot";
            slotEl.textContent = slot;

            // Simulate some unavailable slots (e.g. index 1 is booked)
            const isBooked = (selectedCalDate.getDate() % 3 === 0 && index === 1) || (selectedCalDate.getDate() % 4 === 0 && index === 3);

            if (isBooked) {
                slotEl.classList.add("disabled");
            } else {
                if (selectedTimeSlot === slot) {
                    slotEl.classList.add("active");
                }

                slotEl.addEventListener("click", () => {
                    document.querySelectorAll(".time-slot").forEach(s => s.classList.remove("active"));
                    slotEl.classList.add("active");
                    selectedTimeSlot = slot;

                    // Proceed to step 2 automatically after select time
                    setTimeout(proceedToConfirmStep, 300);
                });
            }

            timeSlotsContainer.appendChild(slotEl);
        });
    }

    function proceedToConfirmStep() {
        if (!selectedCalDate || !selectedTimeSlot) return;

        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateStr = selectedCalDate.toLocaleDateString(undefined, options);

        schedSummary.innerHTML = `
            Consultation with <strong>Gerilyn B Mellin</strong><br>
            Date: <strong>${dateStr}</strong><br>
            Time: <strong>${selectedTimeSlot}</strong>
        `;

        schedStep1.classList.add("hidden");
        schedStep2.classList.remove("hidden");
    }

    calendarPrevMonth.addEventListener("click", () => {
        currentCalDate.setMonth(currentCalDate.getMonth() - 1);
        renderCalendar();
    });

    calendarNextMonth.addEventListener("click", () => {
        currentCalDate.setMonth(currentCalDate.getMonth() + 1);
        renderCalendar();
    });

    schedBackBtn.addEventListener("click", () => {
        schedStep2.classList.add("hidden");
        schedStep1.classList.remove("hidden");
        selectedTimeSlot = null;
        renderTimeSlots();
    });

    schedConfirmBtn.addEventListener("click", () => {
        const name = document.getElementById("sched-name").value.trim();
        const email = document.getElementById("sched-email").value.trim();

        if (!name || !email) {
            alert("Please complete your name and email address to confirm booking.");
            return;
        }

        // Processing spinner
        schedConfirmBtn.disabled = true;
        schedConfirmBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Booking...';

        setTimeout(() => {
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const dateStr = selectedCalDate.toLocaleDateString(undefined, options);

            document.getElementById("sched-success-msg").innerHTML = `
                Hi ${name}, your phone consultation is confirmed for <strong>${dateStr}</strong> at <strong>${selectedTimeSlot}</strong>.<br><br>
                A calendar invitation and dial-in details have been dispatched to <strong>${email}</strong>. Gerilyn B Mellin will call you direct at the scheduled time.
            `;

            schedStep2.classList.add("hidden");
            schedStepSuccess.classList.remove("hidden");
        }, 1500);
    });

    schedResetBtn.addEventListener("click", () => {
        // Reset forms
        document.getElementById("sched-name").value = "";
        document.getElementById("sched-email").value = "";
        document.getElementById("sched-notes").value = "";
        selectedCalDate = null;
        selectedTimeSlot = null;
        schedConfirmBtn.disabled = false;
        schedConfirmBtn.textContent = "Confirm Appointment";

        schedStepSuccess.classList.add("hidden");
        schedStep1.classList.remove("hidden");

        renderCalendar();
        timeSlotsContainer.innerHTML = '<p style="font-size: 0.875rem; color: var(--color-text-light); text-align: center; grid-column: 1/-1;">Select a date to view available time slots.</p>';
    });

    // Init Calendar
    renderCalendar();
    timeSlotsContainer.innerHTML = '<p style="font-size: 0.875rem; color: var(--color-text-light); text-align: center; grid-column: 1/-1;">Select a date to view available time slots.</p>';
});

// ==========================================
// DETAILS MODAL ROUTINES
// ==========================================
const detailsModal = document.getElementById("details-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalContent = document.getElementById("modal-content");

function openDetails(listingId) {
    const item = listings.find(l => l.id === listingId);
    if (!item) return;

    const isLand = item.type === "Land";

    // Calculate initial loan parameters based on the property price
    const initialPrice = item.price;
    const initialDP = Math.round(initialPrice * 0.2); // 20% down
    const initialRate = 6.5;
    const initialPrincipal = initialPrice - initialDP;
    const monthlyRate = (initialRate / 12) / 100;
    const totalPayments = 30 * 12;
    let initialMonthlyPayment = 0;

    if (initialPrincipal > 0) {
        initialMonthlyPayment = initialPrincipal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    }

    modalContent.innerHTML = `
        <!-- Media Carousel -->
        <div class="modal-carousel">
            <img src="${item.image}" alt="${item.title}" class="modal-carousel-img">
            <div class="carousel-overlay-details">
                <div class="carousel-title-wrap">
                    <h2>${item.title}</h2>
                    <p><i class="fa-solid fa-map-pin"></i> ${item.address}</p>
                </div>
                <span class="carousel-price">$${item.price.toLocaleString()}</span>
            </div>
        </div>
        
        <!-- Details Grid -->
        <div class="modal-grid">
            <div class="modal-details-side">
                <h3>About Property</h3>
                <p class="modal-details-desc">${item.description}</p>
                
                <h3>Key Features</h3>
                <ul class="features-list-grid">
                    ${item.features.map(f => `<li><i class="fa-solid fa-circle-check"></i> ${f}</li>`).join("")}
                </ul>
                
                <div class="modal-loan-estimator">
                    <h4>Estimated Loan Details</h4>
                    <p style="font-size: 0.875rem; color: var(--color-text-muted); margin-bottom: 1rem;">Estimated payments assuming a 20% down payment ($${initialDP.toLocaleString()}) and a 30-year fixed rate at 6.5%.</p>
                    <div class="modal-loan-summary-row">
                        <span>Est. Monthly Payment</span>
                        <span class="modal-loan-payment">$${initialMonthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</span>
                    </div>
                </div>
            </div>
            
            <div class="modal-form-side">
                <h3>Inquire About Property</h3>
                <div id="modal-form-wrap">
                    <div class="form-input-group">
                        <label for="modal-inq-name">Your Name</label>
                        <input type="text" id="modal-inq-name" placeholder="John Doe">
                    </div>
                    <div class="form-input-group">
                        <label for="modal-inq-email">Email Address</label>
                        <input type="email" id="modal-inq-email" placeholder="john@example.com">
                    </div>
                    <div class="form-input-group">
                        <label for="modal-inq-phone">Phone Number</label>
                        <input type="tel" id="modal-inq-phone" placeholder="(951) 555-0100">
                    </div>
                    <div class="form-input-group">
                        <label for="modal-inq-msg">Message</label>
                        <textarea id="modal-inq-msg" rows="4">Hi Gerilyn, I am interested in ${item.title} and would like to arrange a tour or obtain more details. Thanks!</textarea>
                    </div>
                    <button class="btn btn-primary" style="width:100%; justify-content:center; margin-top:1rem;" id="modal-submit-inq" onclick="submitModalInquiry('${item.title}')">Send Inquiry</button>
                </div>
            </div>
        </div>
    `;

    detailsModal.classList.add("open");
    document.body.style.overflow = "hidden"; // Prevent body scroll
}

function submitModalInquiry(propertyTitle) {
    const name = document.getElementById("modal-inq-name").value.trim();
    const email = document.getElementById("modal-inq-email").value.trim();

    if (!name || !email) {
        alert("Please provide your name and email to send the inquiry.");
        return;
    }

    const submitBtn = document.getElementById("modal-submit-inq");
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Dispatching...';

    setTimeout(() => {
        const formWrap = document.getElementById("modal-form-wrap");
        formWrap.innerHTML = `
            <div class="text-center" style="animation: fadeIn 0.4s ease-out; padding: 2rem 0;">
                <span style="font-size: 3rem; color: var(--color-success); margin-bottom: 1rem; display: inline-block;">
                    <i class="fa-regular fa-circle-check"></i>
                </span>
                <h4 style="font-family: var(--font-heading); font-size: 1.25rem; margin-bottom: 0.5rem;">Inquiry Dispatched</h4>
                <p style="font-size: 0.875rem; color: var(--color-text-muted);">
                    Thank you, ${name}. Your request regarding <strong>${propertyTitle}</strong> is in Gerilyn B Mellin's inbox. She will get back to you shortly.
                </p>
            </div>
        `;
    }, 1200);
}

function closeModal() {
    detailsModal.classList.remove("open");
    document.body.style.overflow = ""; // Restore scroll
}

modalCloseBtn.addEventListener("click", closeModal);
detailsModal.addEventListener("click", (e) => {
    if (e.target === detailsModal) closeModal();
});

// Close modal on Escape key press
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && detailsModal.classList.contains("open")) {
        closeModal();
    }
});
