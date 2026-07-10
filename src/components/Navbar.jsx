import { useEffect, useState } from "react";

export default function Navbar() {

  const [hidden,setHidden] = useState(false);
  const [lastScroll,setLastScroll] = useState(0);
  const [active,setActive] = useState("home");
  const [menuOpen,setMenuOpen] = useState(false);

  /* NAVBAR HIDE ON SCROLL */

  useEffect(()=>{

    const onScroll=()=>{
      const current=window.scrollY;

      if(current>lastScroll && current>80){
        setHidden(true);
      } else {
        setHidden(false);
      }

      setLastScroll(current);
    };

    window.addEventListener("scroll",onScroll);
    return ()=>window.removeEventListener("scroll",onScroll);

  },[lastScroll]);


  /* SECTION DETECTION */

  useEffect(()=>{

    const sections=document.querySelectorAll("section");

    const observer=new IntersectionObserver(

      entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            const id=entry.target.id;
            setActive(id);
            window.history.replaceState(null,"",`#${id}`);
          }
        });
      },

      {threshold:0.6}

    );

    sections.forEach(sec=>observer.observe(sec));

    return ()=>observer.disconnect();

  },[]);


  /* NAV CLICK */

  const goSection=(e,id)=>{

    e.preventDefault();

    const el=document.getElementById(id);

    if(el){
      el.scrollIntoView({behavior:"smooth",block:"start"});
      window.history.pushState(null,"",`#${id}`);
      setMenuOpen(false);
    }

  };


  return(

<nav className={`nav ${hidden?"nav-hidden":""}`}>

{/* LOGO */}

<div className="logo">
<img src="https://www.beeevents.in/wp-content/uploads/2024/04/BE-Logo-e1714968960408.png"/>
</div>


{/* DESKTOP MENU */}

<ul className="menu">

<li><a className={active==="home"?"active":""} href="#home" onClick={(e)=>goSection(e,"home")}>Home</a></li>

<li><a className={active==="about"?"active":""} href="#about" onClick={(e)=>goSection(e,"about")}>About</a></li>

<li><a className={active==="services"?"active":""} href="#services" onClick={(e)=>goSection(e,"services")}>Services</a></li>

<li><a className={active==="gallery"?"active":""} href="#gallery" onClick={(e)=>goSection(e,"gallery")}>Gallery</a></li>

<li><a className={active==="insights"?"active":""} href="#insights" onClick={(e)=>goSection(e,"insights")}>Insights</a></li>

<li><a className={active==="contact"?"active":""} href="#contact" onClick={(e)=>goSection(e,"contact")}>Contact</a></li>

</ul>


{/* SOCIAL */}

<div className="social">

<a href="#"><i className="fab fa-x-twitter"></i></a>
<a href="#"><i className="fab fa-linkedin"></i></a>
<a href="#"><i className="fab fa-facebook"></i></a>

</div>


{/* HAMBURGER */}

<div className="hamburger" onClick={()=>setMenuOpen(true)}>
☰
</div>


{/* MOBILE PANEL */}

<div className={`mobile-menu ${menuOpen?"open":""}`}>

<div className="close" onClick={()=>setMenuOpen(false)}>✕</div>

<a href="#home" onClick={(e)=>goSection(e,"home")}>Home</a>
<a href="#about" onClick={(e)=>goSection(e,"about")}>About</a>
<a href="#services" onClick={(e)=>goSection(e,"services")}>Services</a>
<a href="#gallery" onClick={(e)=>goSection(e,"gallery")}>Gallery</a>
<a href="#insights" onClick={(e)=>goSection(e,"insights")}>Insights</a>
<a href="#contact" onClick={(e)=>goSection(e,"contact")}>Contact</a>

</div>


<style>{`

.nav{
position:fixed;
top:0;
left:0;
right:0;
height:72px;
background:rgba(3,3,3,0.96);
backdrop-filter:blur(10px);

display:grid;
grid-template-columns:auto 1fr auto auto;
align-items:center;

padding:0 6%;
z-index:9999;

transition:transform .35s ease;
}

.nav-hidden{
transform:translateY(-100%);
}

.logo img{
height:42px;
}


/* MENU */

.menu{
display:flex;
justify-content:center;
gap:36px;
list-style:none;
margin:0;
padding:0;
}

.menu a{
color:white;
text-decoration:none;
font-size:15px;
position:relative;
padding-bottom:6px;
}

.menu a::after{
content:"";
position:absolute;
left:50%;
bottom:0;
width:0%;
height:2px;
background:#ff7800;
transform:translateX(-50%);
transition:.3s;
}

.menu a:hover::after,
.menu a.active::after{
width:100%;
}


/* SOCIAL */

.social{
display:flex;
gap:18px;
font-size:18px;
}

.social a{
color:white;
}


/* HAMBURGER */

.hamburger{
display:none;
font-size:28px;
color:white;
cursor:pointer;
margin-left:20px;
}


/* MOBILE MENU */

.mobile-menu{
position:fixed;
top:0;
right:-100%;
width:260px;
height:100vh;
background:#050505;

display:flex;
flex-direction:column;

padding:40px 30px;
gap:20px;

transition:right .4s ease;
z-index:10000;
}

.mobile-menu.open{
right:0;
}

.mobile-menu a{
color:white;
text-decoration:none;
font-size:18px;
border-bottom:1px solid rgba(255,255,255,0.1);
padding-bottom:10px;
}

.close{
font-size:28px;
align-self:flex-end;
cursor:pointer;
}


/* MOBILE */

@media(max-width:900px){

.menu{
display:none;
}

.social{
display:none;
}

.hamburger{
display:block;
}

}

`}</style>

</nav>

);

}