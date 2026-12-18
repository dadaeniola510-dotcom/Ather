'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Menu, X, MapPin, Phone, Wifi, Waves, Utensils, Wind, ShieldCheck, Wine, Presentation, CarFront, Dumbbell, ConciergeBell, ChevronDown, Star, Clock3 } from 'lucide-react';

const bookingText = encodeURIComponent("Hello FOUYE Hotel, I would like to make a room reservation. Please share your available rooms and rates.");
const whatsapp = "https://api.whatsapp.com/send?text=" + bookingText;
const facilities = [
  { icon: Waves, title: 'Swimming pool', text: 'Take a refreshing pause in a calm, beautifully kept setting.' },
  { icon: Utensils, title: 'Restaurant', text: 'Enjoy satisfying dining and a welcoming atmosphere.' },
  { icon: Wifi, title: 'Complimentary Wi-Fi', text: 'Stay connected throughout your visit.' },
  { icon: Wind, title: 'Air conditioning', text: 'Relax in cool, comfortable rooms.' },
  { icon: ShieldCheck, title: '24-hour security', text: 'A reassuring environment, day and night.' },
  { icon: Wine, title: 'Bar & lounge', text: 'Unwind with a drink and good company.' },
  { icon: Presentation, title: 'Conference room', text: 'A considered setting for meetings and events.' },
  { icon: CarFront, title: 'Parking space', text: 'Convenient on-site parking for guests.' },
  { icon: Dumbbell, title: 'Gym & fitness', text: 'Make room for your wellbeing routine.' },
  { icon: ConciergeBell, title: 'Room service', text: 'Thoughtful convenience, right at your door.' },
];
const rooms = [
  { name: 'A restful stay', detail: 'A welcoming space to relax and recharge.', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85', tag: 'A comfortable escape' },
  { name: 'Space to unwind', detail: 'Comfort and convenience for your time away.', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85', tag: 'Space to make your own' },
  { name: 'A welcoming retreat', detail: 'A relaxed setting for your visit to Oye-Ekiti.', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85', tag: 'A little more luxury' },
];
const faqs = [
  ['How can I book a room?', 'Reservations are handled through WhatsApp. Send us your preferred dates and number of guests, and our team can assist with availability and rates.'],
  ['Where is FOUYE Hotel located?', 'FOUYE Hotel is located in Oye-Ekiti, Ekiti State, Nigeria.'],
  ['What facilities are available?', 'Guests can enjoy the swimming pool, restaurant, complimentary Wi-Fi, air-conditioned rooms, 24-hour security, bar and lounge, conference room, parking, gym and room service.'],
  ['Can I enquire about conferences or events?', 'Yes. Contact the hotel through WhatsApp with your event date, expected attendance and requirements so the team can guide you.'],
];
export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const links = [['Stay','#stay'],['Experience','#experience'],['Facilities','#facilities'],['Location','#location'],['FAQs','#faq']];
  return <>
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="FOUYE Hotel home"><span className="brand-mark">F</span><span>FOUYE<small>HOTEL · OYE-EKITI</small></span></a>
        <nav className="desktop-nav">{links.map(([label,href])=><a key={label} href={href}>{label}</a>)}</nav>
        <a className="nav-book" href={whatsapp} target="_blank" rel="noreferrer">Reserve a stay <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
      </div>
      {menuOpen && <nav className="mobile-nav">{links.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}<ArrowUpRight size={16}/></a>)}<a className="mobile-book" href={whatsapp} target="_blank" rel="noreferrer">Reserve on WhatsApp <ArrowUpRight size={16}/></a></nav>}
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
            <div className="eyebrow light"><span/> A MORE CONSIDERED WAY TO STAY</div>
            <h1>Arrive.<br/><em>Unwind.</em><br/>Feel at home.</h1>
            <p className="hero-copy">Discover a welcoming luxury stay in the heart of Oye-Ekiti. Thoughtful comfort, attentive hospitality and space to make every moment count.</p>
            <div className="hero-actions"><a className="btn btn-gold" href={whatsapp} target="_blank" rel="noreferrer">Book your stay <ArrowUpRight size={17}/></a><a className="text-link light-link" href="#experience">Discover FOUYE <ArrowRight size={16}/></a></div>
          </motion.div>
          <div className="hero-location"><MapPin size={15}/> OYE-EKITI, EKITI STATE, NIGERIA</div>
        </div>
        <div className="hero-index"><span>01</span><i/> A PLACE TO PAUSE</div>
      </section>
      <section className="intro section" id="experience">
        <div className="container intro-grid">
          <div><div className="eyebrow">WELCOME TO FOUYE HOTEL</div><h2 className="display-title">A stay that feels<br/><em>effortlessly special.</em></h2></div>
          <div className="intro-copy"><p>Whether you are visiting Oye-Ekiti for business, a special occasion or a well-earned change of pace, FOUYE Hotel offers a comfortable place to settle in.</p><p>From the first welcome to the little details of your stay, enjoy hospitality designed around ease, relaxation and peace of mind.</p><a className="under-link" href={whatsapp} target="_blank" rel="noreferrer">Let us help plan your stay <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="container intro-photo"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=90" alt="Elegant luxury hotel pool and resort setting"/><div className="photo-caption"><span>FOUYE HOTEL</span><span>YOUR TIME, WELL SPENT</span></div></div>
      </section>
      <section className="rooms section" id="stay">
        <div className="container"><div className="section-heading"><div><div className="eyebrow">THE ART OF REST</div><h2 className="display-title">Make yourself<br/><em>comfortable.</em></h2></div><p>Explore the feeling of a FOUYE stay. Contact the hotel for actual room categories, current rates and availability.</p></div>
          <div className="room-grid">{rooms.map((room,i)=><article className="room-card" key={room.name}><div className="room-image"><img src={room.image} alt={room.name}/><span>0{i+1}</span></div><div className="room-info"><small>{room.tag}</small><h3>{room.name}</h3><p>{room.detail}</p><a href={whatsapp} target="_blank" rel="noreferrer">Enquire about this room <ArrowUpRight size={15}/></a></div></article>)}</div>
        </div>
      </section>
      <section className="feature-band"><div className="feature-image"/><div className="feature-copy"><div className="eyebrow light">MORE THAN A ROOM</div><h2 className="display-title">Everything you need.<br/><em>Room to enjoy it.</em></h2><p>Slow down by the pool, share a meal, keep up your routine or bring people together. Make your time at FOUYE your own.</p><a className="btn btn-outline" href="#facilities">Explore the facilities <ArrowRight size={16}/></a></div></section>
      <section className="facilities section" id="facilities"><div className="container"><div className="section-heading"><div><div className="eyebrow">THOUGHTFUL DETAILS</div><h2 className="display-title">The comforts<br/><em>that matter.</em></h2></div><p>Enjoy practical conveniences and inviting spaces, thoughtfully brought together for a more relaxing stay.</p></div><div className="facility-grid">{facilities.map(({icon:Icon,title,text},i)=><article className="facility" key={title}><span className="facility-number">0{i+1}</span><div className="facility-icon"><Icon size={21} strokeWidth={1.4}/></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="quote-section"><div className="container quote-inner"><div className="quote-symbol">“</div><p>Make space for a stay that is as restful or as productive as you need it to be.</p><span>FOUYE HOTEL · OYE-EKITI</span></div></section>
      <section className="location section" id="location"><div className="container location-grid"><div className="location-photo"><img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85" alt="Contemporary architectural exterior"/></div><div className="location-copy"><div className="eyebrow">WELL PLACED FOR YOUR VISIT</div><h2 className="display-title">Your destination<br/><em>in Oye-Ekiti.</em></h2><p>Find us in Oye-Ekiti, Ekiti State, Nigeria. For directions, arrival information or help planning your visit, our team is happy to assist.</p><div className="address-line"><MapPin size={19}/><span><b>FOUYE HOTEL</b><small>Oye-Ekiti, Ekiti State, Nigeria</small></span></div><a className="btn btn-dark" href="https://www.google.com/maps/search/?api=1&query=FOUYE+Hotel+Oye-Ekiti+Ekiti+State+Nigeria" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></div></div></section>
      <section className="faq section" id="faq"><div className="container faq-grid"><div><div className="eyebrow">GOOD TO KNOW</div><h2 className="display-title">A few things<br/><em>before you arrive.</em></h2><p>Have another question? Reach out and our team will be glad to help.</p><a className="under-link" href={whatsapp} target="_blank" rel="noreferrer">Ask us on WhatsApp <ArrowUpRight size={15}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setFaqOpen(faqOpen===i?null:i)} aria-expanded={faqOpen===i}><span>{q}</span><ChevronDown className={faqOpen===i?'rotated':''} size={18}/></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></div></section>
      <section className="booking-cta"><div className="container booking-inner"><div className="eyebrow light">YOUR STAY STARTS HERE</div><h2>We look forward<br/><em>to welcoming you.</em></h2><p>Tell us when you would like to visit. We will help you take it from there.</p><a className="btn btn-gold" href={whatsapp} target="_blank" rel="noreferrer">Enquire & book on WhatsApp <ArrowUpRight size={17}/></a><small>Room availability and rates are confirmed directly by the hotel.</small></div></section>
    </main>
    <footer className="footer"><div className="container footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">F</span><span>FOUYE<small>HOTEL · OYE-EKITI</small></span></a><p>A more considered way to stay.</p><a href={whatsapp} target="_blank" rel="noreferrer">Reservations on WhatsApp <ArrowUpRight size={15}/></a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} FOUYE Hotel. All rights reserved.</span><span>Oye-Ekiti, Ekiti State, Nigeria</span><a href="#home">Back to top ↑</a></div></footer>
    <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Book FOUYE Hotel on WhatsApp"><Phone size={19}/><span>Book on WhatsApp</span></a>
  </>;
}
