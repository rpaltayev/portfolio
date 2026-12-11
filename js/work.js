"use strict";

(() => {
    const dialogs = [...document.querySelectorAll(".project-dialog")];
    const openingTriggers = new WeakMap();

    function syncScrollLock() {
        document.body.classList.toggle("dialog-open", dialogs.some(dialog => dialog.open));
    }

    function openProject(id, trigger) {
        const dialog = document.getElementById(id);
        if (!dialog || !dialogs.includes(dialog) || dialog.open) return;

        if (typeof dialog.showModal !== "function") {
            const fallback = dialog.querySelector("[data-project-fallback]");
            if (fallback) window.location.assign(fallback.href);
            return;
        }

        openingTriggers.set(dialog, trigger);
        dialog.showModal();
        syncScrollLock();
        dialog.querySelector("[data-close-dialog]")?.focus({ preventScroll: true });
    }

    document.addEventListener("click", event => {
        if (!(event.target instanceof Element)) return;
        const trigger = event.target.closest("[data-open-project]");
        if (trigger) openProject(trigger.dataset.openProject, trigger);

        const closeButton = event.target.closest("[data-close-dialog]");
        if (closeButton) closeButton.closest("dialog")?.close();
    });

    dialogs.forEach(dialog => {
        dialog.addEventListener("keydown", event => {
            if (event.key !== "Tab") return;
            const controls = [...dialog.querySelectorAll("a[href], button:not([disabled]), [tabindex='0']")]
                .filter(control => control.getClientRects().length > 0);
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
            }
        });

        dialog.addEventListener("click", event => {
            if (event.target !== dialog) return;
            const bounds = dialog.getBoundingClientRect();
            const isBackdrop = event.clientX < bounds.left || event.clientX > bounds.right ||
                event.clientY < bounds.top || event.clientY > bounds.bottom;
            if (isBackdrop) dialog.close();
        });

        dialog.addEventListener("close", () => {
            syncScrollLock();
            const trigger = openingTriggers.get(dialog);
            const navigationClose = dialog.dataset.navigationClose === "true";
            delete dialog.dataset.navigationClose;
            if (!navigationClose && trigger?.isConnected && !trigger.closest("[inert]")) trigger.focus({ preventScroll: true });
            openingTriggers.delete(dialog);
        });
    });
})();
