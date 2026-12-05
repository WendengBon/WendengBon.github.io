/* SPDX-License-Identifier: AGPL-3.0-or-later */
/* Copyright (C) 2026 WendengBon */

/* ==========================================================================
   文燈 · WDT/1 — 白板存檔格式
   純 UTF-8 文字：
     第 1 行  WENDENG-WHITEBOARD/1
     第 2 行起 JSON（app / format / version / savedAt / background / objects）
   此檔同時支援瀏覽器（window.WDT）與 Node（require）。
   ========================================================================== */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.WDT = factory();
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    var HEADER = 'WENDENG-WHITEBOARD/1';

    function clamp(v, a, b) {
        return Math.min(b, Math.max(a, v));
    }

    function isHexColor(value) {
        return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value);
    }

    function numberOr(value, fallback) {
        var n = Number(value);
        return Number.isFinite(n) ? n : fallback;
    }

    function sanitizeObject(raw) {
        if (!raw || typeof raw !== 'object') return null;

        var color = isHexColor(raw.color) ? raw.color : '#00f0ff';
        var width = clamp(numberOr(raw.width, 4), 1, 200);

        if (raw.type === 'stroke' || raw.type === 'erase') {
            if (!Array.isArray(raw.points)) return null;
            var points = [];
            for (var i = 0; i < raw.points.length; i++) {
                var p = raw.points[i];
                if (!p || typeof p !== 'object') continue;
                var px = numberOr(p.x, NaN);
                var py = numberOr(p.y, NaN);
                if (!Number.isFinite(px) || !Number.isFinite(py)) continue;
                points.push({
                    x: px,
                    y: py,
                    p: clamp(numberOr(p.p, 0.5), 0.05, 1)
                });
            }
            if (!points.length) return null;
            return {
                type: raw.type,
                color: color,
                width: width,
                opacity: clamp(numberOr(raw.opacity, 1), 0, 1),
                points: points
            };
        }

        if (raw.type === 'line' || raw.type === 'arrow') {
            return {
                type: raw.type,
                color: color,
                width: width,
                x1: numberOr(raw.x1, 0),
                y1: numberOr(raw.y1, 0),
                x2: numberOr(raw.x2, 0),
                y2: numberOr(raw.y2, 0)
            };
        }

        if (raw.type === 'rect') {
            return {
                type: 'rect',
                color: color,
                width: width,
                fill: !!raw.fill,
                x: numberOr(raw.x, 0),
                y: numberOr(raw.y, 0),
                w: numberOr(raw.w, 1),
                h: numberOr(raw.h, 1)
            };
        }

        if (raw.type === 'ellipse') {
            return {
                type: 'ellipse',
                color: color,
                width: width,
                fill: !!raw.fill,
                cx: numberOr(raw.cx, 0),
                cy: numberOr(raw.cy, 0),
                rx: Math.abs(numberOr(raw.rx, 1)),
                ry: Math.abs(numberOr(raw.ry, 1))
            };
        }

        if (raw.type === 'text') {
            var text = String(raw.text == null ? '' : raw.text).slice(0, 500);
            if (!text) return null;
            return {
                type: 'text',
                color: color,
                text: text,
                x: numberOr(raw.x, 0),
                y: numberOr(raw.y, 0),
                size: clamp(numberOr(raw.size, 16), 4, 400)
            };
        }

        return null;
    }

    /**
     * @param {{background:string, objects:Array}} board
     * @returns {string} UTF-8 文字存檔
     */
    function serialize(board) {
        var objects = board && Array.isArray(board.objects) ? board.objects : [];
        var background = board && isHexColor(board.background) ? board.background : '#0d1119';
        var doc = {
            app: '文燈白板',
            format: 'wdt',
            version: 1,
            savedAt: new Date().toISOString(),
            background: background,
            objects: objects
        };
        return HEADER + '\n' + JSON.stringify(doc, null, 2) + '\n';
    }

    /**
     * @param {string} text
     * @returns {{background:string, objects:Array}}
     */
    function parse(text) {
        text = String(text == null ? '' : text).replace(/^\uFEFF/, '');
        var newline = text.indexOf('\n');
        if (newline < 0) throw new Error('缺少 .wdt 標頭');
        if (text.slice(0, newline).trim() !== HEADER) {
            throw new Error('不是文燈白板 .wdt 檔案');
        }

        var data;
        try {
            data = JSON.parse(text.slice(newline + 1));
        } catch (e) {
            throw new Error('存檔內容不是有效 JSON');
        }

        if (!data || !Array.isArray(data.objects)) {
            throw new Error('存檔缺少 objects 資料');
        }

        var objects = [];
        for (var i = 0; i < data.objects.length; i++) {
            var obj = sanitizeObject(data.objects[i]);
            if (obj) objects.push(obj);
        }

        return {
            background: isHexColor(data.background) ? data.background : '#0d1119',
            objects: objects
        };
    }

    return {
        HEADER: HEADER,
        serialize: serialize,
        parse: parse,
        sanitizeObject: sanitizeObject,
        isHexColor: isHexColor
    };
}));
