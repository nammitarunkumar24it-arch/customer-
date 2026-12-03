/* SupportDesk Interactive Prototype Client */

const SEED_FALLBACK = {
  ticket_types: [
    { ticketTypeID: 1, typeName: "Technical Issue" },
    { ticketTypeID: 2, typeName: "Billing Inquiry" },
    { ticketTypeID: 3, typeName: "Refund Request" },
    { ticketTypeID: 4, typeName: "Product Inquiry" },
    { ticketTypeID: 5, typeName: "Account Access" },
  ],
  ticket_channels: [
    { ticketChannelID: 1, channelName: "Email" },
    { ticketChannelID: 2, channelName: "Live Chat" },
    { ticketChannelID: 3, channelName: "Phone" },
    { ticketChannelID: 4, channelName: "Web Portal" },
    { ticketChannelID: 5, channelName: "Social Media" },
  ],
  ticket_statuses: [
    { ticketStatusID: 1, statusName: "Open" },
    { ticketStatusID: 2, statusName: "In Progress" },
    { ticketStatusID: 3, statusName: "Pending Customer" },
    { ticketStatusID: 4, statusName: "Resolved" },
    { ticketStatusID: 5, statusName: "Closed" },
  ],
  ticket_priorities: [
    { ticketPriorityID: 1, priorityName: "Low" },
    { ticketPriorityID: 2, priorityName: "Medium" },
    { ticketPriorityID: 3, priorityName: "High" },
    { ticketPriorityID: 4, priorityName: "Critical" },
  ],
  customers: [
    { customerID: 1, customerName: "Aarav Mehta", customerEmail: "aarav.mehta@example.com", customerAge: 29, customerGender: "Male" },
    { customerID: 2, customerName: "Priya Sharma", customerEmail: "priya.sharma@example.com", customerAge: 34, customerGender: "Female" },
    { customerID: 3, customerName: "Liam Chen", customerEmail: "liam.chen@example.com", customerAge: 26, customerGender: "Male" },
    { customerID: 4, customerName: "Elena Rostova", customerEmail: "elena.rostova@example.com", customerAge: 41, customerGender: "Female" },
    { customerID: 5, customerName: "Jordan Taylor", customerEmail: "jordan.taylor@example.com", customerAge: 31, customerGender: "Non-binary" },
    { customerID: 6, customerName: "Maya Nair", customerEmail: "maya.nair@example.com", customerAge: 38, customerGender: "Female" },
  ],
  products: [
    { productID: 1, productName: "NovaBook Pro 14", dateOfPurchase: "2026-08-14" },
    { productID: 2, productName: "PulseWatch Ultra", dateOfPurchase: "2026-09-22" },
    { productID: 3, productName: "CloudSync Home Hub", dateOfPurchase: "2026-07-03" },
    { productID: 4, productName: "AeroBuds ANC", dateOfPurchase: "2026-10-11" },
    { productID: 5, productName: "VisionTab S9", dateOfPurchase: "2026-11-01" },
  ],
  raw_tickets: [
    { ticketID: 101, customerID: 1, productID: 1, ticketTypeID: 1, ticketChannelID: 2, ticketStatusID: 4, ticketPriorityID: 3, ticketSubject: "Wi-Fi drops after sleep mode", ticketDescription: "NovaBook Pro 14 disconnects from 5GHz Wi-Fi whenever waking from sleep.", resolution: "Updated WLAN firmware to v2.4.1 and reset power management profile.", firstResponseTime: 12, timeToResolution: 95, customerSatisfactionRating: 5 },
    { ticketID: 102, customerID: 2, productID: 2, ticketTypeID: 2, ticketChannelID: 1, ticketStatusID: 5, ticketPriorityID: 2, ticketSubject: "Duplicate warranty renewal charge", ticketDescription: "Charged twice on card ending in 4821 for annual PulseWatch care plan.", resolution: "Issued full refund for duplicate transaction #TX-89412.", firstResponseTime: 28, timeToResolution: 180, customerSatisfactionRating: 5 },
    { ticketID: 103, customerID: 3, productID: 3, ticketTypeID: 1, ticketChannelID: 4, ticketStatusID: 2, ticketPriorityID: 4, ticketSubject: "Hub stuck in blinking amber boot loop", ticketDescription: "After last night OTA update, CloudSync Home Hub fails to reach local network.", resolution: "Escalated to L2 firmware team; recovery USB image sent to customer.", firstResponseTime: 8, timeToResolution: 0, customerSatisfactionRating: null },
    { ticketID: 104, customerID: 4, productID: 4, ticketTypeID: 3, ticketChannelID: 1, ticketStatusID: 3, ticketPriorityID: 2, ticketSubject: "Left earbud battery drains in 40 mins", ticketDescription: "Purchased AeroBuds ANC two weeks ago; left bud loses charge rapidly.", resolution: "Awaiting return shipping confirmation from customer for replacement.", firstResponseTime: 35, timeToResolution: 0, customerSatisfactionRating: null },
    { ticketID: 105, customerID: 5, productID: 5, ticketTypeID: 5, ticketChannelID: 2, ticketStatusID: 4, ticketPriorityID: 3, ticketSubject: "Cannot link VisionTab S9 to SSO account", ticketDescription: "Receiving OAuth error 403 when signing into workspace profile on tablet.", resolution: "Cleared stale device certificate and re-provisioned SSO token.", firstResponseTime: 15, timeToResolution: 62, customerSatisfactionRating: 4 },
    { ticketID: 106, customerID: 6, productID: 1, ticketTypeID: 4, ticketChannelID: 3, ticketStatusID: 1, ticketPriorityID: 1, ticketSubject: "USB-C dock compatibility question", ticketDescription: "Checking if dual 4K 60Hz monitors are supported via single Thunderbolt port.", resolution: "", firstResponseTime: 0, timeToResolution: 0, customerSatisfactionRating: null },
    { ticketID: 107, customerID: 1, productID: 4, ticketTypeID: 1, ticketChannelID: 5, ticketStatusID: 4, ticketPriorityID: 2, ticketSubject: "Multipoint Bluetooth stutter on calls", ticketDescription: "Audio cuts out briefly when switching between phone and laptop.", resolution: "Guided customer through multipoint reset and codec switch to AAC.", firstResponseTime: 22, timeToResolution: 110, customerSatisfactionRating: 4 },
    { ticketID: 108, customerID: 2, productID: 5, ticketTypeID: 1, ticketChannelID: 4, ticketStatusID: 1, ticketPriorityID: 4, ticketSubject: "Stylus pressure sensitivity unresponsive", ticketDescription: "Pen input registers taps only; tilt and pressure levels stay flat.", resolution: "", firstResponseTime: 5, timeToResolution: 0, customerSatisfactionRating: null },
  ],
};

const LOCAL_STORAGE_KEY = "support_ticket_prototype_db_v1";

const state = {
  useLocalFallback: false,
  data: null,
  activeView: "tickets",
  selectedTicketId: null,
  filters: {
    search: "",
    status: "",
    priority: "",
    type: "",
    channel: "",
  },
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(message, isError = false) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = `toast${isError ? " error" : ""}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function hydrateLocalData(raw) {
  const clone = JSON.parse(JSON.stringify(raw));
  const custMap = new Map(clone.customers.map((c) => [c.customerID, c]));
  const prodMap = new Map(clone.products.map((p) => [p.productID, p]));
  const typeMap = new Map(clone.ticket_types.map((t) => [t.ticketTypeID, t]));
  const chanMap = new Map(clone.ticket_channels.map((c) => [c.ticketChannelID, c]));
  const statMap = new Map(clone.ticket_statuses.map((s) => [s.ticketStatusID, s]));
  const prioMap = new Map(clone.ticket_priorities.map((p) => [p.ticketPriorityID, p]));

  const custCounts = {};
  const prodCounts = {};
  const tickets = clone.raw_tickets
    .map((t) => {
      custCounts[t.customerID] = (custCounts[t.customerID] || 0) + 1;
      prodCounts[t.productID] = (prodCounts[t.productID] || 0) + 1;
      const c = custMap.get(t.customerID) || {};
      const p = prodMap.get(t.productID) || {};
      return {
        ...t,
        customerName: c.customerName || "Unknown",
        customerEmail: c.customerEmail || "",
        customerAge: c.customerAge ?? 0,
        customerGender: c.customerGender || "",
        productName: p.productName || "Unknown",
        dateOfPurchase: p.dateOfPurchase || "",
        typeName: typeMap.get(t.ticketTypeID)?.typeName || "",
        channelName: chanMap.get(t.ticketChannelID)?.channelName || "",
        statusName: statMap.get(t.ticketStatusID)?.statusName || "",
        priorityName: prioMap.get(t.ticketPriorityID)?.priorityName || "",
      };
    })
    .sort((a, b) => b.ticketID - a.ticketID);

  return {
    ticket_types: clone.ticket_types,
    ticket_channels: clone.ticket_channels,
    ticket_statuses: clone.ticket_statuses,
    ticket_priorities: clone.ticket_priorities,
    customers: clone.customers
      .map((c) => ({ ...c, ticketCount: custCounts[c.customerID] || 0 }))
      .sort((a, b) => b.customerID - a.customerID),
    products: clone.products
      .map((p) => ({ ...p, ticketCount: prodCounts[p.productID] || 0 }))
      .sort((a, b) => b.productID - a.productID),
    tickets,
    raw_tickets: clone.raw_tickets,
  };
}

function loadLocalStore() {
  const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  const fresh = JSON.parse(JSON.stringify(SEED_FALLBACK));
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}

function saveLocalStore(raw) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(raw));
  state.data = hydrateLocalData(raw);
}

async function apiRequest(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

async function bootstrap() {
  const pill = document.getElementById("storage-mode-pill");
  if (window.location.protocol === "file:") {
    state.useLocalFallback = true;
    state.data = hydrateLocalData(loadLocalStore());
    pill.textContent = "Browser Local Demo";
    pill.classList.add("local");
    renderAll();
    return;
  }

  try {
    state.data = await apiRequest("/api/bootstrap");
    state.useLocalFallback = false;
    pill.textContent = "SQLite Live Backend";
    pill.classList.remove("local");
  } catch {
    state.useLocalFallback = true;
    state.data = hydrateLocalData(loadLocalStore());
    pill.textContent = "Browser Local Demo";
    pill.classList.add("local");
  }
  renderAll();
}

function statusBadgeClass(name) {
  const key = (name || "").toLowerCase();
  if (key.includes("open")) return "badge-open";
  if (key.includes("progress")) return "badge-progress";
  if (key.includes("pending")) return "badge-pending";
  if (key.includes("resolved")) return "badge-resolved";
  if (key.includes("closed")) return "badge-closed";
  return "badge-neutral";
}

function priorityBadgeClass(name) {
  const key = (name || "").toLowerCase();
  if (key.includes("critical")) return "badge-critical";
  if (key.includes("high")) return "badge-high";
  if (key.includes("medium")) return "badge-medium";
  return "badge-low";
}

function formatStars(rating) {
  if (!rating) return `<span class="muted">—</span>`;
  return `<span class="stars" title="${rating}/5">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</span>`;
}

function renderKPIs() {
  const tickets = state.data.tickets;
  const total = tickets.length;
  const active = tickets.filter((t) => !["Resolved", "Closed"].includes(t.statusName)).length;
  const frtValues = tickets.map((t) => t.firstResponseTime).filter((n) => n > 0);
  const ttrValues = tickets.map((t) => t.timeToResolution).filter((n) => n > 0);
  const csatValues = tickets.map((t) => t.customerSatisfactionRating).filter((n) => n != null);

  const avg = (arr) => (arr.length ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1) : "—");
  const kpis = [
    { label: "Total Tickets", value: total, hint: "SUPPORT_TICKET rows" },
    { label: "Open / Active", value: active, hint: "Unresolved queue" },
    { label: "Avg First Response", value: frtValues.length ? `${avg(frtValues)}m` : "—", hint: "firstResponseTime" },
    { label: "Avg Resolution Time", value: ttrValues.length ? `${avg(ttrValues)}m` : "—", hint: "timeToResolution" },
    { label: "Avg CSAT", value: csatValues.length ? `${avg(csatValues)} / 5` : "—", hint: `${csatValues.length} rated tickets` },
  ];

  document.getElementById("kpi-grid").innerHTML = kpis
    .map(
      (k) => `
      <div class="kpi-card">
        <div class="kpi-label">${escapeHtml(k.label)}</div>
        <div class="kpi-value">${escapeHtml(k.value)}</div>
        <div class="kpi-hint">${escapeHtml(k.hint)}</div>
      </div>`
    )
    .join("");
}

function populateSelect(selectEl, items, idKey, nameKey, emptyLabel) {
  const prev = selectEl.value;
  const options = [];
  if (emptyLabel !== null) {
    options.push(`<option value="">${escapeHtml(emptyLabel)}</option>`);
  }
  for (const item of items) {
    options.push(`<option value="${item[idKey]}">${escapeHtml(item[nameKey])}</option>`);
  }
  selectEl.innerHTML = options.join("");
  if (prev && [...selectEl.options].some((o) => o.value === prev)) {
    selectEl.value = prev;
  }
}

function populateAllSelects() {
  const d = state.data;
  populateSelect(document.getElementById("filter-status"), d.ticket_statuses, "ticketStatusID", "statusName", "All Statuses");
  populateSelect(document.getElementById("filter-priority"), d.ticket_priorities, "ticketPriorityID", "priorityName", "All Priorities");
  populateSelect(document.getElementById("filter-type"), d.ticket_types, "ticketTypeID", "typeName", "All Types");
  populateSelect(document.getElementById("filter-channel"), d.ticket_channels, "ticketChannelID", "channelName", "All Channels");

  for (const prefix of ["new", "edit"]) {
    populateSelect(document.getElementById(`${prefix}-customerID`), d.customers, "customerID", "customerName", null);
    populateSelect(document.getElementById(`${prefix}-productID`), d.products, "productID", "productName", null);
    populateSelect(document.getElementById(`${prefix}-ticketTypeID`), d.ticket_types, "ticketTypeID", "typeName", null);
    populateSelect(document.getElementById(`${prefix}-ticketChannelID`), d.ticket_channels, "ticketChannelID", "channelName", null);
    populateSelect(document.getElementById(`${prefix}-ticketStatusID`), d.ticket_statuses, "ticketStatusID", "statusName", null);
    populateSelect(document.getElementById(`${prefix}-ticketPriorityID`), d.ticket_priorities, "ticketPriorityID", "priorityName", null);
  }
}

function renderTicketsTable() {
  const f = state.filters;
  const query = f.search.trim().toLowerCase();
  const filtered = state.data.tickets.filter((t) => {
    if (f.status && String(t.ticketStatusID) !== f.status) return false;
    if (f.priority && String(t.ticketPriorityID) !== f.priority) return false;
    if (f.type && String(t.ticketTypeID) !== f.type) return false;
    if (f.channel && String(t.ticketChannelID) !== f.channel) return false;
    if (query) {
      const hay = `${t.ticketID} ${t.ticketSubject} ${t.ticketDescription} ${t.customerName} ${t.customerEmail} ${t.productName}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const tbody = document.getElementById("tickets-tbody");
  const empty = document.getElementById("tickets-empty");
  if (!filtered.length) {
    tbody.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  tbody.innerHTML = filtered
    .map(
      (t) => `
      <tr data-ticket-id="${t.ticketID}">
        <td class="mono">#${t.ticketID}</td>
        <td>
          <div class="cell-main">${escapeHtml(t.ticketSubject)}</div>
          <div class="cell-sub">${escapeHtml(t.productName)} &bull; Purchased ${escapeHtml(t.dateOfPurchase)}</div>
        </td>
        <td>
          <div class="cell-main">${escapeHtml(t.customerName)}</div>
          <div class="cell-sub">${escapeHtml(t.customerEmail)}</div>
        </td>
        <td><span class="badge badge-neutral">${escapeHtml(t.typeName)}</span></td>
        <td>${escapeHtml(t.channelName)}</td>
        <td><span class="badge ${statusBadgeClass(t.statusName)}">${escapeHtml(t.statusName)}</span></td>
        <td><span class="badge ${priorityBadgeClass(t.priorityName)}">${escapeHtml(t.priorityName)}</span></td>
        <td class="mono">${t.firstResponseTime}m / ${t.timeToResolution ? `${t.timeToResolution}m` : "—"}</td>
        <td>${formatStars(t.customerSatisfactionRating)}</td>
      </tr>`
    )
    .join("");
}

function renderDirectory() {
  const { customers, products } = state.data;
  document.getElementById("customer-total-badge").textContent = `${customers.length} rows`;
  document.getElementById("product-total-badge").textContent = `${products.length} rows`;

  document.getElementById("customers-tbody").innerHTML = customers
    .map(
      (c) => `
      <tr>
        <td class="mono">#${c.customerID}</td>
        <td>
          <div class="cell-main">${escapeHtml(c.customerName)}</div>
          <div class="cell-sub">${escapeHtml(c.customerEmail)}</div>
        </td>
        <td>${c.customerAge}</td>
        <td>${escapeHtml(c.customerGender)}</td>
        <td><span class="badge badge-neutral">${c.ticketCount}</span></td>
      </tr>`
    )
    .join("");

  document.getElementById("products-tbody").innerHTML = products
    .map(
      (p) => `
      <tr>
        <td class="mono">#${p.productID}</td>
        <td class="cell-main">${escapeHtml(p.productName)}</td>
        <td class="mono">${escapeHtml(p.dateOfPurchase)}</td>
        <td><span class="badge badge-neutral">${p.ticketCount}</span></td>
      </tr>`
    )
    .join("");
}

function renderBarCard(title, subtitle, counts, total) {
  const rows = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => {
      const pct = total ? Math.round((count / total) * 100) : 0;
      return `
        <div class="bar-row">
          <div class="bar-meta">
            <span>${escapeHtml(label)}</span>
            <span class="muted">${count} (${pct}%)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        </div>`;
    })
    .join("");

  return `
    <div class="card panel">
      <div>
        <h2>${escapeHtml(title)}</h2>
        <p class="muted">${escapeHtml(subtitle)}</p>
      </div>
      ${rows || `<div class="muted">No data yet.</div>`}
    </div>`;
}

function renderAnalytics() {
  const tickets = state.data.tickets;
  const groupBy = (key) =>
    tickets.reduce((acc, t) => {
      const k = t[key] || "Unknown";
      acc[k] = (acc[k] || 0) + 1;
      return acc;
    }, {});

  const cards = [
    renderBarCard("Tickets by Status", "TRACKS: TICKET_STATUS → SUPPORT_TICKET", groupBy("statusName"), tickets.length),
    renderBarCard("Tickets by Priority", "RANKS: TICKET_PRIORITY → SUPPORT_TICKET", groupBy("priorityName"), tickets.length),
    renderBarCard("Tickets by Channel", "RECEIVES: TICKET_CHANNEL → SUPPORT_TICKET", groupBy("channelName"), tickets.length),
    renderBarCard("Tickets by Type", "CATEGORIZES: TICKET_TYPE → SUPPORT_TICKET", groupBy("typeName"), tickets.length),
  ];

  document.getElementById("analytics-grid").innerHTML = cards.join("");
}

function renderSchemaAndLookups() {
  const d = state.data;
  const entities = [
    {
      name: "CUSTOMER",
      rel: "submits (1:N)",
      count: d.customers.length,
      fields: [
        ["customerID", "int", ["PK"]],
        ["customerName", "string", []],
        ["customerEmail", "string", ["UK"]],
        ["customerAge", "int", []],
        ["customerGender", "string", []],
      ],
    },
    {
      name: "SUPPORT_TICKET",
      rel: "Core Fact Entity",
      center: true,
      count: d.tickets.length,
      fields: [
        ["ticketID", "int", ["PK"]],
        ["customerID", "int", ["FK"]],
        ["productID", "int", ["FK"]],
        ["ticketTypeID", "int", ["FK"]],
        ["ticketChannelID", "int", ["FK"]],
        ["ticketStatusID", "int", ["FK"]],
        ["ticketPriorityID", "int", ["FK"]],
        ["ticketSubject", "string", []],
        ["ticketDescription", "string", []],
        ["resolution", "string", []],
        ["firstResponseTime", "int", []],
        ["timeToResolution", "int", []],
        ["customerSatisfactionRating", "int", []],
      ],
    },
    {
      name: "PRODUCT",
      rel: "concerns (1:N)",
      count: d.products.length,
      fields: [
        ["productID", "int", ["PK"]],
        ["productName", "string", []],
        ["dateOfPurchase", "date", []],
      ],
    },
    {
      name: "TICKET_TYPE",
      rel: "categorizes (1:N)",
      count: d.ticket_types.length,
      fields: [
        ["ticketTypeID", "int", ["PK"]],
        ["typeName", "string", ["UK"]],
      ],
    },
    {
      name: "TICKET_CHANNEL",
      rel: "receives (1:N)",
      count: d.ticket_channels.length,
      fields: [
        ["ticketChannelID", "int", ["PK"]],
        ["channelName", "string", ["UK"]],
      ],
    },
    {
      name: "TICKET_STATUS",
      rel: "tracks (1:N)",
      count: d.ticket_statuses.length,
      fields: [
        ["ticketStatusID", "int", ["PK"]],
        ["statusName", "string", ["UK"]],
      ],
    },
    {
      name: "TICKET_PRIORITY",
      rel: "ranks (1:N)",
      count: d.ticket_priorities.length,
      fields: [
        ["ticketPriorityID", "int", ["PK"]],
        ["priorityName", "string", ["UK"]],
      ],
    },
  ];

  document.getElementById("er-board").innerHTML = entities
    .map(
      (e) => `
      <div class="er-entity${e.center ? " center-entity" : ""}">
        <div class="er-entity-head">
          <span>${e.name} (${e.count})</span>
          <span class="er-relation-tag">${escapeHtml(e.rel)}</span>
        </div>
        <ul class="er-fields">
          ${e.fields
            .map(
              ([fname, ftype, keys]) => `
            <li class="er-field">
              <span>
                <span class="mono">${fname}</span>
                ${keys.map((k) => `<span class="key-tag key-${k.toLowerCase()}">${k}</span>`).join("")}
              </span>
              <span class="muted mono">${ftype}</span>
            </li>`
            )
            .join("")}
        </ul>
      </div>`
    )
    .join("");

  const lookupConfigs = [
    { key: "ticket_types", title: "TICKET_TYPE", col: "typeName", idCol: "ticketTypeID" },
    { key: "ticket_channels", title: "TICKET_CHANNEL", col: "channelName", idCol: "ticketChannelID" },
    { key: "ticket_statuses", title: "TICKET_STATUS", col: "statusName", idCol: "ticketStatusID" },
    { key: "ticket_priorities", title: "TICKET_PRIORITY", col: "priorityName", idCol: "ticketPriorityID" },
  ];

  document.getElementById("lookups-grid").innerHTML = lookupConfigs
    .map(
      (cfg) => `
      <div class="card panel">
        <div>
          <h2>${cfg.title}</h2>
          <p class="muted">${cfg.col} (UK)</p>
        </div>
        <div class="lookup-list">
          ${d[cfg.key]
            .map((item) => `<span class="badge badge-neutral">#${item[cfg.idCol]} ${escapeHtml(item[cfg.col])}</span>`)
            .join("")}
        </div>
        <form class="lookup-add-row" data-lookup-key="${cfg.key}" data-lookup-col="${cfg.col}">
          <input class="input" required placeholder="Add ${cfg.col}..." />
          <button class="btn btn-secondary btn-sm" type="submit">Add</button>
        </form>
      </div>`
    )
    .join("");
}

function renderAll() {
  document.getElementById("nav-ticket-count").textContent = state.data.tickets.length;
  document.getElementById("nav-entity-count").textContent =
    state.data.customers.length + state.data.products.length;
  populateAllSelects();
  renderKPIs();
  renderTicketsTable();
  renderDirectory();
  renderAnalytics();
  renderSchemaAndLookups();
}

function switchView(viewName) {
  state.activeView = viewName;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document.querySelectorAll(".view").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `view-${viewName}`);
  });

  const meta = {
    tickets: ["Support Tickets", "Manage SUPPORT_TICKET records linked across CUSTOMER, PRODUCT, and lookup entities."],
    directory: ["Customers & Products", "Inspect and add CUSTOMER and PRODUCT records referenced by support tickets."],
    analytics: ["SLA & Analytics", "Live breakdowns of ticket status, priority, channel, and category distributions."],
    schema: ["ER Schema & Lookups", "Interactive ER model overview and lookup table management."],
  }[viewName];

  document.getElementById("view-title").textContent = meta[0];
  document.getElementById("view-subtitle").textContent = meta[1];
}

function openTicketDrawer(ticketId) {
  const ticket = state.data.tickets.find((t) => t.ticketID === ticketId);
  if (!ticket) return;
  state.selectedTicketId = ticketId;

  document.getElementById("drawer-ticket-id").textContent = `SUPPORT_TICKET #${ticket.ticketID}`;
  document.getElementById("drawer-ticket-title").textContent = ticket.ticketSubject;
  document.getElementById("drawer-entity-summary").innerHTML = `
    <div><strong>Customer:</strong> ${escapeHtml(ticket.customerName)} (${ticket.customerAge}, ${escapeHtml(ticket.customerGender)})</div>
    <div><strong>Email:</strong> ${escapeHtml(ticket.customerEmail)}</div>
    <div><strong>Product:</strong> ${escapeHtml(ticket.productName)}</div>
    <div><strong>Purchased:</strong> ${escapeHtml(ticket.dateOfPurchase)}</div>
  `;

  document.getElementById("edit-ticketSubject").value = ticket.ticketSubject;
  document.getElementById("edit-ticketDescription").value = ticket.ticketDescription;
  document.getElementById("edit-customerID").value = String(ticket.customerID);
  document.getElementById("edit-productID").value = String(ticket.productID);
  document.getElementById("edit-ticketTypeID").value = String(ticket.ticketTypeID);
  document.getElementById("edit-ticketChannelID").value = String(ticket.ticketChannelID);
  document.getElementById("edit-ticketStatusID").value = String(ticket.ticketStatusID);
  document.getElementById("edit-ticketPriorityID").value = String(ticket.ticketPriorityID);
  document.getElementById("edit-resolution").value = ticket.resolution || "";
  document.getElementById("edit-firstResponseTime").value = ticket.firstResponseTime ?? 0;
  document.getElementById("edit-timeToResolution").value = ticket.timeToResolution ?? 0;
  document.getElementById("edit-customerSatisfactionRating").value =
    ticket.customerSatisfactionRating == null ? "" : String(ticket.customerSatisfactionRating);

  document.getElementById("ticket-drawer-backdrop").classList.remove("hidden");
}

function closeTicketDrawer() {
  state.selectedTicketId = null;
  document.getElementById("ticket-drawer-backdrop").classList.add("hidden");
}

async function refreshFromBackend() {
  state.data = await apiRequest("/api/bootstrap");
  renderAll();
}

function bindEvents() {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("filter-search").addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    renderTicketsTable();
  });
  for (const [id, key] of [
    ["filter-status", "status"],
    ["filter-priority", "priority"],
    ["filter-type", "type"],
    ["filter-channel", "channel"],
  ]) {
    document.getElementById(id).addEventListener("change", (e) => {
      state.filters[key] = e.target.value;
      renderTicketsTable();
    });
  }

  document.getElementById("clear-filters-btn").addEventListener("click", () => {
    state.filters = { search: "", status: "", priority: "", type: "", channel: "" };
    document.getElementById("filter-search").value = "";
    document.getElementById("filter-status").value = "";
    document.getElementById("filter-priority").value = "";
    document.getElementById("filter-type").value = "";
    document.getElementById("filter-channel").value = "";
    renderTicketsTable();
  });

  document.getElementById("tickets-tbody").addEventListener("click", (e) => {
    const row = e.target.closest("tr[data-ticket-id]");
    if (row) openTicketDrawer(Number(row.dataset.ticketId));
  });

  // New Ticket Modal
  const newModal = document.getElementById("new-ticket-modal");
  document.getElementById("open-new-ticket-btn").addEventListener("click", () => {
    newModal.classList.remove("hidden");
  });
  const closeNewModal = () => newModal.classList.add("hidden");
  document.getElementById("close-new-ticket-btn").addEventListener("click", closeNewModal);
  document.getElementById("cancel-new-ticket-btn").addEventListener("click", closeNewModal);

  document.getElementById("new-ticket-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      customerID: Number(fd.get("customerID")),
      productID: Number(fd.get("productID")),
      ticketTypeID: Number(fd.get("ticketTypeID")),
      ticketChannelID: Number(fd.get("ticketChannelID")),
      ticketStatusID: Number(fd.get("ticketStatusID")),
      ticketPriorityID: Number(fd.get("ticketPriorityID")),
      ticketSubject: String(fd.get("ticketSubject")).trim(),
      ticketDescription: String(fd.get("ticketDescription")).trim(),
      firstResponseTime: Number(fd.get("firstResponseTime") || 0),
      timeToResolution: Number(fd.get("timeToResolution") || 0),
      customerSatisfactionRating: fd.get("customerSatisfactionRating")
        ? Number(fd.get("customerSatisfactionRating"))
        : null,
    };

    try {
      if (state.useLocalFallback) {
        const raw = loadLocalStore();
        const nextId = Math.max(100, ...raw.raw_tickets.map((t) => t.ticketID)) + 1;
        raw.raw_tickets.push({ ticketID: nextId, resolution: "", ...payload });
        saveLocalStore(raw);
        renderAll();
      } else {
        await apiRequest("/api/tickets", { method: "POST", body: JSON.stringify(payload) });
        await refreshFromBackend();
      }
      e.target.reset();
      closeNewModal();
      showToast("Support ticket created.");
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Edit Ticket Drawer
  document.getElementById("close-drawer-btn").addEventListener("click", closeTicketDrawer);
  document.getElementById("ticket-drawer-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "ticket-drawer-backdrop") closeTicketDrawer();
  });

  document.getElementById("edit-ticket-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.selectedTicketId) return;
    const fd = new FormData(e.target);
    const payload = {
      customerID: Number(fd.get("customerID")),
      productID: Number(fd.get("productID")),
      ticketTypeID: Number(fd.get("ticketTypeID")),
      ticketChannelID: Number(fd.get("ticketChannelID")),
      ticketStatusID: Number(fd.get("ticketStatusID")),
      ticketPriorityID: Number(fd.get("ticketPriorityID")),
      ticketSubject: String(fd.get("ticketSubject")).trim(),
      ticketDescription: String(fd.get("ticketDescription")).trim(),
      resolution: String(fd.get("resolution")).trim(),
      firstResponseTime: Number(fd.get("firstResponseTime") || 0),
      timeToResolution: Number(fd.get("timeToResolution") || 0),
      customerSatisfactionRating: fd.get("customerSatisfactionRating")
        ? Number(fd.get("customerSatisfactionRating"))
        : null,
    };

    try {
      if (state.useLocalFallback) {
        const raw = loadLocalStore();
        const idx = raw.raw_tickets.findIndex((t) => t.ticketID === state.selectedTicketId);
        if (idx >= 0) raw.raw_tickets[idx] = { ...raw.raw_tickets[idx], ...payload };
        saveLocalStore(raw);
        renderAll();
      } else {
        await apiRequest(`/api/tickets/${state.selectedTicketId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        await refreshFromBackend();
      }
      closeTicketDrawer();
      showToast(`Ticket #${state.selectedTicketId} updated.`);
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById("delete-ticket-btn").addEventListener("click", async () => {
    if (!state.selectedTicketId) return;
    const id = state.selectedTicketId;
    try {
      if (state.useLocalFallback) {
        const raw = loadLocalStore();
        raw.raw_tickets = raw.raw_tickets.filter((t) => t.ticketID !== id);
        saveLocalStore(raw);
        renderAll();
      } else {
        await apiRequest(`/api/tickets/${id}`, { method: "DELETE" });
        await refreshFromBackend();
      }
      closeTicketDrawer();
      showToast(`Ticket #${id} deleted.`);
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Add Customer
  document.getElementById("customer-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      customerName: String(fd.get("customerName")).trim(),
      customerEmail: String(fd.get("customerEmail")).trim().toLowerCase(),
      customerAge: Number(fd.get("customerAge")),
      customerGender: String(fd.get("customerGender")).trim(),
    };
    try {
      if (state.useLocalFallback) {
        const raw = loadLocalStore();
        if (raw.customers.some((c) => c.customerEmail.toLowerCase() === payload.customerEmail)) {
          throw new Error("customerEmail must be unique.");
        }
        const nextId = Math.max(0, ...raw.customers.map((c) => c.customerID)) + 1;
        raw.customers.push({ customerID: nextId, ...payload });
        saveLocalStore(raw);
        renderAll();
      } else {
        await apiRequest("/api/customers", { method: "POST", body: JSON.stringify(payload) });
        await refreshFromBackend();
      }
      e.target.reset();
      showToast("Customer added.");
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Add Product
  document.getElementById("product-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      productName: String(fd.get("productName")).trim(),
      dateOfPurchase: String(fd.get("dateOfPurchase")).trim(),
    };
    try {
      if (state.useLocalFallback) {
        const raw = loadLocalStore();
        const nextId = Math.max(0, ...raw.products.map((p) => p.productID)) + 1;
        raw.products.push({ productID: nextId, ...payload });
        saveLocalStore(raw);
        renderAll();
      } else {
        await apiRequest("/api/products", { method: "POST", body: JSON.stringify(payload) });
        await refreshFromBackend();
      }
      e.target.reset();
      showToast("Product added.");
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Add Lookup Value
  document.getElementById("lookups-grid").addEventListener("submit", async (e) => {
    const form = e.target.closest("form[data-lookup-key]");
    if (!form) return;
    e.preventDefault();
    const key = form.dataset.lookupKey;
    const col = form.dataset.lookupCol;
    const input = form.querySelector("input");
    const val = input.value.trim();
    if (!val) return;

    try {
      if (state.useLocalFallback) {
        const raw = loadLocalStore();
        const list = raw[key];
        if (list.some((item) => item[col].toLowerCase() === val.toLowerCase())) {
          throw new Error(`${col} must be unique.`);
        }
        const idCol = Object.keys(list[0])[0];
        const nextId = Math.max(0, ...list.map((i) => i[idCol])) + 1;
        list.push({ [idCol]: nextId, [col]: val });
        saveLocalStore(raw);
        renderAll();
      } else {
        await apiRequest(`/api/lookups/${key}`, {
          method: "POST",
          body: JSON.stringify({ [col]: val }),
        });
        await refreshFromBackend();
      }
      input.value = "";
      showToast(`Added "${val}" to ${key}.`);
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Reset Demo Data
  document.getElementById("reset-db-btn").addEventListener("click", async () => {
    try {
      if (state.useLocalFallback) {
        saveLocalStore(SEED_FALLBACK);
        renderAll();
      } else {
        state.data = await apiRequest("/api/reset", { method: "POST", body: "{}" });
        renderAll();
      }
      showToast("Demo data reset to initial seed.");
    } catch (err) {
      showToast(err.message, true);
    }
  });
}

bindEvents();
bootstrap();
