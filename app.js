const DEMO_MODE = true;

let entities = [
  {
    id: 1,
    type: "company",
    name: "Nestle Barcelona",
    contact: "Laura Vidal",
    email: "laura.vidal@nestle-demo.com",
    phone: "+34 930 000 101",
    city: "Barcelona",
    country: "Espana",
    sector: "Alimentacion",
    status: "Activo",
    lat: 41.3874,
    lng: 2.1686,
    notes: "Centro logistico para el noreste peninsular.",
  },
  {
    id: 2,
    type: "client",
    name: "Cliente Pepe Martinez",
    contact: "Pepe Martinez",
    email: "pepe.martinez@example.com",
    phone: "+34 600 000 202",
    city: "Valencia",
    country: "Espana",
    sector: "Distribucion local",
    status: "Pendiente visita",
    lat: 39.4699,
    lng: -0.3763,
    notes: "Cliente minorista con demanda recurrente mensual.",
  },
  {
    id: 3,
    type: "company",
    name: "Alpine Tech GmbH",
    contact: "Klara Hoffmann",
    email: "operations@alpine-tech.example",
    phone: "+49 89 0000 301",
    city: "Munich",
    country: "Alemania",
    sector: "Tecnologia industrial",
    status: "Activo",
    lat: 48.1351,
    lng: 11.582,
    notes: "Proveedor europeo de componentes de automatizacion.",
  },
  {
    id: 4,
    type: "client",
    name: "Maison Retail Paris",
    contact: "Camille Moreau",
    email: "camille.moreau@example.fr",
    phone: "+33 1 00 00 40 1",
    city: "Paris",
    country: "Francia",
    sector: "Retail",
    status: "Activo",
    lat: 48.8566,
    lng: 2.3522,
    notes: "Cuenta estrategica para Francia y Benelux.",
  },
  {
    id: 5,
    type: "company",
    name: "Atlantic Foods Inc.",
    contact: "Nora Wilson",
    email: "nora.wilson@atlantic-demo.com",
    phone: "+1 212 000 0505",
    city: "Nueva York",
    country: "Estados Unidos",
    sector: "Importacion",
    status: "Activo",
    lat: 40.7128,
    lng: -74.006,
    notes: "Sede de operaciones para costa este.",
  },
  {
    id: 6,
    type: "client",
    name: "Grupo Norte MX",
    contact: "Sofia Rivas",
    email: "sofia.rivas@example.mx",
    phone: "+52 55 0000 606",
    city: "Ciudad de Mexico",
    country: "Mexico",
    sector: "Mayorista",
    status: "Negociacion",
    lat: 19.4326,
    lng: -99.1332,
    notes: "Posible expansion a tres almacenes regionales.",
  },
  {
    id: 7,
    type: "company",
    name: "Brasil Supply Hub",
    contact: "Rafael Costa",
    email: "rafael.costa@brasilhub.example",
    phone: "+55 11 0000 707",
    city: "Sao Paulo",
    country: "Brasil",
    sector: "Logistica",
    status: "Activo",
    lat: -23.5505,
    lng: -46.6333,
    notes: "Hub principal para America del Sur.",
  },
  {
    id: 8,
    type: "client",
    name: "Tokyo Fresh Market",
    contact: "Aiko Tanaka",
    email: "aiko.tanaka@example.jp",
    phone: "+81 3 0000 808",
    city: "Tokio",
    country: "Japon",
    sector: "Alimentacion premium",
    status: "Activo",
    lat: 35.6762,
    lng: 139.6503,
    notes: "Cliente de alto valor con entregas trimestrales.",
  },
  {
    id: 9,
    type: "company",
    name: "Pacific Trade AU",
    contact: "Oliver Brown",
    email: "oliver.brown@pacifictrade.example",
    phone: "+61 2 0000 909",
    city: "Sydney",
    country: "Australia",
    sector: "Comercio internacional",
    status: "Activo",
    lat: -33.8688,
    lng: 151.2093,
    notes: "Gestiona clientes de Australia y Nueva Zelanda.",
  },
  {
    id: 10,
    type: "client",
    name: "Cape Distribution",
    contact: "Mia Jacobs",
    email: "mia.jacobs@example.za",
    phone: "+27 21 000 1010",
    city: "Ciudad del Cabo",
    country: "Sudafrica",
    sector: "Distribucion",
    status: "Revision",
    lat: -33.9249,
    lng: 18.4241,
    notes: "Necesita analisis de coste por distancia antes de renovar.",
  },
];

const demoUsers = [
  { id: 1, email: "admin@empresa.com", password: "Empresa2026!", name: "Administracion", role: "admin", active: true },
  { id: 2, email: "logistica@empresa.com", password: "Logistica2026!", name: "Equipo logistica", role: "logistica", active: true },
  { id: 3, email: "trabajador@empresa.com", password: "demo123", name: "Equipo comercial", role: "worker", active: true },
];

const state = {
  map: null,
  markers: new Map(),
  routeLine: null,
  activeTileLayer: null,
  currentUser: null,
  auditLogs: [],
  users: demoUsers.map(({ password, ...user }) => ({
    ...user,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  })),
};

const elements = {
  loginView: document.querySelector("#loginView"),
  appView: document.querySelector("#appView"),
  loginForm: document.querySelector("#loginForm"),
  loginError: document.querySelector("#loginError"),
  userRole: document.querySelector("#userRole"),
  userName: document.querySelector("#userName"),
  logoutButton: document.querySelector("#logoutButton"),
  entityForm: document.querySelector("#entityForm"),
  entityFormStatus: document.querySelector("#entityFormStatus"),
  userForm: document.querySelector("#userForm"),
  userFormStatus: document.querySelector("#userFormStatus"),
  usersBody: document.querySelector("#usersBody"),
  entityOptions: document.querySelector("#entityOptions"),
  originInput: document.querySelector("#originInput"),
  destinationInput: document.querySelector("#destinationInput"),
  calculateButton: document.querySelector("#calculateButton"),
  clearRouteButton: document.querySelector("#clearRouteButton"),
  routeTitle: document.querySelector("#routeTitle"),
  distanceOutput: document.querySelector("#distanceOutput"),
  routeMeta: document.querySelector("#routeMeta"),
  entityDetails: document.querySelector("#entityDetails"),
  directoryBody: document.querySelector("#directoryBody"),
  directorySearch: document.querySelector("#directorySearch"),
  typeFilter: document.querySelector("#typeFilter"),
  companyCount: document.querySelector("#companyCount"),
  clientCount: document.querySelector("#clientCount"),
  activeCountries: document.querySelector("#activeCountries"),
  auditLogsBody: document.querySelector("#auditLogsBody"),
  logSearch: document.querySelector("#logSearch"),
  logActionFilter: document.querySelector("#logActionFilter"),
  refreshLogsButton: document.querySelector("#refreshLogsButton"),
  logsStatus: document.querySelector("#logsStatus"),
};

function init() {
  addAudit("DEMO_STATIC_MODE", { message: "Demo estatica para GitHub Pages" });
  bindEvents();
  showLogin();
}

function bindEvents() {
  elements.loginForm.addEventListener("submit", handleLogin);
  elements.logoutButton.addEventListener("click", logout);
  elements.calculateButton.addEventListener("click", calculateRoute);
  elements.clearRouteButton.addEventListener("click", clearRoute);
  elements.originInput.addEventListener("input", handleRouteInput);
  elements.destinationInput.addEventListener("input", handleRouteInput);
  elements.originInput.addEventListener("change", handleRouteInput);
  elements.destinationInput.addEventListener("change", handleRouteInput);
  elements.directorySearch.addEventListener("input", renderDirectory);
  elements.typeFilter.addEventListener("change", renderDirectory);
  elements.entityForm?.addEventListener("submit", handleCreateEntity);
  elements.entityForm?.addEventListener("reset", () => setEntityFormStatus(""));
  elements.userForm?.addEventListener("submit", handleCreateUser);
  elements.userForm?.addEventListener("reset", () => setUserFormStatus(""));
  elements.logSearch?.addEventListener("input", renderAuditLogs);
  elements.logActionFilter?.addEventListener("change", renderAuditLogs);
  elements.refreshLogsButton?.addEventListener("click", renderAuditLogs);

  document.querySelectorAll(".nav-stack a").forEach((link) => {
    link.addEventListener("click", () => setActiveNav(link));
  });
}

async function handleLogin(event) {
  event.preventDefault();
  const submitButton = elements.loginForm.querySelector('button[type="submit"]');
  const formData = new FormData(event.currentTarget);
  const email = String(formData.get("email")).trim().toLowerCase();
  const password = String(formData.get("password"));
  const user = demoUsers.find((item) => item.email === email && item.password === password && item.active);

  elements.loginError.textContent = "";
  submitButton.disabled = true;
  submitButton.textContent = "Entrando...";

  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.textContent = "Entrar";

    if (!user) {
      addAudit("LOGIN_FAILED", { email });
      elements.loginError.textContent = "Credenciales incorrectas";
      return;
    }

    const { password: _, ...safeUser } = user;
    addAudit("LOGIN_OK", { email: safeUser.email, role: safeUser.role });
    elements.loginForm.reset();
    showApp(safeUser);
  }, 250);
}

async function showApp(user) {
  state.currentUser = user;
  elements.loginView.classList.add("is-hidden");
  elements.appView.classList.remove("is-hidden");
  elements.userName.textContent = user.name;
  elements.userRole.textContent = getRoleLabel(user.role);
  updateRoleUi();
  hydrateSummary();
  hydrateOptions();
  renderDirectory();
  renderUsers();
  renderAuditLogs();

  window.setTimeout(() => {
    if (!state.map) {
      createMap();
    } else {
      state.map.invalidateSize();
      renderMapMarkers();
    }
  }, 50);
}

function showLogin() {
  state.currentUser = null;
  updateRoleUi();
  elements.appView.classList.add("is-hidden");
  elements.loginView.classList.remove("is-hidden");
}

function logout() {
  if (state.currentUser) {
    addAudit("LOGOUT", { email: state.currentUser.email });
  }
  clearRoute();
  elements.loginForm.reset();
  showLogin();
}

function handleCreateEntity(event) {
  event.preventDefault();
  if (!canCreateEntities()) {
    setEntityFormStatus("No tienes permisos para crear registros.", "error");
    return;
  }

  const entity = readEntityForm();
  if (!entity) return;

  const created = {
    ...entity,
    id: Math.max(...entities.map((item) => item.id)) + 1,
  };
  entities = [...entities, created];
  addAudit("CREATE_ENTITY", { name: created.name, type: created.type });
  elements.entityForm.reset();
  setEntityFormStatus(`${created.type === "company" ? "Empresa" : "Cliente"} guardado en esta demo.`, "success");
  hydrateSummary();
  hydrateOptions();
  renderDirectory();
  renderMapMarkers();
  focusEntity(created);
  window.location.hash = "#mapSection";
}

function readEntityForm() {
  const formData = new FormData(elements.entityForm);
  const type = String(formData.get("type") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const country = String(formData.get("country") || "").trim();
  const lat = parseCoordinate(formData.get("lat"));
  const lng = parseCoordinate(formData.get("lng"));

  if (!["company", "client"].includes(type)) return setFormError("Selecciona un tipo valido.");
  if (!name || !city || !country) return setFormError("Nombre, ciudad y pais son obligatorios.");
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) return setFormError("La latitud debe estar entre -90 y 90.");
  if (!Number.isFinite(lng) || lng < -180 || lng > 180) return setFormError("La longitud debe estar entre -180 y 180.");

  return {
    type,
    name,
    contact: cleanOptional(formData.get("contact")),
    email: cleanOptional(formData.get("email")),
    phone: cleanOptional(formData.get("phone")),
    city,
    country,
    sector: cleanOptional(formData.get("sector")),
    status: cleanOptional(formData.get("status")) || "Activo",
    lat,
    lng,
    notes: cleanOptional(formData.get("notes")),
  };
}

function setFormError(message) {
  setEntityFormStatus(message, "error");
  return null;
}

function handleCreateUser(event) {
  event.preventDefault();
  if (!isAdmin()) {
    setUserFormStatus("No tienes permisos para crear usuarios.", "error");
    return;
  }

  const formData = new FormData(elements.userForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const role = String(formData.get("role") || "").trim();
  const active = String(formData.get("active") || "true") === "true";
  const password = String(formData.get("password") || "");

  if (!name || !email || password.length < 10 || !["admin", "logistica", "worker"].includes(role)) {
    setUserFormStatus("Revisa nombre, email, rol y contrasena minima de 10 caracteres.", "error");
    return;
  }

  if (state.users.some((user) => user.email === email)) {
    setUserFormStatus("Ya existe un usuario con ese email en la demo.", "error");
    return;
  }

  const now = new Date().toISOString();
  const user = {
    id: Math.max(...state.users.map((item) => Number(item.id))) + 1,
    name,
    email,
    role,
    active,
    created_at: now,
    updated_at: now,
  };
  state.users = [user, ...state.users];
  addAudit("CREATE_USER", { email, role, active });
  elements.userForm.reset();
  setUserFormStatus(`Usuario ${email} creado en esta demo.`, "success");
  renderUsers();
  renderAuditLogs();
}

function setEntityFormStatus(message, stateName = "") {
  if (!elements.entityFormStatus) return;
  elements.entityFormStatus.textContent = message;
  elements.entityFormStatus.classList.toggle("is-success", stateName === "success");
  elements.entityFormStatus.classList.toggle("is-error", stateName === "error");
}

function setUserFormStatus(message, stateName = "") {
  if (!elements.userFormStatus) return;
  elements.userFormStatus.textContent = message;
  elements.userFormStatus.classList.toggle("is-success", stateName === "success");
  elements.userFormStatus.classList.toggle("is-error", stateName === "error");
}

function updateRoleUi() {
  const admin = isAdmin();
  const canCreate = canCreateEntities();
  document.querySelectorAll(".admin-only").forEach((node) => node.classList.toggle("is-hidden", !admin));
  document.querySelectorAll(".create-only").forEach((node) => node.classList.toggle("is-hidden", !canCreate));
}

function setActiveNav(activeLink) {
  document.querySelectorAll(".nav-stack a").forEach((link) => {
    link.classList.toggle("is-active", link === activeLink);
  });
}

function createMap() {
  if (!window.L) {
    document.querySelector("#map").innerHTML =
      '<div class="empty-state" style="padding: 24px">No se pudo cargar el mapa. Revisa la conexion a internet.</div>';
    return;
  }

  state.map = L.map("map", {
    worldCopyJump: false,
    zoomControl: true,
    minZoom: 2,
    maxBounds: [
      [-85, -180],
      [85, 180],
    ],
    maxBoundsViscosity: 0.85,
  }).setView([22, 2], 2);

  addStreetMapLayer();
  renderMapMarkers();
}

function addStreetMapLayer() {
  const streetLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      noWrap: true,
      attribution: "Tiles &copy; Esri, HERE, Garmin, FAO, NOAA, USGS | &copy; OpenStreetMap contributors",
    },
  );
  streetLayer.addTo(state.map);
  state.activeTileLayer = streetLayer;
}

function renderMapMarkers() {
  if (!state.map) return;
  state.markers.forEach((marker) => marker.remove());
  state.markers.clear();

  entities.forEach((entity) => {
    const marker = L.marker([entity.lat, entity.lng], { icon: createMarkerIcon(entity) });
    marker.bindPopup(`<strong>${escapeHtml(entity.name)}</strong><br>${escapeHtml(entity.city)}, ${escapeHtml(entity.country)}`);
    marker.addEventListener("click", () => focusEntity(entity));
    marker.addTo(state.map);
    state.markers.set(String(entity.id), marker);
  });
}

function createMarkerIcon(entity, role = "") {
  const glyph = entity.type === "company" ? "E" : "C";
  const label = role === "origin" ? "Origen" : role === "destination" ? "Destino" : "";
  const roleClass = role ? ` is-${role}` : "";
  return L.divIcon({
    className: "map-marker-shell",
    html: `
      <span class="map-pin ${entity.type}${roleClass}" title="${escapeHtml(entity.name)}">
        <span class="map-pin__glyph">${glyph}</span>
        ${label ? `<span class="map-pin__tag">${label}</span>` : ""}
      </span>
    `,
    iconSize: role ? [58, 68] : [42, 52],
    iconAnchor: role ? [29, 66] : [21, 50],
    popupAnchor: [0, -48],
  });
}

function handleRouteInput() {
  if (!state.map) return;
  const origin = getEntityByName(elements.originInput.value);
  const destination = getEntityByName(elements.destinationInput.value);
  removeRouteLine();
  elements.routeTitle.textContent = "Selecciona dos puntos";
  elements.distanceOutput.textContent = "-- km";
  elements.routeMeta.textContent = "Pulsa Calcular distancia cuando hayas elegido origen y destino.";
  resetMarkerIcons();
  if (origin) highlightMarker(origin, "origin");
  if (destination) highlightMarker(destination, String(destination.id) === String(origin?.id) ? "origin" : "destination");

  const selected = [origin, destination].filter(Boolean);
  if (selected.length === 1) {
    showEntityDetails(selected);
    state.map.setView([selected[0].lat, selected[0].lng], 5, { animate: true });
    state.markers.get(String(selected[0].id))?.openPopup();
  }
  if (selected.length === 2 && String(origin.id) !== String(destination.id)) {
    state.map.fitBounds(L.latLngBounds(selected.map((entity) => [entity.lat, entity.lng])).pad(0.32), { animate: true });
  }
}

function calculateRoute() {
  const origin = getEntityByName(elements.originInput.value);
  const destination = getEntityByName(elements.destinationInput.value);
  if (!origin || !destination) {
    elements.routeTitle.textContent = "Seleccion incompleta";
    elements.distanceOutput.textContent = "-- km";
    elements.routeMeta.textContent = "Elige un origen y un destino validos del directorio.";
    return;
  }
  if (String(origin.id) === String(destination.id)) {
    elements.routeTitle.textContent = "Mismo punto seleccionado";
    elements.distanceOutput.textContent = "0 km";
    elements.routeMeta.textContent = "Selecciona dos registros diferentes para comparar distancia.";
    showEntityDetails([origin]);
    return;
  }
  const kilometers = haversineDistance(origin, destination);
  elements.routeTitle.textContent = `${origin.name} -> ${destination.name}`;
  elements.distanceOutput.textContent = `${formatNumber(kilometers)} km`;
  elements.routeMeta.textContent = `${origin.city}, ${origin.country} a ${destination.city}, ${destination.country}`;
  showEntityDetails([origin, destination]);
  highlightRouteMarkers(origin, destination);
  drawRoute(origin, destination);
  addAudit("CALCULATE_DISTANCE", { origin: origin.name, destination: destination.name, kilometers });
}

function drawRoute(origin, destination) {
  if (!state.map) return;
  removeRouteLine();
  state.routeLine = L.polyline(
    [
      [origin.lat, origin.lng],
      [destination.lat, destination.lng],
    ],
    { color: "#1f7a5a", weight: 4, opacity: 0.86, dashArray: "8 10" },
  ).addTo(state.map);
  state.map.fitBounds(L.latLngBounds([[origin.lat, origin.lng], [destination.lat, destination.lng]]).pad(0.28), {
    animate: true,
  });
}

function clearRoute() {
  elements.originInput.value = "";
  elements.destinationInput.value = "";
  elements.routeTitle.textContent = "Selecciona dos puntos";
  elements.distanceOutput.textContent = "-- km";
  elements.routeMeta.textContent = "La distancia se calcula en linea recta sobre coordenadas.";
  elements.entityDetails.innerHTML =
    '<p class="empty-state">Haz clic en un marcador o calcula una ruta para ver los datos.</p>';
  removeRouteLine();
  if (state.map) {
    resetMarkerIcons();
    state.map.setView([22, 2], 2);
  }
}

function removeRouteLine() {
  if (!state.routeLine) return;
  state.routeLine.remove();
  state.routeLine = null;
}

function resetMarkerIcons() {
  entities.forEach((entity) => {
    const marker = state.markers.get(String(entity.id));
    if (!marker) return;
    marker.setIcon(createMarkerIcon(entity));
    marker.setZIndexOffset(entity.type === "company" ? 120 : 80);
  });
}

function highlightMarker(entity, role) {
  const marker = state.markers.get(String(entity.id));
  if (!marker) return;
  marker.setIcon(createMarkerIcon(entity, role));
  marker.setZIndexOffset(role === "origin" ? 1200 : 1100);
}

function highlightRouteMarkers(origin, destination) {
  resetMarkerIcons();
  highlightMarker(origin, "origin");
  highlightMarker(destination, "destination");
}

function focusEntity(entity) {
  showEntityDetails([entity]);
  if (state.map) {
    resetMarkerIcons();
    highlightMarker(entity, "origin");
    state.map.setView([entity.lat, entity.lng], 5, { animate: true });
    state.markers.get(String(entity.id))?.openPopup();
  }
}

function hydrateSummary() {
  elements.companyCount.textContent = entities.filter((item) => item.type === "company").length;
  elements.clientCount.textContent = entities.filter((item) => item.type === "client").length;
  elements.activeCountries.textContent = new Set(entities.map((item) => item.country)).size;
}

function hydrateOptions() {
  elements.entityOptions.innerHTML = entities.map((entity) => `<option value="${escapeHtml(entity.name)}"></option>`).join("");
}

function renderDirectory() {
  const query = elements.directorySearch.value.trim().toLowerCase();
  const type = elements.typeFilter.value;
  const filtered = entities.filter((entity) => {
    const matchesType = type === "all" || entity.type === type;
    const text = `${entity.name} ${entity.city} ${entity.country} ${entity.sector} ${entity.contact}`.toLowerCase();
    return matchesType && text.includes(query);
  });
  if (filtered.length === 0) {
    elements.directoryBody.innerHTML = `<tr><td colspan="6" class="empty-state">No hay registros que coincidan con el filtro.</td></tr>`;
    return;
  }
  elements.directoryBody.innerHTML = filtered
    .map(
      (entity) => `
        <tr data-id="${entity.id}">
          <td><span class="badge ${entity.type}">${entity.type === "company" ? "Empresa" : "Cliente"}</span></td>
          <td><strong>${escapeHtml(entity.name)}</strong></td>
          <td>${escapeHtml(entity.contact || "-")}<br><small>${escapeHtml(entity.email || "-")}</small></td>
          <td>${escapeHtml(entity.city)}, ${escapeHtml(entity.country)}</td>
          <td>${escapeHtml(entity.sector || "-")}</td>
          <td>${escapeHtml(entity.status || "-")}</td>
        </tr>
      `,
    )
    .join("");
  elements.directoryBody.querySelectorAll("tr").forEach((row) => {
    row.addEventListener("click", () => {
      const entity = getEntityById(row.dataset.id);
      if (entity) focusEntity(entity);
    });
  });
}

function renderUsers() {
  if (!elements.usersBody || !isAdmin()) return;
  elements.usersBody.innerHTML = state.users
    .map(
      (user) => `
        <tr>
          <td><strong>${escapeHtml(user.name)}</strong><br><small class="user-muted">${escapeHtml(user.email)}</small></td>
          <td><span class="log-action">${escapeHtml(getRoleLabel(user.role))}</span></td>
          <td>${user.active ? "Activo" : "Desactivado"}</td>
          <td>${escapeHtml(formatDate(user.created_at))}</td>
          <td>${escapeHtml(formatDate(user.updated_at))}</td>
        </tr>
      `,
    )
    .join("");
}

function renderAuditLogs() {
  if (!elements.auditLogsBody || !isAdmin()) return;
  const query = elements.logSearch.value.trim().toLowerCase();
  const action = elements.logActionFilter.value;
  const filtered = state.auditLogs.filter((log) => {
    const matchesAction = action === "all" || log.action === action;
    const text = `${log.action} ${log.user_email || ""} ${log.ip_address || ""} ${formatLogDetails(log.details)}`.toLowerCase();
    return matchesAction && text.includes(query);
  });
  elements.logsStatus.textContent = `${filtered.length} registros de demo cargados.`;
  if (filtered.length === 0) {
    elements.auditLogsBody.innerHTML = `<tr><td colspan="6" class="empty-state">No hay logs que coincidan con el filtro.</td></tr>`;
    return;
  }
  elements.auditLogsBody.innerHTML = filtered.map(renderAuditLogRow).join("");
}

function renderAuditLogRow(log) {
  const user = log.user_name || log.user_email || "Sistema";
  return `
    <tr>
      <td>${escapeHtml(formatDate(log.created_at))}</td>
      <td><strong>${escapeHtml(user)}</strong><br><small class="user-muted">${escapeHtml(log.user_email || "-")}</small></td>
      <td><span class="log-action ${getActionClass(log.action)}">${escapeHtml(log.action)}</span></td>
      <td>${escapeHtml(log.entity_type || "-")}</td>
      <td>${escapeHtml(log.ip_address || "demo")}</td>
      <td class="log-details">${escapeHtml(truncate(formatLogDetails(log.details), 180))}</td>
    </tr>
  `;
}

function showEntityDetails(items) {
  elements.entityDetails.innerHTML = items.map(renderDetailCard).join("");
}

function renderDetailCard(entity) {
  return `
    <article class="detail-card">
      <header>
        <div>
          <p class="eyebrow">${entity.type === "company" ? "Empresa" : "Cliente"}</p>
          <h3>${escapeHtml(entity.name)}</h3>
        </div>
        <span class="badge ${entity.type}">${escapeHtml(entity.status || "-")}</span>
      </header>
      <dl>
        <dt>Contacto</dt><dd>${escapeHtml(entity.contact || "-")}</dd>
        <dt>Email</dt><dd>${escapeHtml(entity.email || "-")}</dd>
        <dt>Telefono</dt><dd>${escapeHtml(entity.phone || "-")}</dd>
        <dt>Ciudad</dt><dd>${escapeHtml(entity.city)}, ${escapeHtml(entity.country)}</dd>
        <dt>Sector</dt><dd>${escapeHtml(entity.sector || "-")}</dd>
        <dt>Notas</dt><dd>${escapeHtml(entity.notes || "-")}</dd>
      </dl>
    </article>
  `;
}

function addAudit(action, details = {}) {
  const now = new Date().toISOString();
  state.auditLogs = [
    {
      id: state.auditLogs.length + 1,
      action,
      entity_type: details.type || null,
      entity_id: details.id || null,
      ip_address: "GitHub Pages demo",
      details,
      created_at: now,
      user_email: state.currentUser?.email || null,
      user_name: state.currentUser?.name || null,
    },
    ...state.auditLogs,
  ];
  renderAuditLogs();
}

function getRoleLabel(role) {
  const labels = { admin: "Administrador", logistica: "Logistica", worker: "Trabajador" };
  return labels[role] || role || "Usuario";
}

function isAdmin() {
  return state.currentUser?.role === "admin";
}

function canCreateEntities() {
  return ["admin", "logistica"].includes(state.currentUser?.role);
}

function getEntityByName(value) {
  const normalized = value.trim().toLowerCase();
  return entities.find((entity) => entity.name.toLowerCase() === normalized);
}

function getEntityById(id) {
  return entities.find((entity) => String(entity.id) === String(id));
}

function haversineDistance(origin, destination) {
  const radiusKm = 6371;
  const dLat = toRadians(destination.lat - origin.lat);
  const dLng = toRadians(destination.lng - origin.lng);
  const lat1 = toRadians(origin.lat);
  const lat2 = toRadians(destination.lat);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(radiusKm * c);
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function parseCoordinate(value) {
  return Number(String(value || "").trim().replace(",", "."));
}

function cleanOptional(value) {
  return String(value || "").trim();
}

function formatNumber(value) {
  return new Intl.NumberFormat("es-ES").format(value);
}

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
}

function formatLogDetails(details) {
  if (!details) return "{}";
  if (typeof details === "string") return details;
  return JSON.stringify(details);
}

function getActionClass(action) {
  if (action.includes("DELETE") || action === "LOGIN_FAILED" || action === "LOGIN_BLOCKED") return "danger";
  if (action.includes("UPDATE") || action === "VIEW_LOGS" || action === "VIEW_USERS") return "warning";
  return "";
}

function truncate(value, maxLength) {
  const text = String(value);
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

init();
