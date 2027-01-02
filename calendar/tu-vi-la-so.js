/* Traditional Tử Vi Đẩu Số chart rules. References and calendar conventions
   are documented on tu-vi-la-so.html. Branch indices start at Tý (0). */
(function (root) {
  "use strict";

  const node = typeof module !== "undefined";
  const calendar = node ? require("./am-lich.js") : root.AmLich;
  const { yearInfo } = node ? require("./ngay-gio-tuoi.js") : root.NgayGioTuoi;
  const stems = "Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý".split(" ");
  const branches = "Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split(" ");
  const palaceNames = [
    "Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc",
    "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"
  ];
  const cucNames = {
    2: "Thủy Nhị Cục", 3: "Mộc Tam Cục", 4: "Kim Tứ Cục",
    5: "Thổ Ngũ Cục", 6: "Hỏa Lục Cục"
  };
  // Rows are the Ngũ Hổ Độn groups (Giáp/Kỷ through Mậu/Quý).
  // Columns are the pairs Tý–Sửu through Tuất–Hợi of the Mệnh palace.
  const cucByPalace = [
    [2, 6, 3, 5, 4, 6],
    [6, 5, 4, 3, 2, 5],
    [5, 3, 2, 4, 6, 3],
    [3, 4, 6, 2, 5, 4],
    [4, 2, 5, 6, 3, 2]
  ];
  const tuViGroup = [
    ["Tử Vi", 0], ["Thiên Cơ", -1], ["Thái Dương", -3],
    ["Vũ Khúc", -4], ["Thiên Đồng", -5], ["Liêm Trinh", -8]
  ];
  const thienPhuGroup = [
    ["Thiên Phủ", 0], ["Thái Âm", 1], ["Tham Lang", 2], ["Cự Môn", 3],
    ["Thiên Tướng", 4], ["Thiên Lương", 5], ["Thất Sát", 6], ["Phá Quân", 10]
  ];
  const locTonByStem = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  const khoiVietByStem = [
    [1, 7], [0, 8], [11, 9], [11, 9], [1, 7],
    [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]
  ];
  const transformations = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
  // Annual Tứ Hóa in Toàn Thư order: Lộc, Quyền, Khoa, Kỵ.
  const transformationStars = [
    ["Liêm Trinh", "Phá Quân", "Vũ Khúc", "Thái Dương"],
    ["Thiên Cơ", "Thiên Lương", "Tử Vi", "Thái Âm"],
    ["Thiên Đồng", "Thiên Cơ", "Văn Xương", "Liêm Trinh"],
    ["Thái Âm", "Thiên Đồng", "Thiên Cơ", "Cự Môn"],
    ["Tham Lang", "Thái Âm", "Hữu Bật", "Thiên Cơ"],
    ["Vũ Khúc", "Tham Lang", "Thiên Lương", "Văn Khúc"],
    ["Thái Dương", "Vũ Khúc", "Thái Âm", "Thiên Đồng"],
    ["Cự Môn", "Thái Dương", "Văn Khúc", "Văn Xương"],
    ["Thiên Lương", "Tử Vi", "Tả Phù", "Vũ Khúc"],
    ["Phá Quân", "Cự Môn", "Thái Âm", "Tham Lang"]
  ];

  const wrap = index => (index % 12 + 12) % 12;
  const pad = number => String(number).padStart(2, "0");
  const toLunar = iso => calendar.solarToLunar(...iso.split("-").map(Number));

  function nextDay(iso) {
    const date = new Date(iso + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + 1);
    return date.toISOString().slice(0, 10);
  }

  function getDates(input) {
    const { mode, year, month, day, leap, time, lateTy, leapMonth } = input;
    if (![year, month, day].every(Number.isInteger) || month < 1 || month > 12 || day < 1) {
      throw new RangeError("Vui lòng nhập ngày, tháng và năm sinh hợp lệ.");
    }
    if (mode !== "solar" && mode !== "lunar") {
      throw new RangeError("Vui lòng chọn dương lịch hoặc âm lịch.");
    }
    if (year < (mode === "lunar" ? 1975 : 1976) || year > 2100) {
      throw new RangeError("Ngày sinh phải tương ứng với giai đoạn 1976–2100 dương lịch.");
    }
    if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
      throw new RangeError("Vui lòng nhập giờ sinh hợp lệ.");
    }

    const solar = mode === "solar"
      ? year + "-" + pad(month) + "-" + pad(day)
      : calendar.lunarToSolar(year, month, day, Boolean(leap));
    const lunar = toLunar(solar);
    const shiftedDay = time.startsWith("23:") && lateTy !== "same";
    const chartLunar = shiftedDay ? toLunar(nextDay(solar)) : lunar;
    const shiftedMonth = chartLunar.leap && chartLunar.day >= 16 && leapMonth !== "keep";
    const chartMonth = shiftedMonth ? chartLunar.month % 12 + 1 : chartLunar.month;
    return { solar, lunar, chartLunar, chartMonth, shiftedDay, shiftedMonth };
  }

  function placeStars(palaces, day, month, hour, cuc, stem, branch) {
    const quotient = Math.ceil(day / cuc);
    const remainder = quotient * cuc - day;
    const tuVi = wrap(2 + quotient - 1 + (remainder % 2 === 0 ? remainder : -remainder));
    const thienPhu = wrap(4 - tuVi);
    const add = (name, position, group) => palaces[wrap(position)][group].push({
      name,
      transformation: transformations[transformationStars[stem].indexOf(name)] ?? null
    });
    tuViGroup.forEach(([name, offset]) => add(name, tuVi + offset, "mainStars"));
    thienPhuGroup.forEach(([name, offset]) => add(name, thienPhu + offset, "mainStars"));

    const locTon = locTonByStem[stem];
    const [thienKhoi, thienViet] = khoiVietByStem[stem];
    const auxiliaries = [
      ["Tả Phù", 4 + month - 1], ["Hữu Bật", 10 - (month - 1)],
      ["Văn Xương", 10 - hour], ["Văn Khúc", 4 + hour],
      ["Lộc Tồn", locTon], ["Kình Dương", locTon + 1], ["Đà La", locTon - 1],
      ["Thiên Khôi", thienKhoi], ["Thiên Việt", thienViet],
      ["Thiên Mã", [2, 11, 8, 5][branch % 4]]
    ];
    auxiliaries.forEach(([name, position]) => add(name, position, "auxiliaryStars"));
  }

  function calculate(input) {
    const dates = getDates(input);
    const { time, gender } = input;
    if (gender !== "male" && gender !== "female") {
      throw new RangeError("Vui lòng chọn nam hoặc nữ để tính chiều đại hạn.");
    }

    const year = yearInfo(dates.chartLunar.year);
    const hour = Math.floor((Number(time.slice(0, 2)) + 1) / 2) % 12;
    const monthPosition = 2 + dates.chartMonth - 1;
    const menh = wrap(monthPosition - hour);
    const than = wrap(monthPosition + hour);
    const stemGroup = year.canIndex % 5;
    const cuc = cucByPalace[stemGroup][Math.floor(menh / 2)];
    const forward = (year.yinYang === "Dương") === (gender === "male");
    const direction = forward ? 1 : -1;
    const tuanStart = wrap(year.chiIndex - year.canIndex - 2);
    const trietStart = 8 - 2 * stemGroup;

    const palaces = branches.map((branch, index) => {
      const offset = wrap(index - menh);
      const stem = stems[(2 + 2 * stemGroup + wrap(index - 2)) % 10];
      const ageStart = cuc + 10 * wrap(direction * offset);
      return {
        name: palaceNames[offset],
        branch,
        stem,
        ageStart,
        hasThan: index === than,
        tuan: index === tuanStart || index === tuanStart + 1,
        triet: index === trietStart || index === trietStart + 1,
        mainStars: [],
        auxiliaryStars: []
      };
    });

    placeStars(palaces, dates.chartLunar.day, dates.chartMonth, hour, cuc, year.canIndex, year.chiIndex);
    return {
      ...dates, year, time, gender, hourBranch: branches[hour], cuc, cucName: cucNames[cuc],
      direction, menh: palaces[menh], than: palaces[than], palaces
    };
  }

  const api = { calculate };
  if (node) module.exports = api;
  else root.TuViLaSo = api;
})(globalThis);
