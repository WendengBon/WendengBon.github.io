/* SPDX-License-Identifier: AGPL-3.0-or-later */
/* Copyright (C) 2026 WendengBon */

/* 文燈 · CYBER THEME · 共用小工具 */
(function () {
    'use strict';

    /* 頂部滾動進度條 */
    var bar = document.querySelector('.cyber-progress-bar');
    if (bar) {
        var ticking = false;

        function updateProgress() {
            var doc = document.documentElement;
            var max = doc.scrollHeight - window.innerHeight;
            var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            bar.style.transform = 'scaleX(' + ratio + ')';
            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
        window.addEventListener('resize', updateProgress);
        updateProgress();
    }

    /* 行動瀏覽器狀態列顏色跟隨主題 */
    function syncThemeColor() {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (!meta || !document.body) return;
        meta.setAttribute('content', document.body.classList.contains('dark-mode') ? '#050508' : '#f2f4f9');
    }
    if (document.body) {
        syncThemeColor();
        new MutationObserver(syncThemeColor).observe(document.body, {
            attributes: true,
            attributeFilter: ['class']
        });
    }

    /* Toast 工具（若頁面有 .cyber-toast-host） */
    window.cyberToast = function (message, type, duration) {
        var host = document.querySelector('.cyber-toast-host');
        if (!host) return;
        var el = document.createElement('div');
        el.className = 'cyber-toast' + (type ? ' ' + type : '');
        el.textContent = message;
        host.appendChild(el);
        setTimeout(function () {
            el.style.opacity = '0';
            el.style.transform = 'translateY(10px)';
            setTimeout(function () {
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 400);
        }, duration || 2400);
    };
})();
