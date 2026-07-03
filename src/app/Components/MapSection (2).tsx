"use client";

import { useEffect, useRef, useState } from "react";

const START_ZOOM = 13;
const END_ZOOM   = 17;
const LAT        = 4.6589;
const LNG        = -74.1063;
const ACCENT     = "#C8F53C";

export default function MapSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mapRef     = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const markerRef  = useRef<any>(null);
  const [infoVisible, setInfoVisible] = useState(false);

  /* ── Inicializar Leaflet solo en cliente ── */
  useEffect(() => {
    if (!mapRef.current) return;

    // Limpiar instancia previa si existe (React Strict Mode monta dos veces)
    if ((mapRef.current as any)._leaflet_id) {
      (mapRef.current as any)._leaflet_id = null;
    }
    if (leafletMap.current) {
      leafletMap.current.remove();
      leafletMap.current = null;
    }

    import("leaflet").then((L) => {
      if (!mapRef.current) return;

      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapRef.current, {
        center:          [LAT, LNG],
        zoom:            START_ZOOM,
        zoomControl:     false,
        scrollWheelZoom: false,
        dragging:        false,
        doubleClickZoom: false,
        touchZoom:       false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
      }).addTo(map);

      /* Pin personalizado verde neón */
      const pinIcon = L.divIcon({
        className: "",
        html: `
          <div style="
            width:28px;
            height:28px;
            background:${ACCENT};
            border:3px solid #fff;
            border-radius:50% 50% 50% 0;
            transform:rotate(-45deg);
            box-shadow:0 4px 16px rgba(200,245,60,.6);
          "></div>
        `,
        iconSize:   [28, 28],
        iconAnchor: [14, 28],
      });

      markerRef.current = L.marker([LAT, LNG], { icon: pinIcon, opacity: 0 }).addTo(map);
      leafletMap.current = map;

      // Forzar resize para que llene bien el contenedor
      setTimeout(() => map.invalidateSize(), 100);
    });

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  /* ── Scroll → zoom progresivo ── */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onScroll = () => {
      if (!leafletMap.current) return;

      const rect     = section.getBoundingClientRect();
      const total    = section.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / total);

      const newZoom = START_ZOOM + (END_ZOOM - START_ZOOM) * progress;
      leafletMap.current.setZoom(newZoom, { animate: false });

      if (progress >= 0.85) {
        markerRef.current?.setOpacity(1);
        setInfoVisible(true);
      } else {
        markerRef.current?.setOpacity(0);
        setInfoVisible(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ height: "300vh", position: "relative" }}
    >
      {/* Sticky wrapper */}
      <div style={{
        position: "sticky",
        top:      0,
        height:   "100vh",
        overflow: "hidden",
      }}>
        {/* Relative container */}
        <div style={{
          position: "relative",
          width:    "100%",
          height:   "100%",
        }}>

          {/* Mapa Leaflet */}
          <div
            ref={mapRef}
            style={{
              position: "absolute",
              inset:    0,
              width:    "100%",
              height:   "100%",
            }}
          />

          {/* Barra de info — aparece al 85% del scroll */}
          <div style={{
            position:             "absolute",
            bottom:               0,
            left:                 0,
            right:                0,
            background:           "rgba(200,245,60,0.88)",
            backdropFilter:       "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            padding:              "28px 40px",
            display:              "flex",
            alignItems:           "center",
            justifyContent:       "space-between",
            flexWrap:             "wrap",
            gap:                  "24px",
            transform:            infoVisible ? "translateY(0)" : "translateY(100%)",
            transition:           "transform 0.6s cubic-bezier(.22,1,.36,1)",
            zIndex:               50,
          }}>

            {/* Dirección */}
            <div>
              <p style={{
                fontFamily:    "'Genos',sans-serif",
                fontWeight:    700,
                fontSize:      11,
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color:         "#2D1B4E",
                marginBottom:  4,
              }}>
                Encuéntranos
              </p>
              <p style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontWeight: 700,
                fontSize:   16,
                color:      "#2D1B4E",
              }}>
                Cra. 75 #23f-17, Bogotá
              </p>
            </div>

            {/* Horarios */}
            <div>
              <p style={{
                fontFamily:    "'Genos',sans-serif",
                fontWeight:    700,
                fontSize:      11,
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color:         "#2D1B4E",
                marginBottom:  4,
              }}>
                Horario
              </p>
              <p style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize:   14,
                color:      "#2D1B4E",
                lineHeight: 1.6,
              }}>
                Lun – Sáb: 9:00 am – 7:00 pm<br />
                Dom y festivos: 10:00 am – 6:00 pm
              </p>
            </div>

            {/* Contacto */}
            <div>
              <p style={{
                fontFamily:    "'Genos',sans-serif",
                fontWeight:    700,
                fontSize:      11,
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color:         "#2D1B4E",
                marginBottom:  4,
              }}>
                Contacto
              </p>
              <p style={{
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontSize:   14,
                color:      "#2D1B4E",
                lineHeight: 1.7,
              }}>
                📞 Por confirmar<br />
                💬 WhatsApp próximamente
              </p>
            </div>

            {/* Redes */}
            <div>
              <p style={{
                fontFamily:    "'Genos',sans-serif",
                fontWeight:    700,
                fontSize:      11,
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color:         "#2D1B4E",
                marginBottom:  8,
              }}>
                Redes
              </p>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display:        "inline-flex",
                  alignItems:     "center",
                  gap:            6,
                  fontFamily:     "'Genos',sans-serif",
                  fontWeight:     700,
                  fontSize:       13,
                  letterSpacing:  ".06em",
                  textTransform:  "uppercase",
                  color:          "#2D1B4E",
                  background:     "rgba(45,27,78,.12)",
                  padding:        "6px 14px",
                  borderRadius:   999,
                  textDecoration: "none",
                }}
              >
                📘 Facebook
              </a>
            </div>

            {/* Botón cómo llegar */}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display:        "inline-flex",
                alignItems:     "center",
                gap:            8,
                padding:        "12px 24px",
                background:     "#2D1B4E",
                color:          "#C8F53C",
                borderRadius:   999,
                fontFamily:     "'Genos',sans-serif",
                fontWeight:     700,
                fontSize:       13,
                letterSpacing:  ".1em",
                textTransform:  "uppercase",
                textDecoration: "none",
                flexShrink:     0,
                boxShadow:      "0 4px 16px rgba(45,27,78,.25)",
              }}
            >
              Cómo llegar →
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
