// The map on the About page. The places come from the legend on the page, which comes from the "Map" form.
// It starts when a reader gets close to it, so nobody downloads a map they never see.
function startMap() {
  var osm = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, rendering © <a href="https://maps.eox.at">EOX</a>';
  function tiles(name, credit) { return L.tileLayer('https://tiles.maps.eox.at/wmts/1.0.0/' + name + '_3857/default/g/{z}/{y}/{x}.jpg', { attribution: credit, maxZoom: 13 }); }
  var styles = {
    plain: tiles('osm', osm),
    terrain: tiles('terrain-light', osm),
    satellite: tiles('s2cloudless', '<a href="https://cloudless.eox.at">EOxCloudless</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 &amp; 2017)')
  };

  var map = L.map('places-map', { zoomSnap: 0.25, minZoom: 0.5, maxZoom: 13, worldCopyJump: true, scrollWheelZoom: false, dragging: !L.Browser.mobile });
  map.attributionControl.setPrefix('');
  // On phones, one tap on the map lets a finger move it. Until then the page scrolls as usual.
  map.on('click popupopen', function () { map.dragging.enable(); });
  function side() { return innerWidth > 860 ? 340 : 12; }   // room for the legend, which sits on top of the map on wide screens
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, legend = document.getElementById('legend'), groups = L.layerGroup().addTo(map), places = [], back = null;
  map.getContainer().addEventListener('keydown', function (e) { if (e.key === 'Escape') map.closePopup(); });
  function icon(html, size) { return L.divIcon({ className: 'mark', html: html, iconSize: [size, size], popupAnchor: [0, -size / 2] }); }
  function current(button) { legend.querySelectorAll('li button').forEach(function (b) { b.setAttribute('aria-current', b === button); }); }

  legend.querySelectorAll('li button').forEach(function (button) {
    var at = button.dataset.at.split(',').map(parseFloat), box = button.closest('details');
    if (at.length !== 2 || isNaN(at[0]) || isNaN(at[1])) return;
    var place = { at: at, zoom: parseFloat(button.dataset.zoom) || 9, name: button.textContent };
    place.pin = L.marker(at, { icon: icon('<i class="pin ' + button.dataset.look + '"></i>', 26), title: place.name, alt: place.name });
    place.pin.bindPopup(button.nextElementSibling.innerHTML, { maxWidth: 250, autoPanPaddingTopLeft: [52, 12], autoPanPaddingBottomRight: [side(), 40] });
    place.pin.on('popupclose', function (e) { if (back === button && (document.activeElement === document.body || e.popup.getElement().contains(document.activeElement))) { button.focus(); } if (back === button) back = null; });
    place.pin.on('click', function () { box.open = true; current(button); });
    button.onclick = function (event) {
      current(button); map.closePopup();
      if (map.getZoom() < place.zoom - 0.5 || !map.getBounds().contains(at)) map.setView(at, place.zoom, { animate: false });
      if (!map.hasLayer(place.pin)) place.pin.addTo(map);
      place.pin.getPopup().options.autoPanPaddingBottomRight = [side(), 40];
      place.pin.openPopup();
      // Opened with the keyboard: move to the pop-up, and back to the legend when it closes.
      if (event.detail === 0) { back = button; var note = place.pin.getPopup().getElement(); note.tabIndex = -1; note.focus({ preventScroll: true }); }
      if (innerWidth <= 860) document.getElementById('places-map').scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
    };
    places.push(place);
  });
  legend.querySelectorAll('details').forEach(function (box) {
    box.ontoggle = function () { if (box.open) legend.querySelectorAll('details').forEach(function (d) { if (d !== box) d.open = false; }); };
  });

  // Places that would overlap at this zoom share one pin with a number.
  function draw() {
    groups.clearLayers(); var left = places.slice();
    while (left.length) {
      var first = left.shift(), spot = map.latLngToLayerPoint(first.at), near = [first];
      if (map.getZoom() < map.getMaxZoom()) left = left.filter(function (p) { if (map.latLngToLayerPoint(p.at).distanceTo(spot) > 20) return true; near.push(p); return false; });
      if (near.length === 1) { if (!map.hasLayer(first.pin)) first.pin.addTo(map); } else cluster(near);
    }
  }
  function cluster(near) {
    var names = near.map(function (p) { map.removeLayer(p.pin); return p.name; }).join(', ');
    L.marker(near[0].at, { icon: icon('<b>' + near.length + '</b>', 38), title: names, alt: names }).addTo(groups)
      .on('click', function () { map.fitBounds(L.latLngBounds(near.map(function (p) { return p.at; })), { paddingTopLeft: [90, 90], paddingBottomRight: [side() + 60, 90], maxZoom: map.getMaxZoom(), animate: false }); });
  }
  function all() {
    current(null); map.closePopup();
    if (!places.length) { map.setView([15, 0], 1.5); return; }
    map.fitBounds(L.latLngBounds(places.map(function (p) { return p.at; })), { paddingTopLeft: [30, 30], paddingBottomRight: [side() + 18, 30], maxZoom: 9, animate: false });
  }

  function style(name) {
    Object.keys(styles).forEach(function (s) { if (s === name) map.addLayer(styles[s]); else map.removeLayer(styles[s]); });
    document.querySelectorAll('.layers button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.layer === name); });
  }
  document.querySelectorAll('.layers button').forEach(function (b) { b.onclick = function () { style(b.dataset.layer); }; });
  document.getElementById('places-all').onclick = all;
  map.on('zoomend', draw); all(); draw(); style('satellite');
}

var mapBox = document.getElementById('places-map');
if ('IntersectionObserver' in window) {
  new IntersectionObserver(function (seen, watcher) {
    if (seen.some(function (x) { return x.isIntersecting; })) { watcher.disconnect(); startMap(); }
  }, { rootMargin: '300px' }).observe(mapBox);
} else startMap();
