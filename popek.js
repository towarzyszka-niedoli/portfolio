(() => {
    const gallery = document.querySelector(".popek-gallery");
    if (!gallery) return;

    const imageFiles = [
        ["20260105_184437.jpg", false],
        ["20260113_144534.jpg", false],
        ["20260220_195047.jpg", false],
        ["20260226_112527.jpg", false],
        ["20260308_111019.jpg", false],
        ["20260522_233204.jpg", false],
        ["20260622_115741.jpg", false],
        ["20260707_173622.jpg", false],
        ["20260802_111456.jpg", false],
        ["Clipped_image_20250110_152540.png", true],
        ["Clipped_image_20250505_164737 (1).png", true],
        ["Clipped_image_20250915_113102.png", true],
        ["Clipped_image_20261202_192154.png", true],
        ["Screenshot_20261202_193352_Instagram.jpg", false],
        ["Screenshot_20261202_193519_Instagram.jpg", false],
        ["Screenshot_20261202_193626_Instagram.jpg", false],
        ["Screenshot_20261202_193650_Instagram.jpg", false],
        ["Screenshot_20261202_193821_Instagram.jpg", false],
        ["Screenshot_20261202_193908_Instagram.jpg", false],
        ["Screenshot_20261202_193939_Instagram.jpg", false]
    ];

    for (let i = imageFiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [imageFiles[i], imageFiles[j]] = [imageFiles[j], imageFiles[i]];
    }

    const movers = [];
    const staticImages = [];
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lightbox = document.querySelector(".popek-lightbox");
    const lightboxImage = lightbox?.querySelector("img");
    const closeButton = lightbox?.querySelector(".popek-lightbox-close");
    const jpgSlots = Array.from({ length: 16 }, (_, index) => index);
    for (let i = jpgSlots.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [jpgSlots[i], jpgSlots[j]] = [jpgSlots[j], jpgSlots[i]];
    }
    let jpgCount = 0;

    imageFiles.forEach(([file, moves], index) => {
        const image = document.createElement("img");
        image.className = moves && !prefersReducedMotion
            ? "popek-photo popek-photo--moving"
            : "popek-photo";
        image.src = `popek/${encodeURIComponent(file).replace(/%2F/g, "/")}`;
        image.alt = `Popek — zdjęcie ${index + 1}`;
        image.draggable = false;
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", `Powiększ zdjęcie Popka ${index + 1}`);

        image.style.zIndex = String(index + 1);
        const isMoving = image.classList.contains("popek-photo--moving");
        const slot = isMoving ? null : jpgSlots[jpgCount++];
        image.addEventListener("click", () => {
            if (!lightbox || !lightboxImage) return;
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightbox.showModal();
            closeButton?.focus();
        });
        image.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                image.click();
            }
        });
        gallery.append(image);

        const placeImage = () => {
            if (!isMoving) {
                staticImages.push({ element: image, slot });
                layoutStaticImage(image, slot);
                return;
            }

            const maxWidth = Math.min(150, gallery.clientWidth * .22);
            const maxHeight = Math.min(150, gallery.clientHeight * .3);
            const scale = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight);
            image.style.width = `${image.naturalWidth * scale}px`;

            const maxX = Math.max(0, gallery.clientWidth - image.offsetWidth);
            const maxY = Math.max(0, gallery.clientHeight - image.offsetHeight);
            const x = Math.random() * maxX;
            const y = Math.random() * maxY;
            const rotation = Math.random() * 26 - 13;

            image.style.left = `${x}px`;
            image.style.top = `${y}px`;
            image.style.transform = `rotate(${rotation}deg)`;

            movers.push({
                element: image,
                x,
                y,
                vx: (Math.random() < .5 ? -1 : 1) * (65 + Math.random() * 85),
                vy: (Math.random() < .5 ? -1 : 1) * (55 + Math.random() * 80)
            });
        };

        if (image.complete && image.naturalWidth) {
            placeImage();
        } else {
            image.addEventListener("load", placeImage, { once: true });
        }
    });

    function layoutStaticImage(image, slot) {
        const columns = 4;
        const rows = 4;
        const cellWidth = gallery.clientWidth / columns;
        const cellHeight = gallery.clientHeight / rows;
        const cellX = (slot % columns) * cellWidth;
        const cellY = Math.floor(slot / columns) * cellHeight;
        const scale = Math.min(
            (cellWidth * .66) / image.naturalWidth,
            (cellHeight * .66) / image.naturalHeight
        );
        image.style.width = `${image.naturalWidth * scale}px`;

        const width = image.offsetWidth;
        const height = image.offsetHeight;
        const rotation = Math.random() * 20 - 10;
        const radians = Math.abs(rotation) * Math.PI / 180;
        const rotatedWidth = width * Math.cos(radians) + height * Math.sin(radians);
        const rotatedHeight = height * Math.cos(radians) + width * Math.sin(radians);
        const marginX = Math.max(0, (cellWidth - rotatedWidth) / 2);
        const marginY = Math.max(0, (cellHeight - rotatedHeight) / 2);
        const rotatedLeft = cellX + marginX + Math.random() * Math.max(0, cellWidth - rotatedWidth - marginX * 2);
        const rotatedTop = cellY + marginY + Math.random() * Math.max(0, cellHeight - rotatedHeight - marginY * 2);

        image.style.left = `${rotatedLeft + (rotatedWidth - width) / 2}px`;
        image.style.top = `${rotatedTop + (rotatedHeight - height) / 2}px`;
        image.style.transform = `rotate(${rotation}deg)`;
    }

    let previousFrame = 0;
    function animate(timestamp) {
        const delta = previousFrame ? Math.min((timestamp - previousFrame) / 1000, .05) : 0;
        previousFrame = timestamp;

        movers.forEach(mover => {
            const maxX = Math.max(0, gallery.clientWidth - mover.element.offsetWidth);
            const maxY = Math.max(0, gallery.clientHeight - mover.element.offsetHeight);
            mover.x += mover.vx * delta;
            mover.y += mover.vy * delta;

            if (mover.x <= 0 || mover.x >= maxX) {
                mover.x = Math.min(maxX, Math.max(0, mover.x));
                mover.vx *= -1;
            }
            if (mover.y <= 0 || mover.y >= maxY) {
                mover.y = Math.min(maxY, Math.max(0, mover.y));
                mover.vy *= -1;
            }

            mover.element.style.left = `${mover.x}px`;
            mover.element.style.top = `${mover.y}px`;
        });

        requestAnimationFrame(animate);
    }

    if (!prefersReducedMotion) requestAnimationFrame(animate);

    closeButton?.addEventListener("click", () => lightbox.close());
    lightbox?.addEventListener("click", event => {
        if (event.target === lightbox) lightbox.close();
    });
    lightbox?.addEventListener("close", () => {
        lightboxImage?.removeAttribute("src");
    });

    window.addEventListener("resize", () => {
        staticImages.forEach(({ element, slot }) => layoutStaticImage(element, slot));
        movers.forEach(mover => {
            mover.x = Math.min(mover.x, Math.max(0, gallery.clientWidth - mover.element.offsetWidth));
            mover.y = Math.min(mover.y, Math.max(0, gallery.clientHeight - mover.element.offsetHeight));
        });
    });
})();
