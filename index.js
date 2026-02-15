(() => {
    console.log("✅ Visibility protection script injected");

    /* -----------------------------
       1. Force visibility properties
    ----------------------------- */

    const override = (obj, prop, value) => {
        try {
            Object.defineProperty(obj, prop, {
                configurable: true,
                get: () => value
            });
        } catch (e) {}
    };

    override(document, "visibilityState", "visible");
    override(document, "hidden", false);

    // Chromium
    override(document, "webkitVisibilityState", "visible");
    override(document, "webkitHidden", false);

    // Firefox
    override(document, "mozVisibilityState", "visible");
    override(document, "mozHidden", false);

    /* -----------------------------
       2. Block visibility events
    ----------------------------- */

    const blockedEvents = [
        "visibilitychange",
        "webkitvisibilitychange",
        "mozvisibilitychange",
        "blur",
        "mouseleave"
    ];

    blockedEvents.forEach(eventName => {
        window.addEventListener(
            eventName,
            e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
            },
            true
        );
    });

    /* -----------------------------
       3. Fake focus state
    ----------------------------- */

    override(document, "hasFocus", () => true);

    window.onblur = null;
    document.onvisibilitychange = null;

    /* -----------------------------
       4. Always report focused
    ----------------------------- */

    window.addEventListener(
        "blur",
        e => {
            e.stopImmediatePropagation();
        },
        true
    );

    window.addEventListener(
        "mouseleave",
        e => {
            e.stopImmediatePropagation();
        },
        true
    );

    console.log("🎯 Page will now behave as always active/visible");
})();
