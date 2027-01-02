"use strict";

const assert = require("node:assert/strict");
const { calculate } = require("../calendar/tu-vi-la-so.js");

const fromSolar = (year, month, day, time, options = {}) =>
  calculate({ mode: "solar", year, month, day, time, gender: "male", ...options });

function starPalace(chart, name) {
  return chart.palaces.find(palace =>
    [...palace.mainStars, ...palace.auxiliaryStars].some(star => star.name === name)
  );
}

// Giáp Tý, mùng 1 tháng Giêng, giờ Tý in the Toàn Thư worked example.
const newYear = fromSolar(1984, 2, 2, "00:00");
assert.equal(newYear.menh.branch, "Dần");
assert.equal(newYear.than, newYear.menh);
assert.equal(newYear.cuc, 6);
assert.equal(starPalace(newYear, "Tử Vi").branch, "Dậu");
assert.equal(starPalace(newYear, "Thiên Phủ").branch, "Mùi");
assert.deepEqual(newYear.palaces.filter(p => p.tuan).map(p => p.branch), ["Tuất", "Hợi"]);
assert.deepEqual(newYear.palaces.filter(p => p.triet).map(p => p.branch), ["Thân", "Dậu"]);
assert.equal(newYear.menh.ageStart, 6);
assert.equal(newYear.palaces.find(p => p.name === "Phụ Mẫu").ageStart, 16);
assert.equal(fromSolar(1984, 2, 2, "00:00", { gender: "female" })
  .palaces.find(p => p.name === "Huynh Đệ").ageStart, 16);

// Mingli Atlas worked example for auxiliary stars, Quý Mùi, hour Thìn.
const chart = fromSolar(2003, 3, 25, "08:00");
assert.equal(chart.menh.branch, "Hợi");
assert.equal(chart.cuc, 2);
assert.deepEqual(Object.fromEntries(
  chart.palaces.flatMap(palace => palace.auxiliaryStars.map(star => [star.name, palace.branch]))
), {
  "Tả Phù": "Tỵ", "Hữu Bật": "Dậu", "Văn Xương": "Ngọ", "Văn Khúc": "Thân",
  "Thiên Khôi": "Mão", "Thiên Việt": "Tỵ", "Lộc Tồn": "Tý",
  "Kình Dương": "Sửu", "Đà La": "Hợi", "Thiên Mã": "Tỵ"
});

const marks = chart.palaces.flatMap(p => [...p.mainStars, ...p.auxiliaryStars])
  .filter(star => star.transformation);
assert.deepEqual(Object.fromEntries(marks.map(star => [star.transformation, star.name])), {
  "Hóa Lộc": "Phá Quân", "Hóa Quyền": "Cự Môn", "Hóa Khoa": "Thái Âm", "Hóa Kỵ": "Tham Lang"
});

// Two lunar-month conventions produce the published 1990 worked example.
const leap = fromSolar(1990, 7, 12, "10:00");
const keep = fromSolar(1990, 7, 12, "10:00", { leapMonth: "keep" });
assert.equal(leap.lunar.leap, true);
assert.equal(leap.chartMonth, 6);
assert.equal(leap.menh.branch, "Dần");
assert.equal(leap.cuc, 5);
assert.equal(starPalace(leap, "Tử Vi").branch, "Tỵ");
assert.equal(keep.chartMonth, 5);
assert.equal(keep.menh.branch, "Sửu");
assert.equal(keep.cuc, 6);
assert.equal(starPalace(keep, "Tử Vi").branch, "Dậu");
assert.deepEqual(calculate({
  mode: "lunar", year: 1990, month: 5, day: 20, leap: true, time: "10:00", gender: "male"
}), leap);

// At 23:00 on New Year's Eve, the year changes only under the next-day rule.
const eve = fromSolar(1996, 2, 18, "23:00");
assert.equal(eve.year.canChi, "Bính Tý");
assert.equal(eve.chartLunar.day, 1);
assert.equal(eve.lunar.canChiYear, "Ất Hợi");
assert.equal(fromSolar(1996, 2, 18, "23:00", { lateTy: "same" }).year.canChi, "Ất Hợi");
assert.equal(fromSolar(1996, 2, 18, "22:59").hourBranch, "Hợi");
assert.equal(fromSolar(1996, 2, 19, "00:59").hourBranch, "Tý");
assert.equal(fromSolar(1996, 2, 19, "01:00").hourBranch, "Sửu");

assert.throws(() => fromSolar(2001, 2, 29, "12:00"), RangeError);
assert.throws(() => fromSolar(1975, 12, 31, "12:00"), RangeError);
assert.throws(() => fromSolar(2024, 2, 29, "25:00"), RangeError);
assert.throws(() => calculate({
  mode: "lunar", year: 2003, month: 2, day: 1, leap: true, time: "12:00", gender: "male"
}), RangeError);
assert.equal(fromSolar(1976, 1, 1, "12:00").lunar.year, 1975);
assert.equal(fromSolar(2100, 12, 31, "12:00").solar, "2100-12-31");

for (let year = 1984; year < 2044; year++) {
  for (let hour = 0; hour < 24; hour += 2) {
    const time = String(hour).padStart(2, "0") + ":00";
    const result = fromSolar(year, 7, 12, time);
    const palaces = result.palaces;
    const mainStars = palaces.flatMap(p => p.mainStars);
    const auxiliaryStars = palaces.flatMap(p => p.auxiliaryStars);
    assert.equal(new Set(palaces.map(p => p.name)).size, 12);
    assert.equal(new Set(mainStars.map(star => star.name)).size, 14);
    assert.equal(new Set(auxiliaryStars.map(star => star.name)).size, 10);
    assert.equal([...mainStars, ...auxiliaryStars].filter(star => star.transformation).length, 4);
    assert.equal(new Set(palaces.map(p => p.ageStart)).size, 12);
    assert.equal(palaces.filter(p => p.hasThan).length, 1);
    assert.equal(palaces.filter(p => p.tuan).length, 2);
    assert.equal(palaces.filter(p => p.triet).length, 2);
  }
}

console.log("Tử vi: đối chiếu mẫu, quy ước lịch và 720 tổ hợp năm/giờ đạt.");
