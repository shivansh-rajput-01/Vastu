import React, { useState, useRef, useEffect, useMemo } from "react";
import { Stage, Layer, Image as KonvaImage, Line, Circle, Text, Group, Wedge, Rect } from "react-konva";
import useImage from "use-image";

const ZONES_DATA_16 = {
  N: { name: "North", color: "#0000FF", attr: "Money and Opportunities", element: "Water", covers: "BHALLAT (spread over 2 padas of Pishach Vithi & Manushya Vithi N4), SOMA (spread over 2 padas of Pishach Vithi & Manushya Vithi N5), BHUDHAR (occupies Dev Vithi)" },
  NNE: { name: "North-North-East", color: "#0000FF", attr: "Health and Immunity", element: "Water", covers: "BHUJANG (spread over 2 padas of Pishach Vithi & Manushya Vithi N6), ADITI (spread over 1 pada of Pishach Vithi N7), APA (occupies Manushya Vithi), BHUDHAR (occupies Dev Vithi)" },
  NE: { name: "North-East", color: "#0000FF", attr: "Clarity of Mind", element: "Water", covers: "DITI (spread over 1 pada of Pishach Vithi N8), APA (occupies Manushya Vithi), BHUDHAR (occupies Dev Vithi), SHIKHI (spread over 1 pada of Pishach Vithi E1), APAVATSA (occupies Manushya Vithi), ARYAMA (occupies Dev Vithi)" },
  ENE: { name: "East-North-East", color: "#008000", attr: "Recreation and Fun", element: "Air", covers: "PARJANYA (spread over 1 pada of Pishach Vithi E2), APAVATSA (occupies Manushya Vithi), ARYAMA (occupies Dev Vithi), JAYANTA (spread over 2 padas of Pishach Vithi & Manushya Vithi E3), ARYAMA (occupies Dev Vithi)" },
  E: { name: "East", color: "#008000", attr: "Social Association", element: "Air", covers: "INDRA (spread over 2 padas of Pishach Vithi & Manushya Vithi E4), RAVI (spread over 2 padas of Pishach Vithi & Manushya Vithi E5), ARYAMA (occupies Dev Vithi)" },
  ESE: { name: "East-South-East", color: "#008000", attr: "Anxiety and Analysis", element: "Air", covers: "SATYA (spread over 2 padas of Pishach Vithi E6), BHRISH (spread over 1 pada of Pishach Vithi E7), SAVITA (occupies Manushya Vithi), ARYAMA (occupies Dev Vithi)" },
  SE: { name: "South-East", color: "#FF0000", attr: "Cash Flow", element: "Fire", covers: "AKASH (spread over 1 pada of Pishach Vithi E8), SAVITA (occupies Manushya Vithi), ARYAMA (occupies Dev Vithi), ANIL (spread over 1 pada of Pishach Vithi S1), SOSHA (occupies Manushya Vithi), VIVASVAN (occupies Dev Vithi)" },
  SSE: { name: "South-South-East", color: "#FF0000", attr: "Power and Confidence", element: "Fire", covers: "PUSHA (spread over 1 pada of Pishach Vithi S2), SOSHA (occupies Manushya Vithi), VIVASVAN (occupies Dev Vithi), VITHATHA (spread over 2 padas of Pishach Vithi & Manushya Vithi S3), VIVASVAN (occupies Dev Vithi)" },
  S: { name: "South", color: "#FF0000", attr: "Rest, Relaxation and Fame", element: "Fire", covers: "GRIHAKSHAT (spread over 2 padas of Pishach Vithi & Manushya Vithi S4), YAMA (spread over 2 padas of Pishach Vithi & Manushya Vithi S5), VIVASVAN (occupies Dev Vithi)" },
  SSW: { name: "South-South-West", color: "#FFFF00", attr: "Expenditure and Wastage", element: "Earth", covers: "GANDHARVA (spread over 2 padas of Pishach Vithi & Manushya Vithi S6), BHRINGARAJ (spread over 1 pada of Pishach Vithi S7), INDRA (occupies Manushya Vithi), VIVASVAN (occupies Dev Vithi)" },
  SW: { name: "South-West", color: "#FFFF00", attr: "Relationship and Skills", element: "Earth", covers: "MRIGA (spread over 1 pada of Pishach Vithi S8), INDRA occupies Manushya Vithi, VIVASVAN occupies Dev Vithi, PITRI (spread over 1 pada of Pishach Vithi W1), JAYA occupies Manushya Vithi, MITRA in Dev Vithi" },
  WSW: { name: "West-South-West", color: "#A9A9A9", attr: "Educations and Savings", element: "Space", covers: "DAUVARIK (spread over 1 pada of Pishach Vithi W2), JAYA occupies Manushya Vithi, MITRA in Dev Vithi, SUGRIVA (spread over 2 padas of Pishach Vithi & Manushya Vithi W3), MITRA in Dev Vithi" },
  W: { name: "West", color: "#A9A9A9", attr: "Gains and Profits", element: "Space", covers: "PUSHPADANT (spread over 2 padas of Pishach Vithi & Manushya Vithi W4), VARUN (spread over 2 padas of Pishach Vithi & Mathushya Vithi W5), MITRA in Dev Vithi" },
  WNW: { name: "West-North-West", color: "#A9A9A9", attr: "Depression", element: "Space", covers: "ASURA (spread over 2 padas of Pishach Vithi & Manushya Vithi W6), SOSHA (spread over 1 pada of Pishach Vithi W7), RUDRA occupies Manushya Vithi, MITRA in Dev Vithi" },
  NW: { name: "North-West", color: "#A9A9A9", attr: "Support and Banking", element: "Earth", covers: "PAPA YAKSHMA (spread over 1 pada of Pishach Vithi W8), RUDRA occupies Manushya Vithi, MITRA occupies Dev Vithi, ROGA (spread over 1 pada of Pishach Vithi N1), RAJYAKSHAMA occupies Manushya Vithi, BHUDHAR in Dev Vithi" },
  NNW: { name: "North-North-West", color: "#0000FF", attr: "Attraction and Sex", element: "Water", covers: "NAGA (spread over 1 pada of Pishach Vithi N2), RAJYAKSHAMA occupies Manushya Vithi, BHUDHAR in Dev Vithi, MUKHYA (spread over 2 padas of Pishach Vithi & Manushya Vithi N3), BHUDHAR in Dev Vithi" }
};

const ZONES_DATA_8 = {
  N: { desc: "DISHA RULING PLANET : MERCURY DISHA PALAK DIETY : KUBER DISHA PALAK VEHICLE : WHITE HORSE DISHA PALAK WEAPON : GADA ASTHLAKSHMI : DHANLAKSHMI COLOUR : GREEN North direction represent Money or Treasure and New opportunities." },
  NE: { desc: "DISHA RULING PLANET : JUPITER DISHA PALAK DIETY : SHIVA / ISHAAN DISHA PALAK VEHICLE : VRASHABH DISHA PALAK WEAPON : TRISHUL ASTHLAKSHMI : SANTAAN LAKSHAMI COLOUR : YELLOW It is the Zone of Wisdom, Meditation and Inspiration. In Vastu, this Zone is ideal for Meditation." },
  E: { desc: "DISHA RULING PLANET : SUN DISHA PALAK DIETY : INDRA DISHA PALAK VEHICLE : DISHA PALAK WEAPON : VAJRAYUDH ASTHLAKSHMI : AISHWARYA LAKSHMI COLOUR : WHITE The energy generated by East Zone facilitates the Social Connectivity. It is the ideal Zone for a Drawing Room." },
  SE: { desc: "DISHA RULING PLANET : VENUS DISHA PALAK DIETY : AGNIDEV DISHA PALAK VEHICLE : BAKRA DISHA PALAK WEAPON : SHAKTI ASTHLAKSHMI : DHANLAKSHMI COLOUR : BROWN, MULTI COLOUR South East Direction is responsible for good health and healthy finanace." },
  S: { desc: "DISHA RULING PLANET : MARS DISHA PALAK DIETY : YAM DISHA PALAK VEHICLE : MAHISH DISHA PALAK WEAPON : KAALPAASH ASTHLAKSHMI : AADILAKSHMI COLOUR : RED Most importantly, this is the Zone of Fame, Recognition and Social Reputation." },
  SW: { desc: "DISHA RULING PLANET : RAHU DISHA PALAK DIETY : NAIRUTI DISHA PALAK VEHICLE : NAR (MANUSHAYA) DISHA PALAK WEAPON : SWORD ASTHLAKSHMI : DHAIRYA LAKSHAMI COLOUR : SMOOKY It is the direction of Skill, Marriage, Family Harmony, Bonding, Stability in life and Relationships." },
  W: { desc: "DISHA RULING PLANET : SATURN DISHA PALAK DIETY : VARUN DEV DISHA PALAK VEHICLE : CROCODILE (MAGAR) DISHA PALAK WEAPON : PAASH ASTHLAKSHMI : GAJ LAKSHMI COLOUR : BLACK The West direction is capable of giving success, glory, fame and fortune. The energy of this Zone ensures that no action or effort made by you goes waste." },
  NW: { desc: "DISHA RULING PLANET : MOON DISHA PALAK DIETY : VAAYU DEV DISHA PALAK VEHICLE : HIRAN ( DEER) DISHA PALAK WEAPON : ANKUSH ASTHLAKSHMI : VIJAY LAKSHMI COLOUR : WHITE The North West is responsible for relationsships, friends, enemies and support system.The North-West Zone generates the energy that attracts Supportive and Helpful people for any cause you pursue." }
};

const ZONES_KEYS = Object.keys(ZONES_DATA_16);

const isPointInPoly = (poly, pt) => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect = ((yi > pt.y) !== (yj > pt.y)) && (pt.x < (xj - xi) * (pt.y - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
};

const VastuBarChartModal = ({ zoneAreas, onClose, division }) => {
  const chartWidth = 1000;
  const chartHeight = 550;
  const pL = 100; const pR = 150; const pT = 50; const pB = 80;
  const activeKeys = division === 16 ? ZONES_KEYS : ZONES_KEYS.filter((_, i) => i % 2 === 0);

  const stats = useMemo(() => {
    const areas = activeKeys.map(k => zoneAreas[k] || 0);
    const totalArea = areas.reduce((a, b) => a + b, 0);
    const minA = Math.min(...areas);
    const maxA = Math.max(...areas);
    const A = totalArea / division; 
    return { balancedArea: A, lowerB: A - (A - minA) / 2, upperB: A + (maxA - A) / 2, maxA: Math.max(maxA, A + 50) };
  }, [zoneAreas, division, activeKeys]);

  if (!stats) return null;
  const iH = chartHeight - pT - pB;
  const yScale = (v) => (v / (stats.maxA || 1)) * iH;

  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 3000 }}>
      <div style={{ backgroundColor: "white", padding: "30px", borderRadius: "15px", position: "relative", boxShadow: "0 0 20px rgba(0,0,0,0.5)" }}>
        <button onClick={onClose} style={{ position: "absolute", top: "15px", right: "15px", background: "#e74c3c", color: "white", border: "none", borderRadius: "50%", width: "35px", height: "35px", cursor: "pointer", fontWeight: "bold" }}>X</button>
        <h2 style={{ textAlign: "center", margin: "0 0 20px 0" }}>BAR CHART</h2>
        <Stage width={chartWidth} height={chartHeight}>
          <Layer>
            {[0, 0.25, 0.5, 0.75, 1].map(tick => (
              <Group key={tick}>
                <Text x={pL - 55} y={chartHeight - pB - yScale(stats.maxA * tick) - 5} text={Math.round(stats.maxA * tick).toString()} fontSize={12} width={50} align="right" />
                <Line points={[pL - 5, chartHeight - pB - yScale(stats.maxA * tick), pL, chartHeight - pB - yScale(stats.maxA * tick)]} stroke="#333" />
              </Group>
            ))}
            <Line points={[pL, pT, pL, chartHeight - pB]} stroke="#333" strokeWidth={2} />
            <Line points={[pL, chartHeight - pB, chartWidth - pR, chartHeight - pB]} stroke="#333" strokeWidth={2} />
            {activeKeys.map((k, i) => {
              const area = zoneAreas[k] || 0;
              const bW = (chartWidth - pL - pR) / activeKeys.length;
              const x = pL + i * bW;
              const h = yScale(area);
              return (
                <Group key={k}>
                  <Rect x={x + 5} y={chartHeight - pB - h} width={bW - 10} height={h} fill={ZONES_DATA_16[k].color} stroke="#333" strokeWidth={1} />
                  <Text x={x} y={chartHeight - pB + 10} width={bW} text={k} align="center" fontSize={11} fontStyle="bold" />
                  <Text x={x + bW/2 + 4} y={chartHeight - pB - h - 10} text={Math.round(area).toString()} rotation={-90} fontSize={10} fontStyle="bold" />
                </Group>
              );
            })}
            <Line points={[pL, chartHeight-pB-yScale(stats.upperB), chartWidth-pR, chartHeight-pB-yScale(stats.upperB)]} stroke="red" dash={[8, 4]} strokeWidth={2} />
            <Text x={chartWidth-pR+5} y={chartHeight-pB-yScale(stats.upperB)-6} text="Upper Balance" fill="red" fontStyle="bold" />
            <Line points={[pL, chartHeight-pB-yScale(stats.balancedArea), chartWidth-pR, chartHeight-pB-yScale(stats.balancedArea)]} stroke="green" dash={[5, 5]} strokeWidth={2} />
            <Text x={chartWidth-pR+5} y={chartHeight-pB-yScale(stats.balancedArea)-6} text="Line of Balance" fill="green" fontStyle="bold" />
            <Line points={[pL, chartHeight-pB-yScale(stats.lowerB), chartWidth-pR, chartHeight-pB-yScale(stats.lowerB)]} stroke="red" dash={[8, 4]} strokeWidth={2} />
            <Text x={chartWidth-pR+5} y={chartHeight-pB-yScale(stats.lowerB)-6} text="Lower Balance" fill="red" fontStyle="bold" />
          </Layer>
        </Stage>
      </div>
    </div>
  );
};

const VastuToolProfessional = () => {
  const [imageSrc, setImageSrc] = useState(null);
  const [image] = useImage(imageSrc);
  const [points, setPoints] = useState([]);
  const [isClosed, setIsClosed] = useState(false);
  const [selectedWallIndex, setSelectedWallIndex] = useState(0);
  const [wallDegree, setWallDegree] = useState(0);
  const [division, setDivision] = useState(16);
  const [northRotation, setNorthRotation] = useState(0);
  const [hoveredZone, setHoveredZone] = useState(null);
  const [clickedZone, setClickedZone] = useState(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [imgRect, setImgRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [showChart, setShowChart] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const cw = containerRef.current.offsetWidth;
      const ch = containerRef.current.offsetHeight;
      setSize({ width: cw, height: ch });
      if (image) {
        const scale = Math.min((cw * 0.8) / image.width, (ch * 0.8) / image.height);
        setImgRect({ x: (cw - image.width * scale) / 2, y: (ch - image.height * scale) / 2, width: image.width * scale, height: image.height * scale });
      }
    }
  }, [image]);

  const center = useMemo(() => {
    if (!isClosed || points.length < 3) return null;
    let x = 0, y = 0, area = 0;
    for (let i = 0; i < points.length; i++) {
      let j = (i + 1) % points.length;
      let f = points[i].x * points[j].y - points[j].x * points[i].y;
      area += f; x += (points[i].x + points[j].x) * f; y += (points[i].y + points[j].y) * f;
    }
    return { x: x / (3 * area), y: y / (3 * area) };
  }, [isClosed, points]);

  const wallMid = useMemo(() => (isClosed && points.length >= 2) ? {
    x: (points[selectedWallIndex].x + points[(selectedWallIndex + 1) % points.length].x) / 2,
    y: (points[selectedWallIndex].y + points[(selectedWallIndex + 1) % points.length].y) / 2
  } : null, [isClosed, points, selectedWallIndex]);

  useEffect(() => {
    if (center && wallMid) {
      const calcAngle = Math.atan2(wallMid.y - center.y, wallMid.x - center.x) * (180 / Math.PI);
      setNorthRotation(calcAngle - wallDegree);
    }
  }, [wallDegree, center, wallMid]);

  const zoneAreas = useMemo(() => {
    if (!center || !isClosed) return {};
    const areas = {};
    const sampleSize = 35;
    ZONES_KEYS.forEach(k => areas[k] = 0);
    const minX = Math.min(...points.map(p => p.x)), maxX = Math.max(...points.map(p => p.x));
    const minY = Math.min(...points.map(p => p.y)), maxY = Math.max(...points.map(p => p.y));
    for (let x = minX; x <= maxX; x += (maxX - minX) / sampleSize) {
      for (let y = minY; y <= maxY; y += (maxY - minY) / sampleSize) {
        if (isPointInPoly(points, { x, y })) {
          let angle = Math.atan2(y - center.y, x - center.x) * (180 / Math.PI);
          let relativeAngle = (angle - northRotation + 360 + 11.25) % 360;
          let zoneIdx = Math.floor(relativeAngle / 22.5);
          if (ZONES_KEYS[zoneIdx]) areas[ZONES_KEYS[zoneIdx]] += 1;
        }
      }
    }
    return areas;
  }, [center, isClosed, points, northRotation]);

  const activeIdx = clickedZone !== null ? clickedZone : hoveredZone;
  const activeKey = activeIdx !== null ? ZONES_KEYS[activeIdx] : null;

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh", fontFamily: "'Segoe UI', Roboto, sans-serif", overflow: "hidden" }}>
      <div style={{ width: "320px", background: "#2c3e50", color: "white", padding: "15px", boxShadow: "2px 0 10px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column", gap: "8px" }}>
        <h3 style={{ borderBottom: "1px solid #34495e", paddingBottom: "5px", margin: 0, fontSize: "18px" }}>Vastu Designer Pro</h3>
        <input type="file" onChange={(e) => setImageSrc(URL.createObjectURL(e.target.files[0]))} style={{ fontSize: "12px", margin: "5px 0" }} />
        {isClosed && (
          <div style={{ background: "#34495e", padding: "10px", borderRadius: "8px", fontSize: "12px" }}>
            <label>DIVISION MODE</label>
            <select value={division} onChange={(e) => setDivision(Number(e.target.value))} style={{ width: "100%", padding: "6px", margin: "4px 0", borderRadius: "4px" }}>
              <option value={16}>16 Zones</option>
              <option value={8}>8 Zones</option>
            </select>
            <label>REF WALL</label>
            <select value={selectedWallIndex} onChange={(e) => setSelectedWallIndex(Number(e.target.value))} style={{ width: "100%", padding: "6px", margin: "4px 0", borderRadius: "4px" }}>
              {points.map((_, i) => <option key={i} value={i}>Wall P{i}-P{(i+1)%points.length}</option>)}
            </select>
            <label>COMPASS ANGLE</label>
            <input type="number" value={wallDegree} onChange={(e) => setWallDegree(Number(e.target.value))} style={{ width: "90%", padding: "6px", margin: "4px 0", borderRadius: "4px" }} />
            <button onClick={() => setShowChart(true)} style={{ width: "100%", padding: "8px", background: "#f1c40f", color: "#2c3e50", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", marginTop: "5px" }}>Show Analysis Chart</button>
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <button onClick={() => setIsClosed(true)} disabled={points.length < 3 || isClosed} style={{ padding: "10px", background: "#27ae60", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}>Fix Boundary</button>
          <button onClick={() => { setPoints([]); setIsClosed(false); setClickedZone(null); }} style={{ padding: "10px", background: "#e74c3c", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "13px" }}>Reset Plan</button>
        </div>
        <div style={{ background: "white", color: "#333", padding: "12px", borderRadius: "10px", flexGrow: 1, maxHeight: "250px", overflowY: "auto", fontSize: "12px", border: "1px solid #ddd" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" }}>
            <b style={{ color: "#2c3e50" }}>DESCRIPTION</b>
            {clickedZone !== null && <span onClick={() => setClickedZone(null)} style={{ cursor: "pointer", color: "red", fontWeight: "bold" }}>✖</span>}
          </div>
          <hr style={{ opacity: 0.2, margin: "5px 0" }}/>
          {activeKey ? (
            division === 16 ? (
              <div>
                <b style={{ color: ZONES_DATA_16[activeKey].color, fontSize: "14px" }}>{ZONES_DATA_16[activeKey].name}</b>
                <p style={{ margin: "4px 0" }}><b>Attribute:</b> {ZONES_DATA_16[activeKey].attr}</p>
                <p style={{ margin: "4px 0" }}><b>Element:</b> {ZONES_DATA_16[activeKey].element}</p>
                <p style={{ margin: "4px 0" }}><b>Covers:</b> {ZONES_DATA_16[activeKey].covers}</p>
              </div>
            ) : (
              ZONES_DATA_8[activeKey] ? (
                <div>
                  <b style={{ color: ZONES_DATA_16[activeKey].color, fontSize: "14px" }}>{ZONES_DATA_16[activeKey].name}</b>
                  <p style={{ marginTop: "4px", lineHeight: "1.3" }}>{ZONES_DATA_8[activeKey].desc}</p>
                </div>
              ) : <p>Hover 8 main directions</p>
            )
          ) : <p style={{ color: "#7f8c8d" }}>Hover or click a zone.</p>}
        </div>
      </div>
      <div ref={containerRef} style={{ flexGrow: 1, background: "#ecf0f1", position: "relative" }}>
        <Stage width={size.width} height={size.height} onMouseDown={(e) => { if (isClosed || !imageSrc) return; setPoints([...points, e.target.getStage().getPointerPosition()]); }}>
          <Layer>
            {image && <KonvaImage image={image} x={imgRect.x} y={imgRect.y} width={imgRect.width} height={imgRect.height} opacity={0.6} listening={false} />}
            {center && (
              <Group>
                {ZONES_KEYS.map((k, i) => {
                  const angleStep = 360 / division;
                  const sliceCenterAngle = northRotation + (i * 22.5); // Fixed for orange line
                  const lblA = sliceCenterAngle * (Math.PI/180);
                  if (division === 8 && i % 2 !== 0) return null;
                  return (
                    <Group key={k}>
                      <Wedge 
                        x={center.x} y={center.y} radius={2000} angle={angleStep} 
                        rotation={northRotation + (division === 8 ? (Math.floor(i/2) * 45) - 22.5 : (i * 22.5) - 11.25)} 
                        fill={hoveredZone === i || clickedZone === i ? ZONES_DATA_16[k].color + "44" : "transparent"} 
                        stroke="rgba(0,0,0,0.3)" strokeWidth={1.0}
                        onMouseEnter={() => setHoveredZone(i)} onMouseLeave={() => setHoveredZone(null)}
                        onClick={() => setClickedZone(i)} />
                      <Line points={[center.x, center.y, center.x + Math.cos(lblA)*2000, center.y + Math.sin(lblA)*2000]} stroke="orange" dash={[5, 5]} opacity={0.5} listening={false} />
                      <Text x={center.x + Math.cos(lblA)*280} y={center.y + Math.sin(lblA)*280} text={k} fontSize={14} fontStyle="bold" fill={k === "N" ? "red" : "#2c3e50"} listening={false} offsetX={10} offsetY={10} />
                    </Group>
                  );
                })}
                {wallMid && <Line points={[center.x, center.y, wallMid.x, wallMid.y]} stroke="red" dash={[10, 5]} strokeWidth={2} listening={false} />}
                <Circle x={center.x} y={center.y} radius={8} fill="gold" stroke="#000" listening={false} />
              </Group>
            )}
            <Line points={points.flatMap(p => [p.x, p.y])} stroke="#2c3e50" strokeWidth={3} closed={isClosed} fill="rgba(52, 152, 219, 0.1)" listening={false} />
            {points.map((p, i) => (
              <Group key={i} listening={false}>
                <Circle x={p.x} y={p.y} radius={6} fill="#e74c3c" stroke="#fff" strokeWidth={2} />
                <Text x={p.x + 10} y={p.y - 20} text={`P${i}`} fontSize={14} fontStyle="bold" fill="#c0392b" />
              </Group>
            ))}
          </Layer>
        </Stage>
      </div>
      {showChart && <VastuBarChartModal zoneAreas={zoneAreas} division={division} onClose={() => setShowChart(false)} />}
    </div>
  );
};

export default VastuToolProfessional;
