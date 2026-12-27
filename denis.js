"use strict";
(() => {
const apiOrigin = "https://denis.cergee56.workers.dev";
const icons = {"ozon":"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","wb":"iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAEP0lEQVR42u2aXYhVVRiGn7PHGZsxNaWpSU3Ri0ANQ7roKpwyplQoIrqJiGDAiOrCiujnRrGLkOhCqKDmoovyJsjoxyACBYOoRDK1SBjTtBwyM3XGyZxzni7mO7rY7fk5STI75oUFZ+317u+sb6+13+9ba6+KygVUyIDrgE5gNbAE6ACmA1OBJqDCfwuBKnAOOAP0Ad8B24DtQB9Su8jW4YLNYre4R6x6sWWilKHoW7fYXL+adn6T2D8BO54v/dHX5mEHMAuvytD51IluMauIc4BPgGWUC98CqzPgNmAp5cONQGcGrAl1KRuy+ggsprxYkoXOlxUdWQSpsmJ6FhG2rJhaEWuXIT2I5wXcB8wChiIx2HeJacdlDUDz1AMOY1Bde+k2M0qOSQcmHbhETJkQvWgCFgLzgVOxfBn8tw4sAp4CZkT9PWBrwZ2rgAfijzYAP+cVGlgPzIv6UeBV0tUfzAU2Ao8A7Unb2ciPXwL2j+HMP6RptrrXi9irZjnODHVXwnm6QOJWqL8lnGdyMloLKa05Mv5QX1SnjyyjxXHg2cRITb0j1367eiLhHM61N6kb1Wq0/6rekHNgvBhUX240DvQkw1YBHk8S7ilAV0TTOuYDdyf12cDKRCJ2xtK8CGeBzyJCL437eoDfo/0K4MlYtYxrCtXLO8lTOKoujusd6u6CJ/WRXlhqr1T/zEXcSsEI9Kvr1Jbcf09RV+VGeafaNt4phHqz+lfcfE59Iq53qucLHPhFXRacLcn1IzF9KHDgA3XmKKnC8wn3mLq8kVTiJ+Dr+N0SqnMVsC7Rrm+iAFwN3AXMAe5P7HwBHCiwXwU+D9kcCe8CA/G7NabquAPZyZib1ajfEttddyacF4JTA5pj/j6XOCjwSm7Lqr6PNgT0jyHyKacJaGvEgSHg03Ck/mK+kawefoj2bQnnVqA7sbE7GUWA8wm3Bbh2jFzgyvjf+r0nGk0ldgEHk3p78iRfDye/BI4kw9yacN5MRrCuOIcSdeuKKVeElgiozVEfAA43okL18lDBC3tUXZBwHivgHFLn52xV1G51IDjVULuFOV67ukEdSuxtifgybhWql7acnKm+rU5LONPU0zlOj9paYG9WLopX1V71NfVRdb26J5QvjcgLGonE+bIpMTagPlzA2ZzT9wdHsbdI/XGMNKKO42pXo6lEvixTT4bBg+r1BZzl6qng9Kpzx7C5VN2aBLwifKXeE4FtBDsVST8QjIA24F7gmngJ30/ksI5pwWkHeoEPCzjkstGZwE3AWmBF7FCdDmF4C9gBHA+ZHsnMuByYXJFNOjCqA2WeQma5WFk2VDOGvwaWFecyhj9llhVnslEWe2VAXxa7MGXF91lk9LUyvsDAx1kE7H0ldGA/sD0DjgGbk9VnGTAQfe77Hxw1KD7sMTQBO14tOuxRKThu0xH7YGsY/oY8kY7b7ACOpcdt/gYIhQy2324SSQAAAABJRU5ErkJggg==","yandex":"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"};
const marketIconURL = key => "data:image/png;base64," + icons[key];

const costXlsxHeaders = ["Юрлицо / ИП", "Товар", "Артикул", "SKU", "Валюта", "Без цены с",
  "Цена действует с", "Себестоимость за единицу", "Слот Ozon", "Client ID Ozon"];
const costXlsxLimit = 2000;
const costXlsxBytes = 12 * 1024 * 1024;
const costXlsxMime = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const costSheetNS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
const costOfficeRel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const costPackage = "http://schemas.openxmlformats.org/package/2006/";

function costCrc32(bytes) {
  let value = -1;
  for (const byte of bytes) {
    value ^= byte;
    for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ (-(value & 1) & 0xEDB88320);
  }
  return (value ^ -1) >>> 0;
}

function costZip(files) {
  const encoder = new TextEncoder(), chunks = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const [path, content] of Object.entries(files)) {
    const name = encoder.encode(path), bytes = encoder.encode(content), crc = costCrc32(bytes);
    const local = new DataView(new ArrayBuffer(30)), entry = new DataView(new ArrayBuffer(46));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(12, 33, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, bytes.length, true);
    local.setUint32(22, bytes.length, true);
    local.setUint16(26, name.length, true);
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    new Uint8Array(entry.buffer).set(new Uint8Array(local.buffer, 4, 26), 6);
    entry.setUint32(42, offset, true);
    chunks.push(local.buffer, name, bytes);
    directory.push(entry.buffer, name);
    offset += 30 + name.length + bytes.length;
    directorySize += 46 + name.length;
  }
  const end = new DataView(new ArrayBuffer(22)), count = Object.keys(files).length;
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, count, true);
  end.setUint16(10, count, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...chunks, ...directory, end.buffer], { type: costXlsxMime });
}

function costXmlText(value) {
  return String(value ?? "").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, "")
    .replace(/_x[\dA-F]{4}_/gi, (match) => "_x005F_" + match.slice(1))
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function costWorkbook(items, currency) {
  const data = [costXlsxHeaders, ...items.map((item) => [item.account.legalEntity, item.name, item.article, item.sku,
    currency, item.missingSince, item.missingSince, "", item.account.slot, item.account.clientId])];
  const rows = data.map((record, i) => '<row r="' + (i + 1) + '">' + record.map((value, col) => {
    const ref = String.fromCharCode(65 + col) + (i + 1);
    const style = i === 0 ? 1 : col === 7 ? 2 : 3;
    return value === "" && i > 0 && col === 7 ? '<c r="' + ref + '" s="2"/>'
      : '<c r="' + ref + '" t="inlineStr" s="' + style + '"><is><t xml:space="preserve">'
        + costXmlText(value) + '</t></is></c>';
  }).join("") + '</row>').join("");
  const widths = [30, 52, 24, 23, 12, 16, 20, 28, 12, 24];
  const cols = widths.map((width, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="'
    + width + '" customWidth="1"' + (i >= 8 ? ' hidden="1"' : '') + '/>').join("");
  const contentType = (path, name) => '<Override PartName="/' + path + '" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.' + name + '+xml"/>';
  const relation = (id, type, target) => '<Relationship Id="' + id + '" Type="' + costOfficeRel + '/' + type + '" Target="' + target + '"/>';
  const relations = (contents) => '<Relationships xmlns="' + costPackage + 'relationships">' + contents + '</Relationships>';
  const font = (attributes = "") => '<font>' + attributes + '<sz val="11"/><name val="Arial"/></font>';
  const fill = (rgb) => '<fill><patternFill patternType="solid"><fgColor rgb="' + rgb + '"/><bgColor indexed="64"/></patternFill></fill>';
  return costZip({
    "[Content_Types].xml": '<Types xmlns="' + costPackage + 'content-types">'
      + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
      + '<Default Extension="xml" ContentType="application/xml"/>'
      + contentType("xl/workbook.xml", "sheet.main") + contentType("xl/styles.xml", "styles")
      + contentType("xl/worksheets/sheet1.xml", "worksheet") + '</Types>',
    "_rels/.rels": relations(relation("rId1", "officeDocument", "xl/workbook.xml")),
    "xl/workbook.xml": '<workbook xmlns="' + costSheetNS + '" xmlns:r="' + costOfficeRel
      + '"><bookViews><workbookView/></bookViews><sheets><sheet name="Себестоимость Ozon" sheetId="1" r:id="rId1"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels": relations(relation("rId1", "worksheet", "worksheets/sheet1.xml")
      + relation("rId2", "styles", "styles.xml")),
    "xl/styles.xml": '<styleSheet xmlns="' + costSheetNS + '"><fonts count="2">' + font() + font('<b/><color rgb="FFFFFFFF"/>')
      + '</fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'
      + fill("FF29483E") + fill("FFFFF1C9") + '</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
      + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
      + '<cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
      + '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>'
      + '<xf numFmtId="0" fontId="0" fillId="3" borderId="0" xfId="0" applyFill="1"/>'
      + '<xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs>'
      + '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
    "xl/worksheets/sheet1.xml": '<worksheet xmlns="' + costSheetNS + '"><dimension ref="A1:J' + data.length + '"/>'
      + '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>'
      + '<selection pane="bottomLeft" activeCell="H2" sqref="H2"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="16"/>'
      + '<cols>' + cols + '</cols><sheetData>' + rows + '</sheetData><autoFilter ref="A1:J' + data.length + '"/></worksheet>',
  });
}

class CostWorkbookError extends Error {}

function costExcelError() {
  return new CostWorkbookError("Не удалось прочитать Excel. Используй файл .xlsx, скачанный из отчёта.");
}

async function costWorkbookFiles(file) {
  if (!/\.xlsx$/i.test(file.name)) throw costExcelError();
  if (file.size > costXlsxBytes) throw new CostWorkbookError("Размер файла Excel должен быть до 12 МБ.");
  const zip = new Uint8Array(await file.arrayBuffer());
  const bytes = new DataView(zip.buffer);
  const u32 = (offset) => bytes.getUint32(offset, true), u16 = (offset) => bytes.getUint16(offset, true);
  let end = zip.length - 22;
  const min = Math.max(0, end - 65535);
  while (end >= min && !(u32(end) === 0x06054b50 && end + 22 + u16(end + 20) === zip.length)) end--;
  if (end < min || u16(end + 4) || u16(end + 6) || u16(end + 8) !== u16(end + 10)) throw costExcelError();
  let offset = u32(end + 16);
  const directoryOffset = offset;
  if (offset + u32(end + 12) !== end) throw costExcelError();
  const parts = new Map(), decoder = new TextDecoder("utf-8", { fatal: true });
  for (let i = 0; i < u16(end + 10); i++) {
    if (offset + 46 > end || u32(offset) !== 0x02014b50) throw costExcelError();
    const nameEnd = offset + 46 + u16(offset + 28), next = nameEnd + u16(offset + 30) + u16(offset + 32);
    if (next > end) throw costExcelError();
    const path = decoder.decode(zip.subarray(offset + 46, nameEnd));
    if (parts.has(path)) throw costExcelError();
    parts.set(path, offset);
    offset = next;
  }
  return async (path, optional) => {
    const entry = parts.get(path);
    if (entry === undefined && optional) return null;
    if (entry === undefined) throw costExcelError();
    const packed = u32(entry + 20), size = u32(entry + 24), local = u32(entry + 42), method = u16(entry + 10);
    if (size > costXlsxBytes || (u16(entry + 8) & 1) || local + 30 > directoryOffset || u32(local) !== 0x04034b50) throw costExcelError();
    const start = local + 30 + u16(local + 26) + u16(local + 28);
    if (start + packed > directoryOffset || ![0, 8].includes(method)) throw costExcelError();
    let content = zip.subarray(start, start + packed);
    if (method === 8) {
      const reader = new Blob([content]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
      content = new Uint8Array(size);
      let position = 0;
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          if (position + value.length > size) throw costExcelError();
          content.set(value, position);
          position += value.length;
        }
      } finally {
        await reader.cancel();
      }
      if (position !== size) throw costExcelError();
    }
    if (content.length !== size || costCrc32(content) !== u32(entry + 16)) throw costExcelError();
    const text = decoder.decode(content);
    if (/<!DOCTYPE|<!ENTITY/i.test(text)) throw costExcelError();
    const xml = new DOMParser().parseFromString(text, "application/xml");
    if (xml.getElementsByTagNameNS("*", "parsererror").length) throw costExcelError();
    return xml;
  };
}

function costExcelDate(value, date1904) {
  const russian = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(value);
  if (russian) return russian[3] + "-" + russian[2].padStart(2, "0") + "-" + russian[1].padStart(2, "0");
  if (/^\d{1,7}$/.test(value)) {
    const origin = Date.UTC(date1904 ? 1904 : 1899, date1904 ? 0 : 11, date1904 ? 1 : 30);
    return new Date(origin + Number(value) * 86400000).toISOString().slice(0, 10);
  }
  return value;
}

async function readCostWorkbook(file, accounts, currency, maxDay) {
  const xml = await costWorkbookFiles(file);
  const all = (node, tag) => Array.from(node?.getElementsByTagNameNS("*", tag) || []);
  const workbook = await xml("xl/workbook.xml");
  const sheet = all(workbook, "sheet").find((node) => node.getAttribute("name") === "Себестоимость Ozon");
  const rels = all(await xml("xl/_rels/workbook.xml.rels"), "Relationship");
  const sheetTarget = rels.find((rel) => rel.getAttribute("Id") === sheet?.getAttributeNS(costOfficeRel, "id"))?.getAttribute("Target");
  if (!sheetTarget || !/^(?:\/xl\/)?worksheets\/[\w.-]+\.xml$/.test(sheetTarget)) throw costExcelError();
  const target = sheetTarget.startsWith("/") ? sheetTarget.slice(1) : "xl/" + sheetTarget;
  const sst = await xml("xl/sharedStrings.xml", true);
  const textRuns = (node) => all(node, "t").filter((part) => part.parentElement.localName !== "rPh")
    .map((part) => part.textContent).join("").replace(/_x([\dA-F]{4})_/gi, (_, code) => String.fromCharCode(parseInt(code, 16)));
  const shared = all(sst, "si").map(textRuns);
  const data = all(await xml(target), "row");
  const date1904 = ["1", "true"].includes(all(workbook, "workbookPr")[0]?.getAttribute("date1904"));
  const accountIds = new Map(accounts.map((account) => [account.slot, account]));
  function cells(row) {
    const columns = new Map();
    for (const cell of all(row, "c")) {
      const column = /^([A-Z]+)\d+$/.exec(cell.getAttribute("r"))?.[1];
      if (!column || columns.has(column)) throw costExcelError();
      const raw = all(cell, "v")[0]?.textContent || "";
      const type = cell.getAttribute("t"), formula = Boolean(all(cell, "f").length);
      const value = type === "s" ? shared[Number(raw)] : type === "inlineStr" ? textRuns(cell) : raw;
      if (value === undefined) throw costExcelError();
      columns.set(column, { value: value.trim(), formula, type });
    }
    return columns;
  }
  const byHeader = new Map([...cells(data[0])].map(([column, cell]) => [cell.value, column]));
  if (costXlsxHeaders.some((header) => !byHeader.has(header))) throw costExcelError();
  const columns = costXlsxHeaders.map((header) => byHeader.get(header));
  const records = [], seen = new Set(), errors = [];
  let skipped = 0;
  for (const row of data.slice(1)) {
    const values = cells(row);
    const c = columns.map((column) => values.get(column) || { value: "" });
    const [, name, article, sku, unitCurrency, , date, price, slotNo, id] = c;
    if (!price.value && !price.formula) {
      if (sku.value) skipped++;
      continue;
    }
    const rowNo = Number(row.getAttribute("r"));
    const slot = Number(slotNo.value), account = accountIds.get(slot);
    const effectiveFrom = costExcelDate(date.value, date1904);
    const unitCost = price.value.replace(",", ".");
    const key = [slot, sku.value, effectiveFrom].join(":");
    const addError = (reason) => { if (errors.length < 6) errors.push("Строка " + rowNo + " — " + reason); };
    const parsedDay = new Date(effectiveFrom + "T00:00:00Z");
    if (!Number.isInteger(rowNo) || rowNo < 2) throw costExcelError();
    if ([sku, unitCurrency, date, price, slotNo, id].some((cell) => cell.formula || ["b", "e"].includes(cell.type))) {
      addError("вставь значения вместо формул и ошибок");
    } else if (!account || !/^[12]$/.test(slotNo.value) || account.clientId !== id.value || unitCurrency.value !== currency) {
      addError("выбери в отчёте кабинет и валюту из файла");
    } else if (!/^[1-9]\d{0,19}$/.test(sku.value) || (sku.value.length > 15 && !["s", "inlineStr", "str"].includes(sku.type))) {
      addError("проверь SKU, длинные SKU должны быть текстом");
    } else if (!/^\d{1,9}(?:\.\d{1,4})?$/.test(unitCost)) {
      addError("введи цену от 0 до 999 999 999, до 4 знаков после запятой");
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(effectiveFrom) || effectiveFrom < "2022-01-01" || effectiveFrom > maxDay
        || !Number.isFinite(+parsedDay) || parsedDay.toISOString().slice(0, 10) !== effectiveFrom) {
      addError("проверь дату начала действия цены");
    } else if (seen.has(key)) {
      addError("на эту дату уже есть строка с ценой для того же SKU и кабинета");
    } else {
      seen.add(key);
      records.push({ slot, clientId: id.value, sku: sku.value, currency, effectiveFrom, unitCost,
        row: rowNo, product: name.value || article.value || "SKU " + sku.value, legalEntity: account.legalEntity });
      if (records.length > costXlsxLimit) throw new CostWorkbookError("За одну загрузку можно применить до " + costXlsxLimit + " цен.");
    }
  }
  if (errors.length) throw new CostWorkbookError(errors.join(". ") + ".");
  if (!records.length) throw new CostWorkbookError("В Excel нет заполненных цен. Введи их в столбец «Себестоимость за единицу».");
  return { records, skipped };
}


const profitabilityPercent = new Intl.NumberFormat("ru-RU", { style: "percent", maximumFractionDigits: 1, signDisplay: "negative" });

function salesProfitability(sales, accrued, cost) {
  const ratio = sales > 0n ? Number(accrued - (cost ?? 0n)) / Number(sales) : null;
  const numerator = cost === null ? "Начислено" : "(Начислено − себестоимость)";
  return { ratio, text: ratio === null ? "—" : profitabilityPercent.format(ratio),
    formula: numerator + " ÷ продажи после возвратов × 100%" };
}

async function refreshOzonCosting(report, entry, signal, includeCatalog = true) {
  const params = new URLSearchParams({ from: report.from, to: report.to, catalog: includeCatalog ? "1" : "0" });
  const result = await readJson(await apiFetch("/api/costs/ozon/" + entry.account.slot + "?" + params, {
    method: "POST", signal,
  }));
  const items = new Map((entry.costing || []).flatMap((bucket) => bucket.items
    .map((item) => [bucket.currency + ":" + item.sku, item])));
  const withNames = (buckets) => buckets.map((bucket) => ({
    ...bucket,
    items: bucket.items.map((item) => {
      const old = items.get(bucket.currency + ":" + item.sku);
      return { ...item, name: item.name || old?.name, article: item.article || old?.article };
    }),
  }));
  entry.costing = withNames(result.costing);
  entry.schemeCosting = Object.fromEntries(Object.entries(result.byScheme || {}).map(([scheme, buckets]) => [scheme, withNames(buckets)]));
  entry.costError = null;
}

function addPeriodCosts(costs, bucket, monthly) {
  for (const [day, amount] of Object.entries(bucket.costByDay || {})) {
    const key = monthly ? day.slice(0, 7) : day;
    costs.set(key, (costs.get(key) ?? 0n) + arithmetic(amount));
  }
}

function mergeOzonCosting(groups) {
  if (groups.some((group) => !Array.isArray(group))) return undefined;
  const totals = new Map();
  for (const bucket of groups.flat()) {
    const { currency } = bucket;
    if (!totals.has(currency)) {
      totals.set(currency, { currency, knownCost: 0n, costByDay: new Map(), missingUnits: 0, unmatchedReturns: 0, incompleteRows: 0, items: new Map() });
    }
    const target = totals.get(currency);
    target.knownCost += arithmetic(bucket.knownCost);
    addPeriodCosts(target.costByDay, bucket, false);
    target.missingUnits += bucket.missingUnits;
    target.unmatchedReturns += bucket.unmatchedReturns;
    target.incompleteRows += bucket.incompleteRows;
    for (const item of bucket.items) {
      const existing = target.items.get(item.sku);
      if (!existing) {
        target.items.set(item.sku, { ...item });
        continue;
      }
      existing.sold += item.sold;
      existing.returned += item.returned;
      existing.missingUnits += item.missingUnits;
      if (item.missingSince && (!existing.missingSince || item.missingSince < existing.missingSince)) {
        existing.missingSince = item.missingSince;
      }
    }
  }
  return [...totals.values()].map((bucket) => {
    const items = [...bucket.items.values()];
    return { ...bucket, items, knownCost: amountText(bucket.knownCost),
      costByDay: Object.fromEntries([...bucket.costByDay].map(([day, cost]) => [day, amountText(cost)])),
      missingSkus: items.filter((item) => item.missingSince).length };
  });
}

function createCostPanel(onCostsUpdated = () => {}) {
  const form = one("#cost-form"), fields = form.elements, button = one("button", form);
  const panel = one("#cost-panel"), titleCount = one("#cost-count"), notes = one("#cost-availability");
  const metrics = one("#cost-metrics"), tbody = one("#cost-items"), status = one("#cost-status");
  const excel = one("#cost-excel"), download = one("#cost-excel-download"), upload = one("#cost-excel-upload");
  const fileInput = one("#cost-excel-file"), excelStatus = one("#cost-excel-status"), preview = one("#cost-excel-preview");
  const previewRows = one("#cost-excel-rows"), previewSummary = one("#cost-excel-summary");
  const apply = one("#cost-excel-apply"), cancel = one("#cost-excel-cancel");
  const profitability = element("div", undefined, "metric metric-profitability");
  const profitList = element("dl");
  const profitLabel = element("dt", "ROI");
  const profitValue = element("dd"), profitHint = element("small");
  profitList.append(profitLabel, profitValue);
  profitability.append(profitList, profitHint);
  const drafts = new Map();
  const dayFormat = new Intl.DateTimeFormat("ru-RU", { dateStyle: "short", timeZone: "UTC" });
  const shortDay = (day) => dayFormat.format(new Date(day + "T00:00:00Z"));
  const todayMoscow = new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
  fields.effectiveFrom.max = todayMoscow;
  let activeReport, activeCurrency, activeNet, activeSales, activeFilter, activeScope, activeEntries = [];
  let chosenDate = false, saving = false;
  let staged, fileRead = 0, reading = false, downloadUrl;

  function message(value, kind = "") {
    status.dataset.state = kind;
    status.textContent = value;
  }

  function excelMessage(value, kind = "") {
    excelStatus.dataset.state = kind;
    excelStatus.textContent = value;
  }

  function clearPreview() {
    staged = undefined;
    preview.hidden = true;
    previewRows.replaceChildren();
  }

  function excelControls() {
    upload.disabled = saving || reading;
    apply.disabled = saving || reading || !staged;
    cancel.disabled = saving;
  }

  function updateDownload(items) {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    downloadUrl = undefined;
    const missing = items.filter((item) => item.missingSince);
    download.hidden = !missing.length;
    if (!missing.length) {
      download.removeAttribute("href");
      return;
    }
    downloadUrl = URL.createObjectURL(costWorkbook(missing, activeCurrency));
    download.href = downloadUrl;
    download.download = "denis-sebestoimost-ozon-" + activeReport.from + "_" + activeReport.to + "-" + activeCurrency + ".xlsx";
  }

  upload.addEventListener("click", () => fileInput.click());
  cancel.addEventListener("click", () => {
    clearPreview();
    excelMessage("");
    upload.focus();
  });
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    fileInput.value = "";
    if (!file || saving) return;
    const read = ++fileRead, currency = activeCurrency;
    const accounts = activeEntries.map((entry) => entry.account).filter((account) => account.marketplace === "ozon");
    clearPreview();
    reading = true;
    excelControls();
    excelMessage("Проверяем Excel…");
    try {
      const value = await readCostWorkbook(file, accounts, currency, todayMoscow);
      if (read !== fileRead) return;
      const format = new Intl.NumberFormat("ru-RU", { style: "currency", currency, maximumFractionDigits: 4 });
      for (const price of value.records) {
        const row = element("tr");
        for (const cell of [price.row, price.product + " · " + price.sku, price.legalEntity, shortDay(price.effectiveFrom), format.format(price.unitCost)]) {
          row.append(element("td", String(cell)));
        }
        previewRows.append(row);
      }
      staged = value;
      previewSummary.textContent = "Цен к применению — " + value.records.length + " · пустых строк — " + value.skipped
        + ". Цена на ту же дату будет обновлена.";
      apply.textContent = "Применить цены · " + value.records.length;
      preview.hidden = false;
      excelMessage("");
    } catch (error) {
      if (read === fileRead) excelMessage(error instanceof CostWorkbookError ? error.message : costExcelError().message, "error");
    } finally {
      if (read === fileRead) {
        reading = false;
        excelControls();
      }
    }
  });

  function progressButton() {
    button.disabled = saving || !drafts.size;
    button.textContent = saving ? "Сохраняем…" : drafts.size ? "Сохранить цены · " + drafts.size : "Сохранить цены";
  }

  fields.effectiveFrom.addEventListener("input", () => { chosenDate = true; });
  fields.search.addEventListener("input", paintRows);
  fields.search.addEventListener("keydown", (event) => {
    if (event.key === "Enter") event.preventDefault();
  });
  fields.missingOnly.addEventListener("change", paintRows);

  function availableItems() {
    return activeEntries.flatMap((entry) => {
      const bucket = entry.costing?.find((value) => value.currency === activeCurrency);
      return (bucket?.items || []).map((item) => ({ ...item, account: entry.account }));
    }).sort((a, b) => Number(Boolean(b.missingSince)) - Number(Boolean(a.missingSince))
      || (b.sold + b.returned) - (a.sold + a.returned) || a.sku.localeCompare(b.sku));
  }

  function paintRows() {
    if (!activeReport || form.hidden) return;
    tbody.replaceChildren();
    const exactPrice = new Intl.NumberFormat("ru-RU", { style: "currency", currency: activeCurrency, maximumFractionDigits: 4 });
    const money = reportMoney(activeCurrency);
    const quantity = new Intl.NumberFormat("ru-RU");
    const find = fields.search.value.trim().toLocaleLowerCase("ru");
    const visible = availableItems().filter((item) => (!fields.missingOnly.checked || item.missingSince)
      && [item.name, item.article, item.sku, item.account.legalEntity].some((value) => value?.toLocaleLowerCase("ru").includes(find)));
    for (const item of visible) {
      const row = element("tr"), product = element("td"), price = element("td"), edit = element("td");
      const link = element("a", item.name || item.article || "Товар Ozon", "cost-product");
      link.href = "https://www.ozon.ru/context/detail/id/" + item.sku;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      product.append(link, element("span", (item.article && item.article !== link.textContent ? item.article + " · " : "")
        + "SKU " + item.sku, "cost-sku"));
      if (item.latestCost === null) price.textContent = "—";
      else {
        const exact = exactPrice.format(item.latestCost);
        price.textContent = activeCurrency === "RUB" ? money(arithmetic(item.latestCost)) : exact;
        price.title = exact + (item.latestFrom ? " · действует с " + shortDay(item.latestFrom) : "");
      }
      const identity = item.account.slot + ":" + activeCurrency + ":" + item.sku;
      const currency = activeCurrency;
      const input = element("input");
      input.type = "text";
      input.inputMode = "decimal";
      input.autocomplete = "off";
      input.placeholder = "—";
      input.maxLength = 14;
      input.value = drafts.get(identity)?.unitCost || "";
      input.disabled = saving;
      input.setAttribute("aria-label", "Себестоимость " + (item.name || item.article || "SKU " + item.sku) + " · " + item.account.legalEntity
        + " · кабинет " + item.account.slot);
      input.addEventListener("input", () => {
        const unitCost = input.value.trim();
        if (unitCost) drafts.set(identity, { slot: item.account.slot, sku: item.sku, currency, unitCost });
        else drafts.delete(identity);
        message("");
        progressButton();
      });
      edit.append(input);
      row.append(product, element("td", item.account.legalEntity), element("td", quantity.format(item.sold)),
        element("td", quantity.format(item.returned)), element("td", item.missingSince ? shortDay(item.missingSince) : "—",
          item.missingSince ? "cost-missing" : ""), price, edit);
      tbody.append(row);
    }
    if (!visible.length) {
      const row = element("tr"), cell = element("td", find ? "По запросу ничего не нашлось." : "Все цены для выбранного периода заполнены.", "cost-empty");
      cell.colSpan = 7;
      row.append(cell);
      tbody.append(row);
    }
  }

  function paint() {
    if (!activeReport) return;
    activeEntries = entriesForSchemes(activeReport.entries, activeFilter);
    const entries = activeEntries;
    const ozon = entries.filter((entry) => entry.account.marketplace === "ozon");
    const ready = ozon.filter((entry) => Array.isArray(entry.costing));
    const buckets = ready.flatMap((entry) => entry.costing).filter((bucket) => bucket.currency === activeCurrency);
    const items = availableItems();
    const missing = buckets.reduce((total, bucket) => total + bucket.missingSkus, 0);
    const missingUnits = buckets.reduce((total, bucket) => total + bucket.missingUnits, 0);
    const unknownReturns = buckets.reduce((total, bucket) => total + bucket.unmatchedReturns, 0);
    const incompleteRows = buckets.reduce((total, bucket) => total + bucket.incompleteRows, 0);
    const knownCost = buckets.reduce((total, bucket) => total + arithmetic(bucket.knownCost), 0n);
    const complete = ready.length > 0 && ready.length === entries.length && !missing && !unknownReturns && !incompleteRows
      && !ready.some((entry) => entry.costError);
    const margin = complete ? activeNet - knownCost : null;
    const { ratio, text, formula } = salesProfitability(activeSales, activeNet, complete ? knownCost : null);
    profitLabel.title = "ROI. " + formula;
    profitValue.textContent = text;
    profitValue.dataset.negative = String(ratio !== null && ratio < 0);
    profitValue.dataset.long = String(text.length >= 17);
    profitHint.textContent = ratio === null ? "Продажи ≤ 0" : "";
    const money = reportMoney(activeCurrency);

    panel.dataset.missing = String(missing > 0);
    const countText = ready.length ? "Без себестоимости " + missing + " из " + items.length + " товарных позиций"
      + (missingUnits ? " · " + missingUnits + " шт. в операциях" : "") : "";
    if (titleCount.textContent !== countText) titleCount.textContent = countText;
    metrics.replaceChildren();
    if (ready.length) {
      for (const [label, value] of [
        [complete ? "Себестоимость" : "Учтённая себестоимость", money(knownCost)],
        ["Маржа после себестоимости", margin === null ? "—" : money(margin)],
      ]) {
        const item = element("dl", undefined, "cost-metric");
        item.append(element("dt", label), element("dd", value));
        metrics.append(item);
      }
    }

    const details = [];
    if (!ozon.length || ozon.length < entries.length) details.push("В этом отчёте себестоимость доступна для Ozon.");
    if (ozon.some((entry) => entry.costError)) details.push(ozon.find((entry) => entry.costError).costError);
    else if (ozon.length > ready.length) details.push("Загружаем товары Ozon.");
    if (unknownReturns) details.push("Для " + unknownReturns + " шт. в возвратах не удалось определить себестоимость исходной продажи.");
    if (incompleteRows) details.push("В " + incompleteRows + " строках Ozon отсутствует SKU или количество.");
    notes.textContent = details.join(" ");
    excel.hidden = !ready.length;
    updateDownload(items);
    excelControls();
    form.hidden = !items.length;
    if (!chosenDate) {
      const earliest = items.filter((item) => item.missingSince).map((item) => item.missingSince).sort()[0];
      fields.effectiveFrom.value = earliest && earliest < activeReport.from ? earliest : activeReport.from;
    }
    progressButton();
    paintRows();
    return complete ? buckets : null;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!drafts.size || saving || !form.reportValidity()) return;
    if (drafts.size > 200) {
      message("За одно сохранение можно заполнить до 200 цен.", "error");
      return;
    }
    await persistPrices([...drafts.values()], fields.effectiveFrom.value);
  });

  apply.addEventListener("click", async () => {
    if (!staged || saving || reading) return;
    const prices = staged.records.map(({ product, legalEntity, ...price }) => price);
    await persistPrices(prices);
  });

  async function persistPrices(prices, effectiveFrom) {
    const report = activeReport, currency = activeCurrency, scope = activeScope;
    const importing = effectiveFrom === undefined;
    const feedback = importing ? excelMessage : message;
    const stillActive = () => activeReport === report && activeCurrency === currency && activeScope === scope;
    const slots = new Set(prices.map((price) => price.slot));
    let saved = false;
    saving = true;
    feedback(importing ? "Сохраняем цены…" : "");
    paint();
    try {
      const response = await apiFetch(importing ? "/api/costs/ozon/import" : "/api/costs/ozon", { method: "PUT", headers: { "content-type": "application/json" },
        body: JSON.stringify({ effectiveFrom, prices }) });
      const result = await readJson(response);
      saved = true;
      if (stillActive()) {
        if (importing) clearPreview();
        else drafts.clear();
      }
      const refreshed = await Promise.allSettled(report.entries
        .filter((entry) => entry.account.marketplace === "ozon" && slots.has(entry.account.slot))
        .map(async (entry) => {
          try {
            await refreshOzonCosting(report, entry, undefined, false);
          } catch (error) {
            entry.costError = showError(error);
            throw error;
          }
        }));
      if (stillActive()) {
        const failed = refreshed.some((entry) => entry.status === "rejected");
        feedback(failed ? "Цены сохранены. Обнови отчёт, чтобы пересчитать суммы." :
          "Сохранено цен: " + result.saved + (importing ? " · отчёт пересчитан" : " · действует с " + shortDay(result.effectiveFrom)),
          failed ? "" : "ok");
      }
    } catch (error) {
      if (stillActive()) feedback(saved ? "Цены сохранены. Обнови отчёт, чтобы пересчитать суммы." : showError(error), "error");
    } finally {
      saving = false;
      if (activeReport) paint();
      if (saved && activeReport === report) onCostsUpdated();
    }
  }

  return {
    profitability,
    render(report, currency, net, sales, filter = {}) {
      const scope = JSON.stringify([filter.includeShared,
        ...report.entries.map((entry) => filter.selection?.get(accountKey(entry.account)) || ozonSchemes)]);
      if (activeReport !== report) panel.open = false;
      if (activeReport !== report || activeCurrency !== currency || activeScope !== scope) {
        fileRead++;
        reading = false;
        clearPreview();
        excelMessage("");
        drafts.clear();
        chosenDate = false;
        fields.search.value = "";
        fields.missingOnly.checked = true;
        message("");
      }
      activeReport = report;
      activeCurrency = currency;
      activeNet = net;
      activeSales = sales;
      activeFilter = filter;
      activeScope = scope;
      return paint();
    },
  };
}


const catalog = {
  ozon: { title: "Ozon", id: "Client ID", key: "API-ключ",
    hint: "В Ozon Seller открой «Настройки», затем «Seller API». Нужен ключ с доступом к финансам.",
    link: "https://docs.ozon.ru/global/api/intro/",
    report: "Продажи Ozon показаны по сумме реализации за вычетом возвратов." },
  wb: { title: "Wildberries", id: "", key: "Токен WB API",
    hint: "В WB Партнёры откройте «Интеграции по API». Нужен базовый токен с доступом к «Финансам». Лимит детализации — два запроса в сутки на кабинет.",
    link: "https://dev.wildberries.ru/docs/openapi/documents-and-accounting",
    report: "Дневные отчёты реализации WB. Продажи указаны с учётом возвратов. Комиссия включена в расходы." },
  yandex: { title: "Яндекс Маркет", id: "Business ID", key: "API-ключ",
    hint: "В настройках Маркета открой «API и модули». Нужны ID кабинета и ключ с правом «Просмотр финансовой информации и отчётности».",
    link: "https://yandex.ru/dev/market/partner-api/doc/ru/concepts/api-key",
    report: "Отчёт по платежам Яндекс Маркета по датам транзакций. Удержания отражены в суммах отчёта." },
};

const one = (selector, root = document) => root.querySelector(selector);
const element = (name, value, className) => {
  const node = document.createElement(name);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
};

function marketIcon(marketplace, describe = false) {
  const icon = element("img", undefined, "market-icon");
  icon.src = marketIconURL(marketplace);
  icon.alt = describe ? catalog[marketplace].title : "";
  if (describe) icon.title = icon.alt;
  return icon;
}

function showMarketIcons(container, accounts) {
  const marketplaces = new Set(accounts.map((account) => account.marketplace));
  container.replaceChildren(...[...marketplaces].map((marketplace) => marketIcon(marketplace, true)));
}

async function readJson(response) {
  if (response.status === 401 || response.redirected) throw new Error("Сеанс завершился. Обновите страницу для повторного входа.");
  const content = await response.json();
  if (!response.ok) throw new Error(content.error || "Запрос не выполнен.");
  return content;
}

const showError = (error) => error instanceof SyntaxError || error instanceof TypeError
  ? "Сервис недоступен. Попробуй ещё раз." : error.message;

let financePlan;
async function getConnections() {
  const [result, plan] = await Promise.all([
    apiFetch("/api/connections", { cache: "no-store" }).then(readJson),
    apiFetch("/api/finance-settings", { cache: "no-store" }).then(readJson).catch((error) => ({ error: showError(error) })),
  ]);
  financePlan = plan;
  return result.accounts;
}

function taxRate(account) {
  return financePlan.rates.find((rate) => rate.marketplace === account.marketplace && rate.clientId === account.clientId)?.basisPoints ?? 0;
}


const arithmetic = (value) => {
  const match = /^(-?)([0-9]+)(?:\.([0-9]+))?$/.exec(String(value ?? "0"));
  if (!match) return 0n;
  const [, sign, units, rest = ""] = match;
  const absolute = BigInt(units) * 1000000000n + BigInt(rest.padEnd(9, "0").slice(0, 9));
  return sign ? -absolute : absolute;
};
function amountText(value) {
  const absolute = value < 0n ? -value : value;
  return (value < 0n ? "-" : "") + (absolute / 1000000000n) + "." + String(absolute % 1000000000n).padStart(9, "0");
}
function reportMoney(currency) {
  const rounding = currency === "RUB" ? { minimumFractionDigits: 0, maximumFractionDigits: 0, signDisplay: "negative" } : {};
  const format = new Intl.NumberFormat("ru-RU", { style: "currency", currency, ...rounding });
  return (amount) => amount === null ? "—" : format.format(amountText(amount));
}
function emptyMetrics(returnsKnown, commissionKnown) {
  return { sales: 0n, returns: returnsKnown ? 0n : null, commission: commissionKnown ? 0n : null, other: 0n, net: 0n };
}
function aggregate(target, raw) {
  for (const key of ["sales", "returns", "commission", "other", "net"]) {
    if (target[key] !== null) target[key] += arithmetic(raw[key]);
  }
}
function emulateWait(delay, controller) {
  if (controller.signal.aborted) return Promise.resolve();
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      controller.signal.removeEventListener("abort", finish);
      resolve();
    };
    const timer = setTimeout(finish, delay);
    controller.signal.addEventListener("abort", finish, { once: true });
  });
}

const accountKey = (account) => account.marketplace + ":" + account.slot;
const ozonSchemes = ["fbo", "fbs"];
const netSales = (row) => row.sales + (row.returns ?? 0n);

function hasOzonSchemes(entry) {
  return entry.account.marketplace === "ozon" && entry.days?.some((day) => day.schemes);
}

function allocateShared(entry, currency) {
  const months = new Map();
  for (const day of entry.monthDays || entry.days) {
    const month = day.day.slice(0, 7);
    if (!months.has(month)) months.set(month, { fbo: 0n, fbs: 0n });
    const turnover = months.get(month);
    for (const scheme of ozonSchemes) {
      for (const row of day.schemes?.[scheme] || []) {
        if (row.currency === currency) turnover[scheme] += arithmetic(row.sales) + arithmetic(row.returns);
      }
    }
  }
  const allocation = { present: false, original: 0n, fbo: 0n, fbs: 0n, remainder: 0n, ratios: new Set() };
  const days = entry.days.map((day) => {
    const shared = day.schemes?.other?.find((row) => row.currency === currency);
    if (!shared) return day;
    allocation.present = true;
    const month = day.day.slice(0, 7);
    const turnover = months.get(month);
    const fbo = turnover.fbo > 0n ? turnover.fbo : 0n;
    const fbs = turnover.fbs > 0n ? turnover.fbs : 0n;
    const amount = arithmetic(shared.net);
    allocation.original += amount;
    if (!amount || entry.monthError || fbo + fbs === 0n
        || arithmetic(shared.sales) || arithmetic(shared.returns) || arithmetic(shared.commission)) {
      allocation.remainder += amount;
      return day;
    }
    const total = fbo + fbs;
    // Round one share at the report's internal precision and assign the exact balance to FBS.
    const share = (amount * fbo + (amount < 0n ? -total : total) / 2n) / total;
    const portions = { fbo: share, fbs: amount - share };
    allocation.ratios.add(Number(fbo) / Number(total));
    const schemes = { ...day.schemes, other: day.schemes.other.filter((row) => row !== shared) };
    for (const scheme of ozonSchemes) {
      const value = portions[scheme];
      allocation[scheme] += value;
      if (!value) continue;
      const adjustment = { currency, sales: "0", returns: "0", commission: "0", net: amountText(value), other: amountText(value) };
      schemes[scheme] = [...(schemes[scheme] || []), adjustment];
    }
    return { ...day, schemes };
  });
  return { ...entry, days, allocation, source: entry };
}

function ozonSchemeEntry(entry, groups) {
  const schemes = groups.filter((group) => group !== "other");
  const costing = groups.map((group) => entry.schemeCosting?.[group]);
  return { ...entry, scheme: schemes.length < 2 ? schemes[0] || "other" : undefined,
    days: entry.days.map((day) => ({ day: day.day, totals: groups.flatMap((group) => day.schemes?.[group] || []) })),
    costing: costing.length === 1 ? costing[0] : mergeOzonCosting(costing) };
}

function entriesForSchemes(entries, { selection, includeShared = true, currency } = {}) {
  return entries.flatMap((source) => {
    const picked = selection?.get(accountKey(source.account));
    if (!hasOzonSchemes(source)) return picked?.length === 0 ? [] : [source];
    const entry = includeShared && currency && !source.allocation ? allocateShared(source, currency) : source;
    const schemes = picked || ozonSchemes;
    const hasShared = entry.days.some((day) => day.schemes?.other?.some((row) => !currency || row.currency === currency));
    if (schemes.length === ozonSchemes.length && (includeShared || !hasShared)) return [entry];
    const groups = includeShared && hasShared && !schemes.length ? ["other"] : schemes;
    return groups.length ? [ozonSchemeEntry(entry, groups)] : [];
  });
}

function createAccountPicker(onChange) {
  const details = one("#account-picker"), summary = one("summary", details);
  const all = one("#choose-all"), groups = one("#picker-groups"), caption = one("#picker-value");
  const icons = one("#picker-markets");
  const selected = new Set(), options = new Map(), groupControls = [];
  let accounts = [];

  function setChecks() {
    all.checked = accounts.length > 0 && selected.size === accounts.length;
    all.indeterminate = selected.size > 0 && !all.checked;
    for (const [key, box] of options) box.checked = selected.has(key);
    for (const { keys, box } of groupControls) {
      const count = keys.filter((key) => selected.has(key)).length;
      box.checked = count === keys.length;
      box.indeterminate = count > 0 && !box.checked;
    }
    showMarketIcons(icons, accounts.filter((account) => selected.has(accountKey(account))));
    if (!accounts.length) caption.textContent = "Нет подключённых кабинетов";
    else if (!selected.size) caption.textContent = "Выбери кабинеты";
    else if (selected.size === 1) caption.textContent = accounts.find((account) => selected.has(accountKey(account))).legalEntity;
    else caption.textContent = all.checked ? "Все кабинеты · " + selected.size : "Выбрано кабинетов · " + selected.size;
  }
  function change(keys, checked) {
    for (const key of keys) {
      if (checked) selected.add(key);
      else selected.delete(key);
    }
    setChecks();
    onChange();
  }
  all.addEventListener("change", () => change(accounts.map(accountKey), all.checked));
  document.addEventListener("pointerdown", (event) => {
    if (details.open && !details.contains(event.target)) details.open = false;
  });
  details.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && details.open) {
      details.open = false;
      summary.focus();
    }
  });
  function checkbox(title, hint, className, marketplace) {
    const label = element("label", undefined, "picker-option" + (className ? " " + className : ""));
    const box = element("input");
    box.type = "checkbox";
    label.append(box, element("span", title));
    if (hint) {
      const subtitle = element("small", undefined, "market-label");
      if (marketplace) subtitle.append(marketIcon(marketplace));
      subtitle.append(element("span", hint));
      label.append(subtitle);
    }
    return { label, box };
  }

  return {
    get checked() { return accounts.filter((account) => selected.has(accountKey(account))); },
    close() { details.open = false; },
    contains(target) { return details.contains(target); },
    load(entries, preferred) {
      accounts = entries;
      const eligible = new Set(accounts.map(accountKey));
      const requested = preferred.filter((key) => eligible.has(key));
      for (const key of requested.length ? requested : eligible) selected.add(key);
      all.disabled = !accounts.length;
      const byEntity = new Map();
      for (const account of accounts) {
        const key = account.legalEntity.trim().replace(/\s+/g, " ").toLocaleLowerCase("ru");
        if (!byEntity.has(key)) byEntity.set(key, []);
        byEntity.get(key).push(account);
      }
      for (const entries of byEntity.values()) {
        const group = element("div", undefined, "picker-group");
        const title = entries[0].legalEntity;
        if (entries.length > 1) {
          const keys = entries.map(accountKey);
          const control = checkbox(title, "Все кабинеты", "group-toggle");
          control.box.addEventListener("change", () => change(keys, control.box.checked));
          groupControls.push({ keys, box: control.box });
          group.append(control.label);
        }
        for (const account of entries) {
          const platform = catalog[account.marketplace].title, key = accountKey(account);
          const solo = entries.length === 1;
          const control = checkbox(solo ? title : platform, solo ? platform : "Кабинет " + account.slot, "", account.marketplace);
          control.box.setAttribute("aria-label", title + " · " + platform + " · кабинет " + account.slot);
          control.box.addEventListener("change", () => change([key], control.box.checked));
          options.set(key, control.box);
          group.append(control.label);
        }
        groups.append(group);
      }
      if (!entries.length) groups.append(element("p", "Подключи кабинет в настройках.", "picker-empty"));
      setChecks();
    },
  };
}

function summarizeAccounts(entries, currency, mode) {
  const snapshots = entries.map((entry) => ({
    ...entry,
    amounts: entry.days?.flatMap((day) => day.totals.filter((totals) => totals.currency === currency)
      .map((totals) => ({ day: day.day, totals }))) ?? [],
  }));
  const contributors = snapshots.filter((entry) => entry.amounts.length);
  const hasReturns = (entry) => entry.account.marketplace !== "wb" || entry.amounts.some(({ totals }) => totals.returns != null);
  const hasCommission = (entry) => entry.account.marketplace === "ozon";
  const returns = contributors.filter(hasReturns).length;
  const commission = contributors.filter(hasCommission).length;
  const totals = emptyMetrics(returns > 0, commission > 0), rows = new Map();
  for (const entry of contributors) {
    entry.totals = emptyMetrics(hasReturns(entry), hasCommission(entry));
    for (const { day, totals: values } of entry.amounts) {
      const key = mode === "year" ? day.slice(0, 7) : day;
      if (!rows.has(key)) rows.set(key, emptyMetrics(returns > 0, commission > 0));
      aggregate(rows.get(key), values);
      aggregate(totals, values);
      aggregate(entry.totals, values);
    }
  }
  return { totals, rows: new Map([...rows].sort(([a],[b]) => a.localeCompare(b))),
    snapshots, returns, commission, contributors: contributors.length };
}

const kopeck = 10000000n;
function taxForSales(sales, basisPoints) {
  if (sales <= 0n) return 0n;
  const divisor = 10000n * kopeck;
  return (sales * BigInt(basisPoints) + divisor / 2n) / divisor * kopeck;
}

function fixedExpenseForPeriod(kopecks, from, to) {
  const first = new Date(from + "T00:00:00Z");
  const last = new Date(to + "T00:00:00Z");
  const start = first.getUTCFullYear() * 12 + first.getUTCMonth();
  const end = last.getUTCFullYear() * 12 + last.getUTCMonth();
  // Cumulative rounding keeps the sum of daily charges equal to the monthly bill.
  function through(date, days) {
    const length = BigInt(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate());
    return (BigInt(kopecks) * BigInt(days) + length / 2n) / length;
  }
  const amount = BigInt(end - start) * BigInt(kopecks)
    + through(last, last.getUTCDate()) - through(first, first.getUTCDate() - 1);
  return amount * kopeck;
}

function rankTags(tags, office) {
  const turnover = tags.reduce((sum, tag) => sum + (tag.sales > 0n ? tag.sales : 0n), 0n);
  const withCost = tags.every((tag) => tag.cost !== null);
  let running = 0n, assigned = 0n;
  for (const tag of tags) {
    if (tag.sales > 0n) running += tag.sales;
    const share = turnover ? office * running / turnover : 0n;
    tag.profit = tag.net - tag.tax - (share - assigned) - (withCost ? tag.cost : 0n);
    assigned = share;
  }
  return tags.sort((a, b) => a.profit === b.profit ? 0 : a.profit > b.profit ? -1 : 1);
}

function reportFinance(report, snapshots, currency, costBuckets) {
  const money = reportMoney(currency);
  const lines = element("div");
  let tax = 0n, fixed = 0n, accrued = 0n;
  if (financePlan.error) {
    lines.append(element("p", "Не удалось загрузить налог и расходы на офис."));
    return { tax: null, fixed: null, result: null, lines };
  }
  for (const { account, totals } of snapshots) {
    if (!totals) continue;
    accrued += totals.net;
    const rate = taxRate(account);
    const sales = netSales(totals);
    const amount = taxForSales(sales, rate);
    tax += amount;
    if (rate) {
      const title = catalog[account.marketplace].title + " · " + account.legalEntity;
      lines.append(element("p", title + " · " + money(sales) + " × " + (rate / 100).toLocaleString("ru-RU") + "% = " + money(amount)));
    }
  }
  if (currency === "RUB") {
    for (const item of financePlan.expenses) {
      const amount = fixedExpenseForPeriod(item.kopecks, report.from, report.to);
      fixed += amount;
      lines.append(element("p", item.name + " · " + money(amount)));
    }
  } else if (financePlan.expenses.length) {
    lines.append(element("p", "Офис учитывается только в отчёте в рублях."));
  }
  const cost = costBuckets?.reduce((sum, bucket) => sum + arithmetic(bucket.knownCost), 0n);
  const result = accrued - tax - fixed - (cost ?? 0n);
  return { tax, fixed, cost, result, lines };
}

function metricContent(label, value, money) {
  const list = element("dl");
  const amount = element("dd", money(value));
  amount.dataset.negative = String(value !== null && value < 0n);
  amount.dataset.long = String(amount.textContent.length >= 17);
  list.append(element("dt", label), amount);
  return list;
}

function metricBreakdown(title, amount, rows, money) {
  const details = element("details", undefined, "metric-breakdown");
  const summary = element("summary", undefined, "metric");
  const popup = element("div", undefined, "panel metric-popup");
  const list = element("dl");
  summary.append(metricContent(title, amount, money));
  for (const [label, value] of rows) {
    const row = element("div", undefined, label === title ? "metric-total" : "");
    row.append(element("dt", label), element("dd", money(value)));
    list.append(row);
  }
  popup.append(list);
  details.append(summary, popup);
  details.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") details.open = true;
  });
  details.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !popup.contains(document.activeElement)) details.open = false;
  });
  summary.addEventListener("click", (event) => {
    if (event.detail && event.pointerType !== "touch" && details.matches(":hover") && details.open) event.preventDefault();
  });
  details.addEventListener("focusout", (event) => {
    if (!details.contains(event.relatedTarget) && !details.matches(":hover")) details.open = false;
  });
  details.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      details.open = false;
      summary.focus();
    }
  });
  return { details, popup };
}

function salesBreakdown(totals, money) {
  const sales = netSales(totals);
  const { details } = metricBreakdown("Продажи", sales, [
    ["Продажи до возвратов", totals.sales],
    ["Возвраты", totals.returns],
    ["Продажи", sales],
  ], money);
  return details;
}

function costBreakdown(totals, finance, money, commission, contributors) {
  const { tax, fixed, cost, result, lines } = finance;
  const total = result === null ? null : result - netSales(totals);
  const commissionTitle = commission && commission < contributors ? "Комиссия (" + commission + " из " + contributors + ")" : "Комиссия";
  const { details, popup } = metricBreakdown("Все затраты", total, [
    [commissionTitle, totals.commission],
    ["Прочее по площадкам", totals.other],
    ["Налог", tax === null ? null : -tax],
    ["Офис", fixed === null ? null : -fixed],
    ["Себестоимость", cost === undefined ? null : -cost],
    ["Все затраты", total],
    ["Прибыль", result],
  ], money);
  if (commission < contributors) popup.append(element("p", "У остальных кабинетов комиссия входит в прочие расходы площадок."));
  if (cost === undefined) popup.append(element("p", "Себестоимость не учтена. Для расчёта нужны данные по всем выбранным товарам."));
  popup.append(lines);
  const settings = element("a", "Настроить налог и офис");
  settings.href = apiOrigin + "/auth/settings#finance-form";
  popup.append(settings);
  return details;
}

function dashboardPage() {
  document.addEventListener("pointerdown", (event) => {
    const details = one(".metric-breakdown[open]");
    if (details && !details.contains(event.target)) details.open = false;
  });
  const form = one("#filters"), fields = form.elements, button = one("#submit-report");
  const latest = new Date(Date.now() - 21 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const saved = new URLSearchParams(location.search);
  const savedDate = saved.get("date") || "";
  const numberYear = Number(latest.slice(0, 4));
  fields.day.value = latest;
  fields.day.max = latest;
  fields.month.value = latest.slice(0, 7);
  fields.month.max = latest.slice(0, 7);
  for (let year = numberYear; year >= 2022; year--) fields.year.add(new Option(year, year));
  const savedMode = saved.get("period");
  if (["day", "month", "year"].includes(savedMode)) {
    fields.period.value = savedMode;
    const anchors = { day: /^\d{4}-\d{2}-\d{2}$/, month: /^\d{4}-\d{2}$/, year: /^\d{4}$/ };
    if (anchors[savedMode].test(savedDate) && savedDate >= "2022" && savedDate <= latest) {
      const previous = fields[savedMode].value;
      fields[savedMode].value = savedDate;
      if (!fields[savedMode].value) fields[savedMode].value = previous;
    }
  }
  updatePeriodFields();
  const status = one("#report-status"), state = one("#report-state"), progress = one("#report-progress");
  const reportElement = one("#report"), currencySelector = one("#currency");
  const stop = element("button", "Остановить загрузку", "secondary");
  stop.type = "button";
  stop.hidden = true;
  state.append(stop);
  const trend = one("#trend");
  let request, currentReport, activeMetric = "net";
  const picker = createAccountPicker(clearReport);
  const schemeSelection = new Map();
  const schemeTags = one("#scheme-tags"), schemeShared = one("#scheme-shared");
  const includeShared = one("#include-shared"), sharedValue = one("#scheme-shared-value");
  includeShared.addEventListener("change", () => { if (currentReport) displayReport(); });
  const reportDetails = one("#report-details"), schemeEmpty = one("#scheme-empty");
  const costPanel = createCostPanel(() => {
    if (currentReport) displayReport();
  });

  function message(value, kind = "") {
    status.textContent = value;
    state.dataset.state = kind;
    state.hidden = false;
  }
  function cancel() {
    request?.abort();
    request = null;
    progress.hidden = true;
    stop.hidden = true;
  }
  stop.addEventListener("click", () => {
    cancel();
    message("Загрузка остановлена. Следующий запрос использует уже загруженные данные.");
  });

  function updatePeriodFields() {
    for (const type of ["day", "month", "year"]) {
      const selected = fields.period.value === type;
      one("#for-" + type).hidden = !selected;
      fields[type].disabled = !selected;
    }
  }
  function monthRange(value) {
    const [year, month] = value.split("-").map(Number);
    const end = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
    return [value + "-01", end > latest ? latest : end];
  }
  function periodRange() {
    switch (fields.period.value) {
      case "day": return [fields.day.value, fields.day.value];
      case "month": return monthRange(fields.month.value);
      default: {
        const end = fields.year.value + "-12-31";
        return [fields.year.value + "-01-01", end > latest ? latest : end];
      }
    }
  }
  function clearReport() {
    cancel();
    reportElement.hidden = true;
    currentReport = null;
    button.disabled = !picker.checked.length;
    message(button.disabled ? "Выбери хотя бы один подключённый кабинет."
      : "Нажми «Показать отчёт», чтобы применить фильтры.");
  }
  form.addEventListener("change", (event) => {
    if (picker.contains(event.target)) return;
    if (event.target.name === "period") updatePeriodFields();
    clearReport();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.reportValidity() && picker.checked.length) loadReport();
  });

  const dayFormat = new Intl.DateTimeFormat("ru-RU", { dateStyle: "medium", timeZone: "UTC" });
  const monthFormat = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric", timeZone: "UTC" });
  const shortMonth = new Intl.DateTimeFormat("ru-RU", { month: "short", timeZone: "UTC" });
  function dateLabel(date, isMonth) {
    return (isMonth ? monthFormat : dayFormat).format(new Date(date + (isMonth ? "-01" : "") + "T00:00:00Z"));
  }
  function openPeriod(key, isMonth) {
    const period = isMonth ? "month" : "day";
    fields.period.value = period;
    fields[period].value = key;
    updatePeriodFields();
    form.requestSubmit(button);
  }
  const expenses = (row) => row.other + (row.commission ?? 0n);
  const charts = {
    net: { title: "Чистое начисление", value: (row) => row.net },
    sales: { title: "Продажи после возвратов", value: netSales },
    expenses: { title: "Расходы и корректировки", value: expenses },
    roi: { title: "ROI", value: (row, cost) => salesProfitability(netSales(row), row.net, cost).ratio },
  };
  for (const control of trend.querySelectorAll("[data-metric]")) {
    control.addEventListener("click", () => {
      activeMetric = control.dataset.metric;
      if (currentReport) displayReport();
    });
  }

  function renderTrend(report, rows, money, currency, costBuckets) {
    trend.hidden = report.mode === "day" || !rows.size;
    if (trend.hidden) return;
    const monthly = report.mode === "year";
    const chart = charts[activeMetric];
    const roi = activeMetric === "roi";
    const costs = roi && costBuckets ? new Map() : null;
    if (costs) {
      for (const bucket of costBuckets) addPeriodCosts(costs, bucket, monthly);
    }
    trend.dataset.metric = activeMetric;
    for (const control of trend.querySelectorAll("[data-metric]")) {
      control.setAttribute("aria-pressed", control.dataset.metric === activeMetric ? "true" : "false");
    }
    const axis = one("#trend-axis"), grid = one("#trend-grid");
    const bars = one("#trend-bars"), labels = one("#trend-labels"), readout = one("#trend-readout");
    for (const container of [axis, grid, bars, labels]) container.replaceChildren();
    labels.dataset.months = String(monthly);

    const periods = [];
    const first = monthly ? report.from.slice(0, 7) + "-01" : report.from;
    for (const day = new Date(first + "T00:00:00Z"); day <= new Date(report.to + "T00:00:00Z");) {
      const date = day.toISOString().slice(0, 10);
      const key = monthly ? date.slice(0, 7) : date;
      const row = rows.get(key);
      const cost = costs ? (costs.get(key) ?? 0n) : null;
      periods.push({ date, key, amount: row ? chart.value(row, cost) : null });
      if (monthly) day.setUTCMonth(day.getUTCMonth() + 1);
      else day.setUTCDate(day.getUTCDate() + 1);
    }
    const numbers = periods.map(({ amount }) => Number(amount ?? 0) / (roi ? 1 : 1000000000));
    const low = Math.min(0, ...numbers), high = Math.max(0, ...numbers);
    const minimum = roi ? 0.01 : currency === "RUB" ? 1 : 0;
    const approximate = Math.max(minimum, (high - low) / 3) || 1;
    const magnitude = 10 ** Math.floor(Math.log10(approximate));
    const step = magnitude * [1, 2, 2.5, 5, 10].find((factor) => factor >= approximate / magnitude);
    const firstTick = Math.floor(low / step), lastTick = Math.max(firstTick + 1, Math.ceil(high / step));
    const position = (number) => (lastTick - number / step) * 100 / (lastTick - firstTick);
    const compact = new Intl.NumberFormat("ru-RU", { style: "currency", currency, notation: "compact", maximumFractionDigits: 1 });
    for (let tick = firstTick; tick <= lastTick; tick++) {
      const line = element("span", undefined, "trend-gridline");
      const tickValue = tick * step;
      const label = !roi && currency === "RUB" ? Math.sign(tickValue) * Math.round(Math.abs(tickValue)) : tickValue;
      const tag = element("span", roi ? profitabilityPercent.format(label) : compact.format(label), "trend-tick");
      line.dataset.zero = String(tick === 0);
      line.style.top = position(tick * step) + "%";
      tag.style.top = line.style.top;
      axis.append(tag);
      grid.append(line);
    }
    const hint = ({ amount, key }) => {
      const value = amount === null ? (roi && rows.has(key) ? "—" : "Нет данных")
        : roi ? profitabilityPercent.format(amount) : money(amount);
      return dateLabel(key, monthly) + " · " + value;
    };
    const last = periods.findLast(({ amount }) => amount !== null);
    readout.textContent = last ? hint(last) : roi ? "—" : "Нет данных";
    const zero = position(0);
    periods.forEach((point, index) => {
      const hit = element("button", undefined, "trend-hit");
      hit.type = "button";
      hit.title = hint(point);
      hit.setAttribute("aria-label", chart.title + " · " + hint(point));
      hit.addEventListener("mouseenter", () => { readout.textContent = hint(point); });
      hit.addEventListener("focus", () => { readout.textContent = hint(point); });
      hit.addEventListener("click", () => openPeriod(point.key, monthly));
      if (point.amount !== null) {
        const bar = element("span", undefined, "trend-bar");
        const value = position(numbers[index]);
        bar.style.top = Math.min(value, zero) + "%";
        bar.style.height = Math.abs(value - zero) + "%";
        bar.dataset.negative = String(numbers[index] < 0);
        bar.dataset.zero = String(numbers[index] === 0);
        hit.append(bar);
      }
      bars.append(hit);
      const number = Number(point.date.slice(-2));
      const caption = monthly ? shortMonth.format(new Date(point.date + "T00:00:00Z")).replace(/\.$/, "")
        : (index === 0 || number % 5 === 0) ? String(number) : "";
      labels.append(element("span", caption));
    });
  }

  function monetaryCell(value, money) {
    const cell = element("td", money(value));
    if (value !== null) {
      cell.dataset.negative = String(value < 0n);
      cell.dataset.zero = String(value === 0n);
    }
    return cell;
  }

  function renderSchemeTags(entries, mode, currency, office) {
    const eligible = entries.filter((entry) => entry.days);
    schemeTags.hidden = !eligible.length;
    schemeShared.hidden = true;
    const focused = schemeTags.contains(document.activeElement) ? document.activeElement.dataset.schemeKey : "";
    schemeTags.replaceChildren();
    if (!eligible.length) return;
    const money = reportMoney(currency);
    const breakdown = one("#shared-breakdown");
    breakdown.replaceChildren();
    const tags = [];
    let shared = 0n, focusTarget;
    for (const entry of eligible) {
      const { account } = entry, key = accountKey(account);
      const groups = entry.allocation ? ozonSchemes : ["account"];
      const picked = schemeSelection.get(key) || groups;
      if (entry.allocation?.present) {
        const { original, fbo, fbs, remainder, ratios } = entry.allocation;
        shared += original;
        const ratio = ratios.size === 1 ? ratios.values().next().value : null;
        const portion = (amount, share) => money(amount) + (ratio === null ? "" : " (" + profitabilityPercent.format(share) + ")");
        const name = account.legalEntity + (eligible.length > 1 ? " · Кабинет " + account.slot : "");
        const text = name + " · Всего " + money(original) + " · FBO " + portion(fbo, ratio)
          + " · FBS " + portion(fbs, 1 - ratio) + (remainder ? " · Без распределения " + money(remainder) : "");
        breakdown.append(element("p", text));
        if (entry.monthError) breakdown.append(element("p", "Не удалось получить оборот за месяц. Сумма оставлена отдельно."));
      }
      for (const scheme of groups) {
        const detail = entry.allocation ? ozonSchemeEntry(includeShared.checked ? entry : entry.source, [scheme]) : entry;
        const { totals } = summarizeAccounts([detail], currency, mode);
        const sales = netSales(totals);
        const costs = detail.costing?.find((bucket) => bucket.currency === currency);
        const knownCost = costs && !detail.costError && !costs.missingSkus && !costs.unmatchedReturns && !costs.incompleteRows
          ? arithmetic(costs.knownCost) : null;
        const { text, formula } = salesProfitability(sales, totals.net, knownCost);
        const chip = element("button", undefined, "scheme-tag");
        chip.type = "button";
        chip.dataset.schemeKey = key + ":" + scheme;
        chip.setAttribute("aria-pressed", String(picked.includes(scheme)));
        const name = element("span", undefined, "scheme-tag-name");
        name.append(marketIcon(account.marketplace, true), element("span", account.legalEntity));
        if (entry.allocation) name.append(element("span", scheme.toUpperCase(), "scheme-tag-type"));
        let caption = money(sales) + " (" + text + ")";
        if (sales === 0n && totals.net !== 0n) caption += " · Начислено " + money(totals.net);
        const value = element("span", caption, "scheme-tag-value");
        value.title = "Оборот после возвратов. ROI. " + formula;
        if (scheme === "fbs") name.title = "FBS и realFBS";
        chip.append(name, value);
        chip.addEventListener("click", () => {
          const next = picked.includes(scheme) ? picked.filter((value) => value !== scheme) : [...picked, scheme];
          schemeSelection.set(key, next);
          displayReport();
        });
        if (focused === chip.dataset.schemeKey) focusTarget = chip;
        const tax = financePlan.error ? 0n : taxForSales(sales, taxRate(account));
        tags.push({ chip, sales, tax, net: totals.net, cost: knownCost });
      }
    }
    for (const tag of rankTags(tags, office)) {
      tag.chip.title = "Прибыль " + money(tag.profit);
      schemeTags.append(tag.chip);
    }
    if (focusTarget) focusTarget.focus({ preventScroll: true });
    schemeShared.hidden = !breakdown.children.length;
    sharedValue.textContent = "Операции без схемы · " + money(shared);
  }

  function displayReport() {
    const { entries, mode } = currentReport;
    const currency = currencySelector.value;
    const schemeFilter = { selection: schemeSelection, includeShared: includeShared.checked, currency };
    const allocated = entries.map((entry) => hasOzonSchemes(entry) ? allocateShared(entry, currency) : entry);
    const selectedEntries = entriesForSchemes(includeShared.checked ? allocated : entries, schemeFilter);
    const money = reportMoney(currency);
    const { totals, rows, snapshots, contributors, commission } = summarizeAccounts(selectedEntries, currency, mode);
    const monthly = mode === "year";
    const primary = entries[0].account;
    const plural = entries.length > 1;
    one("#report-title").textContent = plural ? "Сводный отчёт" : primary.legalEntity;
    const selected = selectedEntries.filter((entry) => entry.days).length;
    const scope = selected === entries.length ? String(selected) : selected + " из " + entries.length;
    const accountCount = one("#report-account-count");
    accountCount.hidden = !plural;
    accountCount.textContent = "Кабинетов: " + scope;
    const useOnlyTags = !plural && Boolean(entries[0].days);
    one(".report-context").dataset.onlyTags = String(Boolean(useOnlyTags));
    showMarketIcons(one("#report-markets"), useOnlyTags ? [] : selectedEntries.map((entry) => entry.account));
    const costBuckets = selectedEntries.length
      ? costPanel.render(currentReport, currency, totals.net, netSales(totals), schemeFilter) : null;
    const finance = reportFinance(currentReport, snapshots, currency, costBuckets);
    renderSchemeTags(allocated, mode, currency, finance.fixed ?? 0n);
    schemeEmpty.hidden = selectedEntries.length > 0;
    reportDetails.hidden = !selectedEntries.length;
    reportElement.hidden = false;
    if (!selectedEntries.length) return;
    one("#source-note").textContent = plural
      ? "Суммы объединены по валюте. Чистое начисление показано до себестоимости. В таблице «—» означает, что показатель не выделен площадкой."
      : catalog[primary.marketplace].report;
    one("#ledger-title").textContent = monthly ? "Начисления по месяцам" : "Начисления по датам";
    one("#time-column").textContent = monthly ? "Месяц" : "Дата";
    one("#ledger-note").textContent = monthly ? "Выбери месяц, чтобы посмотреть дни." : mode === "month" ? "Выбери дату для отчёта за день." : "";
    const metrics = one("#metrics");
    metrics.replaceChildren();
    const profit = element("div", undefined, "metric feature");
    profit.append(metricContent("Прибыль", finance.result, money));
    if (finance.result !== null && finance.cost === undefined) profit.append(element("small", "Без себестоимости"));
    const sales = salesBreakdown(totals, money);
    metrics.append(profit, sales, costBreakdown(totals, finance, money, commission, contributors), costPanel.profitability);
    renderTrend(currentReport, rows, money, currency, costBuckets);
    const makeCells = (row) => [netSales(row), row.returns, row.commission, row.other, row.net]
      .map((amount) => monetaryCell(amount, money));
    const body = one("#ledger-rows");
    body.replaceChildren();
    for (const [day, value] of rows) {
      const row = element("tr");
      const cell = element("td");
      if (mode === "day") cell.textContent = dateLabel(day, false);
      else {
        const link = element("button", dateLabel(day, monthly), "period-link");
        link.type = "button";
        link.addEventListener("click", () => openPeriod(day, monthly));
        cell.append(link);
      }
      row.append(cell, ...makeCells(value));
      body.append(row);
    }
    if (!rows.size) {
      const row = element("tr"), cell = element("td", "За этот период нет операций по выбранным фильтрам.", "account-state");
      cell.colSpan = 6;
      row.append(cell);
      body.append(row);
    }
    const footer = one("#ledger-total");
    const sum = element("tr");
    sum.append(element("td", "Итого"), ...makeCells(totals));
    footer.replaceChildren(sum);
    footer.hidden = mode === "day" || !rows.size;
    one("#account-breakdown").hidden = !plural;
    const breakdown = one("#account-breakdown-rows");
    breakdown.replaceChildren();
    if (plural) {
      for (const entry of snapshots) {
        const row = element("tr", undefined, "account-line");
        const { account } = entry;
        const matching = snapshots.filter((item) => item.account.marketplace === account.marketplace
          && item.account.legalEntity === account.legalEntity).length;
        const schemeTitle = entry.scheme === "other" ? "Без схемы" : entry.scheme?.toUpperCase();
        const platform = catalog[account.marketplace].title + (schemeTitle ? " · " + schemeTitle : "")
          + (matching > 1 ? " · Кабинет " + account.slot : "");
        const platformCell = element("td"), platformLabel = element("span", undefined, "market-label");
        platformLabel.append(marketIcon(account.marketplace), element("span", platform));
        platformCell.append(platformLabel);
        row.append(element("td", account.legalEntity), platformCell);
        if (entry.totals) {
          row.append(...[netSales(entry.totals), entry.totals.returns, expenses(entry.totals), entry.totals.net]
            .map((amount) => monetaryCell(amount, money)));
        } else {
          const note = element("td", entry.error || (entry.days ? "Нет операций в " + currency
            : entry.waiting ? "Яндекс Маркет формирует отчёт" : "Загружается"), "account-state");
          note.colSpan = 4;
          if (entry.error) row.dataset.state = "error";
          row.append(note);
        }
        breakdown.append(row);
      }
    }
  }
  currencySelector.addEventListener("change", displayReport);

  function showAvailable(report) {
    const currencies = new Set(report.entries.flatMap((entry) => entry.days || [])
      .flatMap((day) => day.totals.map((totals) => totals.currency)));
    if (!currencies.size && report.entries.every((entry) => entry.days) && financePlan.expenses?.length) {
      currencies.add("RUB");
    }
    if (!currencies.size) return false;
    const previous = currencySelector.value;
    currencySelector.replaceChildren(...[...currencies].sort().map((currency) => new Option(currency, currency)));
    if (currencies.has(previous)) currencySelector.value = previous;
    one("#currency-control").hidden = currencies.size < 2;
    currentReport = report;
    displayReport();
    return true;
  }

  async function loadAccount(report, entry, controller, updateProgress) {
    const { marketplace, slot } = entry.account;
    async function readPeriod(from, to, trackProgress) {
      let waitingSince = 0;
      while (!controller.signal.aborted) {
        const query = new URLSearchParams({ from, to });
        const response = await apiFetch("/api/reports/" + marketplace + "/" + slot + "?" + query,
          { method: "POST", signal: controller.signal });
        const result = await readJson(response);
        if (controller.signal.aborted) return;
        const advanced = Number.isFinite(result.checked) && result.checked > entry.checked;
        if (trackProgress && Number.isFinite(result.checked)) entry.checked = result.checked;
        if (result.done) return result.days;
        if (marketplace === "yandex") {
          if (!waitingSince || advanced) waitingSince = Date.now();
          entry.waiting = true;
          if (Date.now() - waitingSince >= 180000) {
            throw new Error("Яндекс Маркет ещё готовит отчёт. Нажмите «Показать отчёт» позже, чтобы продолжить.");
          }
        }
        if (trackProgress) updateProgress();
        if (result.retryAfter) await emulateWait(result.retryAfter * 1000, controller);
      }
    }
    try {
      entry.days = await readPeriod(report.from, report.to, true);
      if (controller.signal.aborted) return;
      if (marketplace === "ozon") {
        if (report.mode === "day" && entry.days.some((day) => day.schemes?.other?.length)) {
          const [start, end] = monthRange(report.from.slice(0, 7));
          try {
            entry.monthDays = await readPeriod(start, end, false);
            if (controller.signal.aborted) return;
            entry.days = entry.monthDays.filter((day) => day.day === report.from);
          } catch (error) {
            if (controller.signal.aborted) return;
            entry.monthError = showError(error);
          }
        }
        try {
          await refreshOzonCosting(report, entry, controller.signal);
        } catch (error) {
          if (!controller.signal.aborted) entry.costError = showError(error);
        }
      }
    } catch (error) {
      if (!controller.signal.aborted) entry.error = showError(error);
    }
    if (controller.signal.aborted) return;
    showAvailable(report);
    updateProgress();
  }

  async function loadReport() {
    cancel();
    schemeSelection.clear();
    picker.close();
    const picked = picker.checked;
    const [from, to] = periodRange(), mode = fields.period.value;
    const report = { from, to, mode, entries: picked.map((account) => ({ account, checked: 0 })) };
    const controller = new AbortController();
    request = controller;
    currentReport = null;
    const selection = new URLSearchParams({ period: mode, date: fields[mode].value, accounts: picked.map(accountKey).join(",") });
    history.replaceState(null, "", location.pathname + "?" + selection);
    reportElement.hidden = true;
    progress.hidden = false;
    stop.hidden = false;
    progress.max = ((Date.parse(to) - Date.parse(from)) / 86400000 + 1) * picked.length;
    progress.value = 0;
    message("Запрашиваем данные по выбранным кабинетам…");
    const updateProgress = () => {
      progress.value = report.entries.reduce((total, entry) => total + entry.checked, 0);
      const completed = report.entries.filter((entry) => entry.days).length;
      const failed = report.entries.filter((entry) => entry.error).length;
      const waiting = report.entries.filter((entry) => entry.waiting && !entry.days && !entry.error).length;
      message("Готово " + completed + " из " + report.entries.length
        + (failed ? " · Ошибок " + failed : "") + (waiting ? " · Яндекс Маркет готовит отчёты " + waiting : "")
        + " · Дней загружено " + progress.value + " из " + progress.max);
    };
    try {
      await Promise.all(report.entries.map((entry) => loadAccount(report, entry, controller, updateProgress)));
      if (controller.signal.aborted) return;
      const partial = report.entries.filter((entry) => entry.error);
      if (partial.length && currentReport) {
        message("Отчёт собран по " + (picked.length - partial.length) + " из " + picked.length
          + " кабинетов. Ошибки загрузки указаны в разделе «По кабинетам».", "error");
      } else if (partial.length) {
        message(partial[0].error, "error");
      } else if (currentReport) {
        state.hidden = true;
      } else {
        message("За выбранный период площадки пока не вернули операции.");
      }
    } catch (error) {
      if (!controller.signal.aborted) message(showError(error), "error");
    } finally {
      if (request === controller) cancel();
    }
  }

  getConnections().then((accounts) => {
    const previous = saved.get("accounts");
    const legacy = saved.get("market") && saved.get("slot") ? saved.get("market") + ":" + saved.get("slot") : "";
    picker.load(accounts, previous ? previous.split(",") : legacy ? [legacy] : []);
    button.disabled = !accounts.length;
    if (!accounts.length) {
      message("Для первого отчёта подключите кабинет Ozon, Wildberries или Яндекс Маркета.");
      one("#first-connection").hidden = false;
      return;
    }
    loadReport();
  }).catch((error) => message(showError(error), "error"));
}



// The session stays in the current document. Only the short-lived login proof crosses a navigation.
const pendingKey = "denis.pending:" + location.pathname;
const action = document.querySelector("#sign-in");
const note = document.querySelector("#login-status");
let apiToken = "";
const toBase64Url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/, "");
const random = () => toBase64Url(crypto.getRandomValues(new Uint8Array(32)));

async function startLogin() {
  if (!apiOrigin) return;
  action.disabled = true;
  try {
    const verifier = random(), state = random();
    const challenge = toBase64Url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
    sessionStorage.setItem(pendingKey, JSON.stringify({ verifier, state, time: Date.now(), filters: location.search }));
    const target = new URL("/auth/login", apiOrigin);
    target.search = new URLSearchParams({ challenge, state });
    location.assign(target);
  } catch {
    note.textContent = "Не удалось начать вход. Разрешите хранение данных для этой вкладки.";
    action.disabled = false;
  }
}

function clearPage() {
  apiToken = "";
  document.body.replaceChildren();
  history.replaceState(null, "", location.pathname);
}

async function signOut() {
  const token = apiToken;
  clearPage();
  try {
    await fetch(apiOrigin + "/pages/session", {
      method: "DELETE", headers: { authorization: "Bearer " + token }, credentials: "omit",
      redirect: "error", cache: "no-store", signal: AbortSignal.timeout(4000),
    });
  } finally {
    location.replace(apiOrigin + "/auth/logout");
  }
}

function lock() {
  if (!apiToken) return;
  clearPage();
  location.reload();
}

async function apiFetch(path, options = {}) {
  if (!apiToken || !path.startsWith("/api/")) throw new Error("Сеанс завершён.");
  const headers = new Headers(options.headers);
  headers.set("authorization", "Bearer " + apiToken);
  const result = await fetch(apiOrigin + "/pages" + path, {
    ...options, headers, cache: "no-store", credentials: "omit", redirect: "error",
  });
  if (result.status === 401) lock();
  return result;
}

async function openReport(fragment) {
  const query = new URLSearchParams(fragment);
  const pending = JSON.parse(sessionStorage.getItem(pendingKey) || "null");
  sessionStorage.removeItem(pendingKey);
  if (!pending || pending.state !== query.get("state") || Date.now() - pending.time > 900000) {
    throw new Error("Повторите вход в этой вкладке.");
  }
  const response = await fetch(apiOrigin + "/pages/session", {
    method: "POST", cache: "no-store", credentials: "omit", redirect: "error",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ verifier: pending.verifier, code: query.get("code") }),
  });
  if (!response.ok) throw new Error("Ссылка уже использована или устарела. Войдите повторно.");
  const session = await response.json();
  if (!/^[\w-]{43}$/.test(session.token || "") || !Number.isFinite(session.expiresAt)) throw new Error("Войдите повторно.");
  apiToken = session.token;
  const report = document.querySelector("#report-template").content.cloneNode(true);
  for (const link of report.querySelectorAll('a[href^="/auth/"]')) {
    link.href = apiOrigin + link.getAttribute("href");
  }
  if (typeof pending.filters === "string" && pending.filters.startsWith("?")) {
    history.replaceState(null, "", location.pathname + pending.filters);
  }
  document.body.replaceChildren(report);
  document.body.dataset.page = "reports";
  document.title = "Финансы маркетплейсов · DENIS";
  document.querySelector("#sign-out").addEventListener("click", signOut);
  const ttl = Math.min(1800000, Math.max(1000, session.expiresAt - Date.parse(response.headers.get("date") || new Date().toUTCString())));
  setTimeout(lock, ttl);
  window.addEventListener("pagehide", clearPage, { once: true });
  window.addEventListener("pageshow", event => { if (event.persisted) location.reload(); });
  dashboardPage();
}

const fragment = location.hash.slice(1);
if (fragment) history.replaceState(null, "", location.pathname + location.search);
if (!apiOrigin) {
  note.textContent = "Вход пока не подключён. Кабинеты закрыты.";
} else if (window.self === window.top) {
  action.disabled = false;
  action.addEventListener("click", startLogin);
  if (fragment === "resume") startLogin();
  else if (fragment.startsWith("code=")) {
    action.disabled = true;
    note.textContent = "Проверяем вход…";
    openReport(fragment).catch(() => {
      note.textContent = "Не удалось подтвердить вход. Запросите новый код.";
      action.disabled = false;
    });
  }
}

})();
