"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowLeft, ArrowRight, Armchair, CalendarDays, Check,
  ChevronDown, ChevronRight, CircleHelp, Clock3, Download, Eye, Grid2X2,
  LayoutDashboard, Minus, Plus, RotateCw, Save, Settings2, Sparkles,
  Square, Trash2, Users, Wine, X
} from "lucide-react";

type Item = { id: number; type: "round" | "long" | "stage" | "dance"; x: number; y: number; rotation: number; seats: number };
const initialItems: Item[] = [
  { id: 1, type: "round", x: 18, y: 22, rotation: 0, seats: 8 },
  { id: 2, type: "round", x: 49, y: 22, rotation: 0, seats: 8 },
  { id: 3, type: "round", x: 79, y: 22, rotation: 0, seats: 8 },
  { id: 4, type: "round", x: 18, y: 57, rotation: 0, seats: 8 },
  { id: 5, type: "round", x: 49, y: 57, rotation: 0, seats: 8 },
  { id: 6, type: "round", x: 79, y: 57, rotation: 0, seats: 8 },
  { id: 7, type: "stage", x: 49, y: 88, rotation: 0, seats: 0 },
  { id: 8, type: "dance", x: 49, y: 40, rotation: 0, seats: 0 },
];
const presets = [
  { name: "Wedding dinner", guests: 48, items: initialItems },
  { name: "Corporate gala", guests: 64, items: [
    { id: 11, type: "long" as const, x: 20, y: 22, rotation: 0, seats: 10 },
    { id: 12, type: "long" as const, x: 51, y: 22, rotation: 0, seats: 10 },
    { id: 13, type: "long" as const, x: 80, y: 22, rotation: 0, seats: 10 },
    { id: 14, type: "long" as const, x: 20, y: 58, rotation: 0, seats: 10 },
    { id: 15, type: "long" as const, x: 51, y: 58, rotation: 0, seats: 10 },
    { id: 16, type: "long" as const, x: 80, y: 58, rotation: 0, seats: 10 },
    { id: 17, type: "stage" as const, x: 50, y: 88, rotation: 0, seats: 0 },
  ] },
  { name: "Private celebration", guests: 32, items: [
    { id: 21, type: "round" as const, x: 25, y: 25, rotation: 0, seats: 8 },
    { id: 22, type: "round" as const, x: 70, y: 25, rotation: 0, seats: 8 },
    { id: 23, type: "round" as const, x: 25, y: 65, rotation: 0, seats: 8 },
    { id: 24, type: "round" as const, x: 70, y: 65, rotation: 0, seats: 8 },
    { id: 25, type: "dance" as const, x: 49, y: 46, rotation: 0, seats: 0 },
  ] },
];

export default function Home() {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [selected, setSelected] = useState<number | null>(1);
  const [activePreset, setActivePreset] = useState("Wedding dinner");
  const [activeTab, setActiveTab] = useState<"planner" | "bookings">("planner");
  const [showRequest, setShowRequest] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [eventType, setEventType] = useState("Wedding");
  const [eventDate, setEventDate] = useState("2026-12-12");
  const [guestCount, setGuestCount] = useState(48);
  const [dragging, setDragging] = useState<number | null>(null);
  const [venueName, setVenueName] = useState("Dar Alia");
  const [showSettings, setShowSettings] = useState(false);

  const guestCapacity = useMemo(() => items.reduce((sum, item) => sum + item.seats, 0), [items]);
  const selectedItem = items.find(item => item.id === selected) ?? null;

  function loadPreset(name: string) {
    const preset = presets.find(p => p.name === name);
    if (!preset) return;
    setItems(preset.items.map(item => ({ ...item })));
    setActivePreset(name);
    setSelected(preset.items[0]?.id ?? null);
    setGuestCount(preset.guests);
  }
  function addItem(type: Item["type"]) {
    const id = Math.max(0, ...items.map(item => item.id)) + 1;
    const seats = type === "round" ? 8 : type === "long" ? 10 : 0;
    const newItem: Item = { id, type, x: 48, y: 48, rotation: 0, seats };
    setItems(prev => [...prev, newItem]);
    setSelected(id);
    setActivePreset("Custom layout");
  }
  function updateSelected(patch: Partial<Item>) {
    if (selected === null) return;
    setItems(prev => prev.map(item => item.id === selected ? { ...item, ...patch } : item));
    setActivePreset("Custom layout");
  }
  function moveItem(id: number, event: React.PointerEvent<HTMLDivElement>) {
    if (dragging !== id) return;
    const rect = event.currentTarget.parentElement?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(7, Math.min(93, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(92, ((event.clientY - rect.top) / rect.height) * 100));
    setItems(prev => prev.map(item => item.id === id ? { ...item, x, y } : item));
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Sparkles size={17}/></div><span>venue<span className="brand-light">studio</span></span><span className="beta">BETA</span></div>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch" onClick={() => setShowSettings(!showSettings)}><div className="workspace-avatar">D</div><span><b>Dar Alia Events</b><small>Venue workspace</small></span><ChevronDown size={15}/></button>
        {showSettings && <div className="workspace-pop"><button onClick={() => setVenueName("Dar Alia")}>Dar Alia Events</button><button onClick={() => setVenueName("Atlas Garden")}>Atlas Garden (demo)</button></div>}
        <div className="nav-label">MANAGE</div>
        <button className={activeTab === "planner" ? "nav-item active" : "nav-item"} onClick={() => setActiveTab("planner")}><Grid2X2 size={17}/> Venue planner</button>
        <button className={activeTab === "bookings" ? "nav-item active" : "nav-item"} onClick={() => setActiveTab("bookings")}><CalendarDays size={17}/> Event requests <span className="nav-count">3</span></button>
        <button className="nav-item" onClick={() => setShowSettings(true)}><LayoutDashboard size={17}/> Venue overview</button>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>Learn how to build your first event layout.</p><button onClick={() => setShowSettings(true)}>View quick guide <ArrowRight size={13}/></button></div><div className="profile"><div className="profile-avatar">AA</div><div><b>Ayoub A.</b><small>Workspace admin</small></div><button aria-label="Profile settings"><Settings2 size={17}/></button></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{activeTab === "planner" ? "Venue planner" : "Event requests"}</b></div><div className="top-actions"><span className="saved"><span className="saved-dot"/> All changes saved</span><button className="icon-btn" aria-label="Help"><CircleHelp size={18}/></button><div className="top-avatar">AA</div></div></header>

        {activeTab === "planner" ? <>
          <div className="page-heading"><div><div className="eyebrow">VENUE DESIGNER <span>•</span> INTERACTIVE STUDIO</div><h1>Bring your event to life.</h1><p>Design the perfect setup, explore the space, and make every detail count.</p></div><div className="heading-actions"><button className="button button-quiet" onClick={() => setShowSettings(true)}><Eye size={16}/> Preview venue</button><button className="button button-primary" onClick={() => setShowRequest(true)}><Save size={16}/> Save & request quote</button></div></div>
          <div className="venue-strip"><div className="venue-photo"><span>DA</span></div><div className="venue-meta"><div className="venue-title">{venueName} <span className="verified"><Check size={11}/> VERIFIED VENUE</span></div><div className="venue-sub">Marrakech, Morocco <span>•</span> Garden & event pavilion</div></div><div className="venue-spec"><Users size={16}/><span><b>Up to 120</b><small>guests capacity</small></span></div><div className="venue-spec"><Square size={16}/><span><b>380 m²</b><small>event space</small></span></div><button className="venue-more" onClick={() => setShowSettings(!showSettings)}><Settings2 size={17}/></button></div>

          <div className="studio-grid">
            <section className="canvas-panel">
              <div className="panel-head"><div><div className="panel-title">Event floor plan</div><div className="panel-sub">Arrange your space exactly how you imagine it.</div></div><div className="canvas-tools"><button className="tool-btn" onClick={() => loadPreset("Wedding dinner")}><ArrowLeft size={15}/></button><button className="tool-btn" onClick={() => loadPreset("Wedding dinner")}><ArrowRight size={15}/></button><span className="tool-divider"/><button className="tool-btn" onClick={() => setShowSettings(!showSettings)}><Settings2 size={16}/></button></div></div>
              <div className="canvas-toolbar"><div className="view-switch"><button className="view-active"><Grid2X2 size={14}/> 2D floor plan</button><button onClick={() => setShowSettings(true)}><Sparkles size={14}/> 3D preview <span className="soon">SOON</span></button></div><div className="scale-label">SCALE <b>1:100</b></div></div>
              <div className="floor-wrap"><div className="floor-plan" onPointerMove={e => { if (dragging !== null) moveItem(dragging, e as unknown as React.PointerEvent<HTMLDivElement>); }} onPointerUp={() => setDragging(null)} onPointerLeave={() => setDragging(null)}>
                <div className="floor-wall wall-top"/><div className="floor-wall wall-left"/><div className="floor-wall wall-right"/><div className="floor-wall wall-bottom"/>
                <div className="window window-a"/><div className="window window-b"/><div className="entry-label">MAIN ENTRANCE</div><div className="entry-door"/>
                <div className="floor-zone zone-stage">STAGE AREA</div><div className="floor-zone zone-dining">DINING AREA</div>
                {items.map(item => <div key={item.id} onPointerDown={e => { e.stopPropagation(); setSelected(item.id); setDragging(item.id); (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId); }} onPointerUp={() => setDragging(null)} onPointerMove={e => { if (dragging === item.id) moveItem(item.id, e); }} className={`plan-object ${item.type} ${selected === item.id ? "object-selected" : ""} ${dragging === item.id ? "object-dragging" : ""}`} style={{ left: item.x + "%", top: item.y + "%", transform: `translate(-50%, -50%) rotate(${item.rotation}deg)` }}>
                  {item.type === "round" && <><div className="table-top"><span>{item.seats}</span></div>{Array.from({length:item.seats}).map((_,i) => <span key={i} className="chair" style={{transform:`translate(-50%,-50%) rotate(${i*360/item.seats}deg) translateY(-39px)`}}/>)}</>}
                  {item.type === "long" && <><div className="long-top"><span>{item.seats}</span></div>{Array.from({length:item.seats}).map((_,i) => <span key={i} className="long-chair" style={{left:`${12+(i%5)*19}%`,top:i<5?"-8px":"calc(100% + 8px)"}}/>)}</>}
                  {item.type === "stage" && <div className="stage-top">STAGE</div>}
                  {item.type === "dance" && <div className="dance-top"><Wine size={16}/><small>DANCE FLOOR</small></div>}
                </div>)}
                <div className="north-mark">N ↑</div>
              </div></div>
              <div className="canvas-footer"><span><span className="legend-dot table-dot"/> Dining table <span className="legend-dot stage-dot"/> Stage <span className="legend-dot dance-dot"/> Dance floor</span><span>Drag objects to reposition</span></div>
            </section>

            <aside className="controls-panel">
              <div className="control-section"><div className="control-heading"><div><b>Layout presets</b><small>Start with a setup that fits your event.</small></div><span className="preset-count">03</span></div><div className="preset-list">{presets.map((preset,i)=><button key={preset.name} className={activePreset===preset.name?"preset-card preset-active":"preset-card"} onClick={()=>loadPreset(preset.name)}><div className={`preset-thumb preset-${i+1}`}><span/><span/><span/><span/></div><span className="preset-copy"><b>{preset.name}</b><small>{preset.guests} guest arrangement</small></span>{activePreset===preset.name?<span className="preset-check"><Check size={13}/></span>:<ChevronRight size={15}/>}</button>)}</div></div>
              <div className="control-section add-section"><div className="control-heading"><div><b>Add elements</b><small>Click to add to your floor plan.</small></div></div><div className="add-grid"><button onClick={()=>addItem("round")}><div className="add-icon round-icon"><span/></div><b>Round table</b><small>8 seats</small></button><button onClick={()=>addItem("long")}><div className="add-icon long-icon"><span/></div><b>Long table</b><small>10 seats</small></button><button onClick={()=>addItem("stage")}><div className="add-icon stage-icon"><span/></div><b>Stage</b><small>Platform</small></button><button onClick={()=>addItem("dance")}><div className="add-icon dance-icon"><span/></div><b>Dance floor</b><small>Open area</small></button></div></div>
              <div className="control-section selected-section"><div className="control-heading"><div><b>Selected element</b><small>Adjust the selected item.</small></div></div>{selectedItem ? <><div className="selected-card"><div className="selected-symbol">{selectedItem.type==="round"?<CircleHelp size={18}/>:selectedItem.type==="long"?<Square size={18}/>:selectedItem.type==="stage"?<LayoutDashboard size={18}/>:<Wine size={18}/>}</div><div><b>{selectedItem.type==="round"?"Round table":selectedItem.type==="long"?"Long table":selectedItem.type==="stage"?"Stage":"Dance floor"} #{selectedItem.id}</b><small>{selectedItem.seats?selectedItem.seats+" seats":"Event feature"}</small></div><button className="delete-btn" onClick={()=>{setItems(prev=>prev.filter(i=>i.id!==selected));setSelected(null)}} aria-label="Delete element"><Trash2 size={15}/></button></div>{selectedItem.seats>0&&<div className="seat-adjust"><span>Seats per table</span><div><button onClick={()=>updateSelected({seats:Math.max(2,selectedItem.seats-2)})}><Minus size={13}/></button><b>{selectedItem.seats}</b><button onClick={()=>updateSelected({seats:Math.min(16,selectedItem.seats+2)})}><Plus size={13}/></button></div></div>}<button className="rotate-btn" onClick={()=>updateSelected({rotation:(selectedItem.rotation+45)%360})}><RotateCw size={14}/> Rotate element</button></>:<div className="empty-selected">Select an element on the floor plan to edit it.</div>}</div>
              <div className="capacity-card"><div><span>SEATING CAPACITY</span><b>{guestCapacity} <small>guests</small></b><div className="capacity-track"><i style={{width:`${Math.min(100,guestCapacity/120*100)}%`}}/></div></div><div className="capacity-icon"><Users size={20}/></div><small className="capacity-note">{guestCapacity>120?"Over venue capacity":`${120-guestCapacity} seats available`}</small></div>
            </aside>
          </div>
          <div className="bottom-summary"><div className="summary-item"><span className="summary-icon"><Armchair size={17}/></span><span><small>Seating capacity</small><b>{guestCapacity} guests</b></span></div><div className="summary-item"><span className="summary-icon"><Grid2X2 size={17}/></span><span><small>Layout elements</small><b>{items.length} elements</b></span></div><div className="summary-item"><span className="summary-icon"><CalendarDays size={17}/></span><span><small>Event setup</small><b>{activePreset}</b></span></div><button className="summary-action" onClick={()=>setShowRequest(true)}>Continue to event details <ArrowRight size={16}/></button></div>
        </> : <div className="requests-page"><div className="page-heading"><div><div className="eyebrow">VENUE MANAGEMENT</div><h1>Event requests</h1><p>Keep track of enquiries and turn plans into confirmed events.</p></div><button className="button button-primary" onClick={()=>setShowRequest(true)}><Plus size={16}/> New request</button></div><div className="request-stats"><div><small>New enquiries</small><b>3</b><span>Needs your attention</span></div><div><small>Confirmed events</small><b>8</b><span>This quarter</span></div><div><small>Pending deposits</small><b>2</b><span>Awaiting payment</span></div></div><div className="requests-table"><div className="table-head"><b>Recent enquiries</b><span>DEMO DATA</span></div>{[["12 Dec 2026","Wedding celebration","Sarah & Youssef","120 guests","New"],["18 Dec 2026","Company gala","Atlas Consulting","64 guests","In review"],["22 Dec 2026","Private dinner","Nadia B.","32 guests","Confirmed"]].map(row=><div className="request-row" key={row[1]}><div className="date-tile"><b>{row[0].slice(0,2)}</b><small>DEC</small></div><div className="request-main"><b>{row[1]}</b><small>{row[2]}</small></div><span>{row[3]}</span><span className={`status-pill ${row[4].toLowerCase().replace(" ","-")}`}>{row[4]}</span><button className="row-arrow"><ChevronRight size={17}/></button></div>)}</div></div>}
      </section>

      {showRequest && <div className="modal-backdrop" onClick={()=>setShowRequest(false)}><div className="request-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowRequest(false)}><X size={18}/></button>{requestSent?<div className="success-state"><div className="success-icon"><Check size={24}/></div><h2>Request saved</h2><p>Your event brief is ready. The venue team can now review the layout and details.</p><button className="button button-primary" onClick={()=>{setRequestSent(false);setShowRequest(false);setActiveTab("bookings")}}>View event requests</button></div>:<><div className="eyebrow">EVENT DETAILS</div><h2>Let's make it happen.</h2><p className="modal-intro">Add a few details so the venue team can prepare a tailored quotation.</p><label>Event type<select value={eventType} onChange={e=>setEventType(e.target.value)}><option>Wedding</option><option>Corporate event</option><option>Birthday</option><option>Private dinner</option><option>Conference</option></select></label><div className="form-two"><label>Preferred date<input type="date" value={eventDate} onChange={e=>setEventDate(e.target.value)}/></label><label>Number of guests<input type="number" min="1" max="120" value={guestCount} onChange={e=>setGuestCount(Number(e.target.value))}/></label></div><div className="quote-summary"><div><b>Your current layout</b><small>{items.length} elements · {guestCapacity} seats configured</small></div><span>{activePreset}</span></div><button className="button button-primary submit-request" onClick={()=>setRequestSent(true)}>Send event request <ArrowRight size={16}/></button><small className="demo-disclaimer">Demo experience · No payment or real booking is processed.</small></>}</div></div>}
    </main>
  );
}
