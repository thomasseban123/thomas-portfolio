import { useState, useEffect } from "react"
import profilePhoto from "./assets/profile.jpg"

export default function App() {
  const [active, setActive] = useState("home")

  useEffect(() => {
    const onScroll = () => {
      const sections = ["home","skills","experience","projects","education","contact"]
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const r = el.getBoundingClientRect()
          if (r.top <= 100 && r.bottom >= 100) { setActive(id); break }
        }
      }
    }
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id) => document.getElementById(id)?.scrollIntoView({behavior:"smooth"})

  const navStyle = (id) => ({
    background:"none", border:"none", cursor:"pointer", fontSize:"14px",
    textTransform:"capitalize", fontWeight: active===id ? "600" : "400",
    color: active===id ? "#a78bfa" : "#888"
  })

  const sectionStyle = {padding:"80px 60px", maxWidth:"1100px", margin:"0 auto"}
  const cardStyle = {background:"#111", borderRadius:"16px", padding:"28px", border:"1px solid #222", marginBottom:"16px", borderLeft:"3px solid #a78bfa"}
  const tagStyle = {background:"#1a1a2e", color:"#c4b5fd", padding:"3px 10px", borderRadius:"20px", fontSize:"12px", border:"1px solid #a78bfa33"}
  const headingAccent = {width:"50px", height:"3px", background:"#a78bfa", marginBottom:"40px", borderRadius:"2px"}

  const skills = {
    "Web Dev": ["JavaScript","React","Node.js","Express","HTML5","CSS3","TypeScript","Docker","CI/CD","Git"],
    "IT Support": ["Windows","macOS","Linux","Microsoft 365","Active Directory"],
    "Networking": ["TCP/IP","VPN","Wireshark"],
    "Tools": ["Python","SQL","Power BI","MS Excel"]
  }

  const projects = [
    {title:"Full Stack User Management App", desc:"React frontend, Express backend and SQLite database. Containerized with Docker and CI/CD pipeline.", tech:["React","Express","SQLite","Docker","CI/CD"]},
    {title:"Automotive Communication System", desc:"Client-server system simulating automotive networks using SOME/IP Protocol. Validated with Wireshark.", tech:["Python","Networking","Wireshark"]},
    {title:"End-to-End Data Analytics", desc:"Full pipeline for data acquisition, cleaning, analysis and visualization with automated reporting.", tech:["Python","SQL","Power BI"]}
  ]

  return (
    <div style={{background:"#0a0a0a", color:"#e5e5e5", fontFamily:"Arial,sans-serif", minHeight:"100vh"}}>

      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:"rgba(10,10,10,0.95)",borderBottom:"1px solid #1a1a1a",padding:"0 60px",display:"flex",alignItems:"center",justifyContent:"space-between",height:"64px"}}>
        <span style={{fontSize:"20px",fontWeight:"700",color:"#a78bfa"}}>TS</span>
        <div style={{display:"flex",gap:"28px"}}>
          {["home","skills","experience","projects","education","contact"].map(id => (
            <button key={id} onClick={()=>go(id)} style={navStyle(id)}>{id}</button>
          ))}
        </div>
      </nav>

      <section id="home" style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"100px 60px 60px",gap:"60px",flexWrap:"wrap",maxWidth:"1100px",margin:"0 auto"}}>
        <div style={{flex:"1",minWidth:"280px"}}>
          <div style={{display:"inline-block",background:"#1a1a2e",color:"#a78bfa",padding:"6px 16px",borderRadius:"20px",fontSize:"13px",marginBottom:"20px",border:"1px solid #a78bfa33"}}>
            Available for opportunities
          </div>
          <h1 style={{fontSize:"56px",fontWeight:"800",color:"#fff",margin:"0 0 8px",lineHeight:"1.1"}}>Thomas<br/>Sebastian</h1>
          <h2 style={{fontSize:"20px",fontWeight:"400",color:"#a78bfa",margin:"0 0 20px"}}>Full Stack Developer & IT Support</h2>
          <p style={{fontSize:"15px",color:"#888",lineHeight:"1.8",maxWidth:"500px",margin:"0 0 32px"}}>
            Self-taught developer with hands-on experience building modern web applications.
            Currently pursuing M.Sc. Applied Computer Science in Germany.
            Open to junior developer opportunities.
          </p>
          <div style={{display:"flex",gap:"12px",flexWrap:"wrap"}}>
            <button onClick={()=>go("contact")} style={{background:"#a78bfa",color:"#000",border:"none",padding:"13px 26px",borderRadius:"8px",fontSize:"15px",fontWeight:"700",cursor:"pointer"}}>Get in touch</button>
            <a href="https://github.com/thomasseban123" target="_blank" rel="noreferrer" style={{background:"#1a1a1a",color:"#e5e5e5",border:"1px solid #333",padding:"13px 26px",borderRadius:"8px",textDecoration:"none",fontWeight:"600",fontSize:"15px"}}>GitHub</a>
            <a href="https://www.linkedin.com/in/thomas-sebastian-11712321a" target="_blank" rel="noreferrer" style={{background:"#0a66c2",color:"#fff",border:"none",padding:"13px 26px",borderRadius:"8px",textDecoration:"none",fontWeight:"600",fontSize:"15px"}}>LinkedIn</a>
          </div>
        </div>
        <div>
          <img src={profilePhoto} alt="Thomas Sebastian" style={{width:"300px",height:"300px",borderRadius:"50%",objectFit:"cover",objectPosition:"top",border:"3px solid #a78bfa",boxShadow:"0 0 60px #a78bfa33"}}/>
        </div>
      </section>

      <section id="skills" style={sectionStyle}>
        <h2 style={{fontSize:"34px",fontWeight:"700",color:"#fff",margin:"0 0 8px"}}>Skills</h2>
        <div style={headingAccent}/>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"16px"}}>
          {Object.entries(skills).map(([cat,items]) => (
            <div key={cat} style={{background:"#111",borderRadius:"16px",padding:"24px",border:"1px solid #222"}}>
              <h3 style={{fontSize:"12px",color:"#a78bfa",margin:"0 0 14px",textTransform:"uppercase",letterSpacing:"1.5px"}}>{cat}</h3>
              <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>
                {items.map(s => <span key={s} style={tagStyle}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" style={sectionStyle}>
        <h2 style={{fontSize:"34px",fontWeight:"700",color:"#fff",margin:"0 0 8px"}}>Experience</h2>
        <div style={headingAccent}/>
        {[
          {title:"IT Support and Software Development — Internship", company:"Protexium Security GmbH", date:"02/2026", location:"Wendelstein, Bavaria, Germany",
            points:["Provide first-level IT support for hardware, software, and network-related issues","Manage user accounts and permissions in Microsoft 365 / Active Directory","Contribute to software development for the company's customer onboarding system","Collaborate with the development team to debug and optimize application performance"]},
          {title:"IT Support & Software Development — Intern", company:"Fleming Embedded Software Solutions", date:"12/2020 – 06/2021", location:"Kerala, India",
            points:["Delivered IT support for environment setup, system configuration, and troubleshooting","Configured and maintained Python, SQL, and networking tools for development teams","Diagnosed connectivity issues using Wireshark and system logs"]}
        ].map(job => (
          <div key={job.title} style={cardStyle}>
            <h3 style={{fontSize:"17px",fontWeight:"600",color:"#fff",margin:"0 0 4px"}}>{job.title}</h3>
            <div style={{fontSize:"14px",color:"#a78bfa",margin:"0 0 4px"}}>{job.company}</div>
            <div style={{fontSize:"13px",color:"#555",margin:"0 0 14px"}}>{job.date} · {job.location}</div>
            <ul style={{margin:0,paddingLeft:"20px"}}>
              {job.points.map((p,i) => <li key={i} style={{fontSize:"14px",color:"#888",marginBottom:"6px",lineHeight:"1.7"}}>{p}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section id="projects" style={sectionStyle}>
        <h2 style={{fontSize:"34px",fontWeight:"700",color:"#fff",margin:"0 0 8px"}}>Projects</h2>
        <div style={headingAccent}/>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"16px"}}>
          {projects.map(p => (
            <div key={p.title} style={{background:"#111",borderRadius:"16px",padding:"28px",border:"1px solid #222"}}>
              <h3 style={{fontSize:"16px",fontWeight:"600",color:"#fff",margin:"0 0 10px"}}>{p.title}</h3>
              <p style={{fontSize:"14px",color:"#888",margin:"0 0 16px",lineHeight:"1.7"}}>{p.desc}</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>
                {p.tech.map(t => <span key={t} style={tagStyle}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="education" style={sectionStyle}>
        <h2 style={{fontSize:"34px",fontWeight:"700",color:"#fff",margin:"0 0 8px"}}>Education</h2>
        <div style={headingAccent}/>
        {[
          {degree:"M.Sc. Applied Computer Science (Informatik)", school:"Technische Hochschule Deggendorf", date:"03/2024 – Present", location:"Bayern, Germany"},
          {degree:"B.E. Computer Science", school:"Loyola Institute of Technology and Science, Anna University", date:"07/2017 – 08/2021", location:"Chennai, India"}
        ].map(e => (
          <div key={e.degree} style={cardStyle}>
            <h3 style={{fontSize:"17px",fontWeight:"600",color:"#fff",margin:"0 0 4px"}}>{e.degree}</h3>
            <div style={{fontSize:"14px",color:"#a78bfa",margin:"0 0 4px"}}>{e.school}</div>
            <div style={{fontSize:"13px",color:"#555"}}>{e.date} · {e.location}</div>
          </div>
        ))}
      </section>

      <section id="contact" style={sectionStyle}>
        <h2 style={{fontSize:"34px",fontWeight:"700",color:"#fff",margin:"0 0 8px"}}>Contact</h2>
        <div style={headingAccent}/>
        <div style={{background:"#111",borderRadius:"16px",padding:"48px",border:"1px solid #222",textAlign:"center"}}>
          <p style={{fontSize:"18px",color:"#888",margin:"0 0 32px",lineHeight:"1.8"}}>
            Open to junior developer and IT support opportunities.<br/>
            Feel free to reach out — I would love to connect!
          </p>
          <div style={{display:"flex",gap:"16px",justifyContent:"center",flexWrap:"wrap"}}>
            <a href="mailto:thomassebastian104@gmail.com" style={{background:"#a78bfa",color:"#000",padding:"14px 28px",borderRadius:"8px",textDecoration:"none",fontWeight:"700",fontSize:"15px"}}>Send Email</a>
            <a href="https://www.linkedin.com/in/thomas-sebastian-11712321a" target="_blank" rel="noreferrer" style={{background:"#0a66c2",color:"#fff",padding:"14px 28px",borderRadius:"8px",textDecoration:"none",fontWeight:"600",fontSize:"15px"}}>LinkedIn</a>
            <a href="https://github.com/thomasseban123" target="_blank" rel="noreferrer" style={{background:"#1a1a1a",color:"#e5e5e5",border:"1px solid #333",padding:"14px 28px",borderRadius:"8px",textDecoration:"none",fontWeight:"600",fontSize:"15px"}}>GitHub</a>
          </div>
        </div>
      </section>

      <footer style={{borderTop:"1px solid #1a1a1a",padding:"24px 60px",textAlign:"center",color:"#444",fontSize:"13px"}}>
        Built with React · Thomas Sebastian © 2026
      </footer>

    </div>
  )
}