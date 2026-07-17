import { useEffect, useState } from "react";

const hearts = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${(index * 29 + 5) % 96}%`,
  delay: `${(index % 7) * -1.1}s`,
  size: `${12 + (index % 4) * 5}px`,
}));

function Bunny({ className = "" }) {
  return (
    <div className={`bunny ${className}`} aria-hidden="true">
      <i className="ear left" /><i className="ear right" />
      <div className="bunny-face"><i className="eye left" /><i className="eye right" /><i className="nose" /><i className="cheek left" /><i className="cheek right" /></div>
      <span className="paw left" /><span className="paw right" />
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <main className="pink-world">
      <div className="heart-rain" aria-hidden="true">
        {hearts.map((heart) => <i key={heart.id} style={{ left: heart.left, animationDelay: heart.delay, fontSize: heart.size }}>♥</i>)}
      </div>
      <div className="cloud cloud-one" aria-hidden="true" /><div className="cloud cloud-two" aria-hidden="true" />
      <Bunny className="bunny-left" /><Bunny className="bunny-right" />

      <section className="welcome-card" aria-labelledby="page-title">
        <p className="kicker">♡ WELCOME TO BUNNY LAND ♡</p>
        <h1 id="page-title">兔兔惊喜屋</h1>
        <p className="intro">这里藏着一份粉红色的小惊喜<br />准备好就轻轻点一下吧！</p>
        <button className="magic-button" onClick={() => setOpen(true)} aria-haspopup="dialog">
          <span>打开惊喜</span><b>🐰</b>
        </button>
        <div className="mini-dots"><i /><i /><i /></div>
      </section>

      {open && (
        <div className="surprise-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
          <section className="surprise-card" role="dialog" aria-modal="true" aria-labelledby="surprise-title">
            <button className="close-button" onClick={() => setOpen(false)} aria-label="关闭惊喜">×</button>
            <div className="photo-frame">
              <img src={`${import.meta.env.BASE_URL}cuixiubin.jpg`} alt="崔秀彬照片" />
              <span className="tape tape-left" /><span className="tape tape-right" />
            </div>
            <p className="tiny-title">THE CUTEST BUNNY KING</p>
            <h2 id="surprise-title">崔秀彬兔子大王！</h2>
            <div className="rabbit-stamp" aria-hidden="true">🐰 ♡</div>
          </section>
        </div>
      )}
      <footer>粉色兔兔宇宙 · FOR SOOBIN</footer>
    </main>
  );
}
