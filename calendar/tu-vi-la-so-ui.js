(function () {
  "use strict";

  const fields = {};
  [
    "form", "lunar-mode", "date-legend", "day", "month", "year", "leap-field", "leap",
    "time", "gender", "name", "late-ty", "leap-rule", "error", "submit", "example",
    "result", "result-heading", "board", "print"
  ].forEach(id => { fields[id] = document.getElementById("tuvi-" + id); });

  // Positions of Tý through Hợi in the traditional four-by-four chart.
  const positions = [
    "4 / 3", "4 / 2", "4 / 1", "3 / 1", "2 / 1", "1 / 1",
    "1 / 2", "1 / 3", "1 / 4", "2 / 4", "3 / 4", "4 / 4"
  ];

  function element(tag, cssClass, text) {
    const node = document.createElement(tag);
    if (cssClass) node.className = cssClass;
    if (text) node.textContent = text;
    return node;
  }

  function syncCalendar() {
    const isLunar = fields["lunar-mode"].checked;
    fields["date-legend"].textContent = isLunar ? "Ngày sinh âm lịch" : "Ngày sinh dương lịch";
    fields["leap-field"].hidden = !isLunar;
    fields.leap.disabled = !isLunar;
    fields.day.max = isLunar ? "30" : "31";
    fields.year.min = isLunar ? "1975" : "1976";
  }

  function clearResult() {
    fields.error.hidden = true;
    fields.result.hidden = true;
    fields.board.replaceChildren();
  }

  function formatLunar(date) {
    return date.day + "/" + date.month + "/" + date.year + (date.leap ? " (tháng nhuận)" : "");
  }

  function renderSummary(chart) {
    const name = fields.name.value.trim();
    const summary = element("div", "tuvi-summary");
    const title = element("h3", "", name || "Thiên bàn");
    const details = element("dl", "tuvi-summary-details");
    const addDetail = (label, value) => {
      const row = element("div");
      row.append(element("dt", "", label), element("dd", "", value));
      details.append(row);
    };
    const solar = chart.solar.split("-").reverse().join("/");
    addDetail("Ngày dương", solar);
    addDetail("Ngày âm", formatLunar(chart.lunar));
    addDetail("Giờ sinh", chart.time + " · Giờ " + chart.hourBranch);
    addDetail("Năm an sao", chart.year.canChi + " · " + chart.year.yinYang + (chart.gender === "male" ? " nam" : " nữ"));
    addDetail("Nạp âm", chart.year.napAm);
    addDetail("Ngũ hành cục", chart.cucName);
    addDetail("Mệnh", "Tại " + chart.menh.branch);
    addDetail("Thân", "Cư " + chart.than.name + " tại " + chart.than.branch);
    if (chart.shiftedDay) addDetail("Ngày âm dùng để an", formatLunar(chart.chartLunar));
    if (chart.shiftedMonth) addDetail("Tháng dùng để an", String(chart.chartMonth));
    summary.append(title, details);
    return summary;
  }

  function renderStars(stars, className, label) {
    const list = element("ul", "tuvi-stars " + className);
    list.setAttribute("aria-label", label);
    stars.forEach(star => {
      const line = element("li", "", star.name);
      if (star.transformation) line.append(element("small", "tuvi-hua", " · " + star.transformation));
      list.append(line);
    });
    return list;
  }

  function renderPalace(palace, index) {
    const cell = element("article", "tuvi-palace");
    cell.style.setProperty("--tuvi-position", positions[index]);
    if (palace.name === "Mệnh") cell.classList.add("tuvi-menh");

    const header = element("div", "tuvi-cell-header");
    header.append(element("h3", "", palace.name));
    if (palace.hasThan) header.append(element("span", "tuvi-than", "Thân"));
    cell.append(header);

    const marks = [palace.tuan && "Tuần", palace.triet && "Triệt"].filter(Boolean);
    const location = [palace.stem + " " + palace.branch, ...marks].join(" · ");
    cell.append(element("p", "tuvi-location", location));
    cell.append(palace.mainStars.length
      ? renderStars(palace.mainStars, "tuvi-main-stars", "Chính tinh")
      : element("p", "tuvi-empty", "Vô chính diệu"));

    if (palace.auxiliaryStars.length) {
      cell.append(renderStars(palace.auxiliaryStars, "tuvi-aux-stars", "Phụ tinh"));
    }
    cell.append(element("p", "tuvi-age", palace.ageStart + "–" + (palace.ageStart + 9) + " tuổi"));
    return cell;
  }

  fields.form.addEventListener("submit", event => {
    event.preventDefault();
    clearResult();
    try {
      const chart = window.TuViLaSo.calculate({
        mode: fields["lunar-mode"].checked ? "lunar" : "solar",
        day: fields.day.valueAsNumber,
        month: fields.month.valueAsNumber,
        year: fields.year.valueAsNumber,
        leap: fields.leap.checked,
        time: fields.time.value,
        gender: fields.gender.value,
        lateTy: fields["late-ty"].value,
        leapMonth: fields["leap-rule"].value
      });
      fields.board.append(renderSummary(chart), ...chart.palaces.map(renderPalace));
      fields.result.hidden = false;
      fields["result-heading"].focus();
      fields.result.scrollIntoView({ block: "start" });
    } catch (error) {
      fields.error.textContent = error instanceof RangeError
        ? error.message
        : "Chưa lập được lá số. Vui lòng tải lại trang và thử lại.";
      fields.error.hidden = false;
      fields.error.focus();
    }
  });

  fields.form.addEventListener("input", clearResult);
  fields.form.addEventListener("change", syncCalendar);
  fields.form.addEventListener("reset", () => {
    clearResult();
    setTimeout(syncCalendar, 0);
  });

  fields.example.addEventListener("click", () => {
    fields.form.reset();
    fields.day.value = "25";
    fields.month.value = "3";
    fields.year.value = "2003";
    fields.time.value = "08:00";
    fields.gender.value = "male";
    fields.name.value = "Lá số mẫu";
    syncCalendar();
    fields.form.requestSubmit();
  });

  fields.print.addEventListener("click", () => window.print());

  syncCalendar();
  if (window.TuViLaSo) {
    fields.submit.disabled = false;
    fields.example.disabled = false;
  } else {
    fields.error.textContent = "Chưa tải được công cụ lập lá số. Vui lòng tải lại trang.";
    fields.error.hidden = false;
  }
})();
