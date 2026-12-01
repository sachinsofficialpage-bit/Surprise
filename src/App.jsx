import { useState, useEffect, useCallback } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [letterOpened, setLetterOpened] = useState(false);
  const [enterBirthday, setEnterBirthday] = useState(false);
  const [bursts, setBursts] = useState([]);
  const [lanterns, setLanterns] = useState([]);

  // Create a firework burst
  const createBurst = useCallback((x, y) => {
    const colors = ["#ffd166", "#ff7b9c", "#c9a7ff", "#ffffff"];

    const particles = Array.from({ length: 24 }, (_, i) => ({
      id: `${Date.now()}-${i}-${Math.random()}`,
      angle: (Math.PI * 2 * i) / 24,
      distance: 45 + Math.random() * 90,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const id = Date.now() + Math.random();

    setBursts((previous) => [...previous, { id, x, y, particles }]);

    setTimeout(() => {
      setBursts((previous) =>
        previous.filter((burst) => burst.id !== id)
      );
    }, 1600);
  }, []);

  // Password check
  const handleLogin = (event) => {
    event.preventDefault();

    if (password.trim() === "Medha garu") {
      setUnlocked(true);
      setError("");
    } else {
      setError("That isn't quite right. Try again, bestie ♡");
    }
  };

  // Continuous fireworks on both sides
  useEffect(() => {
    if (!enterBirthday) return;

    const interval = setInterval(() => {
      const x =
        Math.random() > 0.5
          ? 5 + Math.random() * 12
          : 83 + Math.random() * 12;

      const y = 12 + Math.random() * 72;

      createBurst(x, y);
    }, 1100);

    return () => clearInterval(interval);
  }, [enterBirthday, createBurst]);

  // Floating sky lanterns
  useEffect(() => {
    if (!enterBirthday) return;

    const interval = setInterval(() => {
      const lantern = {
        id: Date.now() + Math.random(),
        side: Math.random() > 0.5 ? "left" : "right",
        position: 3 + Math.random() * 12,
        duration: 12 + Math.random() * 8,
      };

      setLanterns((previous) => [...previous, lantern]);

      setTimeout(() => {
        setLanterns((previous) =>
          previous.filter((item) => item.id !== lantern.id)
        );
      }, 22000);
    }, 1800);

    return () => clearInterval(interval);
  }, [enterBirthday]);

  return (
    <main>
      {!unlocked ? (
        /* PASSWORD SCREEN */
        <section className="login-page">
          <div className="login-card">
            <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>

            <div className="login-decoration">✧</div>

            <h1>A Secret Surprise</h1>

            <p className="login-description">
              A little corner of the internet, made especially for you.
            </p>

            <form onSubmit={handleLogin}>
              <label htmlFor="password">
                ENTER THE SECRET PASSWORD
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your secret password..."
                autoComplete="off"
              />

              {error && <p className="error-message">{error}</p>}

              <button type="submit" className="login-button">
                Unlock Your Surprise ✧
              </button>
            </form>

            <p className="login-footer">
              Made with a little magic
            </p>
          </div>
        </section>
      ) : !enterBirthday ? (
        /* ENVELOPE AND LETTER SCREEN */
        <section className="letter-stage">
          <p className="letter-top-label">
            AN ENVELOPE FOR SOMEONE SPECIAL
          </p>

          {!letterOpened ? (
            <>
              <div className="sealed-envelope">
                <div className="envelope-flap"></div>

                <div className="envelope-body">
                  <div className="envelope-address">
                    <p>To our bestest friend,</p>
                    <h2>Medha</h2>
                    <p>With a little surprise ♡</p>
                  </div>

                  <button
                    className="letter-wax-seal"
                    onClick={() => setLetterOpened(true)}
                    aria-label="Open the sealed letter"
                  >
                    M
                  </button>
                </div>
              </div>

              <p className="seal-instruction">
                Tap the burgundy seal to open your letter
              </p>
            </>
          ) : (
            <div className="opened-letter">
              <div className="letter-paper">
                <p className="letter-date">
                  A SPECIAL DAY · JUST FOR YOU
                </p>

                <h1>Dear Medha,</h1>

                <p>
                  Some friendships deserve more than just a birthday wish.
                </p>

                <p>
                  So I made this little corner of the internet filled with
                  celebrations, memories and surprises, all especially for you.
                </p>

                <p>
                  I hope this brings a smile to your face and reminds you
                  how special you are.
                </p>

                <p className="letter-signature">
                  Your bestest friends 
                </p>

                <button
                  className="letter-continue"
                  onClick={() => setEnterBirthday(true)}
                >
                  Open My Surprise ✧
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        /* BIRTHDAY CELEBRATION */
        <section className="birthday-page">
          <div className="fireworks-layer">
            {/* FIREWORKS */}
            {bursts.map((burst) => (
              <div
                className="firework"
                key={burst.id}
                style={{
                  left: `${burst.x}%`,
                  top: `${burst.y}%`,
                }}
              >
                {burst.particles.map((particle) => (
                  <span
                    key={particle.id}
                    className="particle"
                    style={{
                      "--angle": `${particle.angle}rad`,
                      "--distance": `${particle.distance}px`,
                      "--particle-color": particle.color,
                    }}
                  />
                ))}
              </div>
            ))}

            {/* FLOATING LANTERNS */}
            {lanterns.map((lantern) => (
              <div
                key={lantern.id}
                className={`sky-lantern ${lantern.side}`}
                style={{
                  "--position": `${lantern.position}%`,
                  "--duration": `${lantern.duration}s`,
                }}
              >
                <div className="lantern-glow"></div>
                <div className="lantern-body">
                  <span></span>
                </div>
              </div>
            ))}
          </div>

          <button
            className="top-cracker"
            onClick={() =>
              createBurst(
                10 + Math.random() * 80,
                25 + Math.random() * 60
              )
            }
            aria-label="Burst a cracker"
          >
            🎇
          </button>

          {/* BIRTHDAY GREETING */}
          <div className="birthday-content">
            <p className="birthday-eyebrow">
              TODAY IS ALL ABOUT YOU
            </p>

            <div className="birthday-stars">✧ · ✦ · ✧</div>

            <h1>
              Happy Birthday
              <span>Medha!</span>
            </h1>

            <p className="birthday-message">
              To our bestest friend, may your life always be filled with
              happiness, laughter, beautiful memories and endless magic.
            </p>

            <div className="birthday-divider">✦</div>

            <p className="birthday-wish">
              You deserve all the wonderful things this world has to offer.
            </p>

            <button
              className="cracker-button"
              onClick={() =>
                createBurst(
                  10 + Math.random() * 80,
                  25 + Math.random() * 60
                )
              }
            >
              🎆 Burst a Cracker!
            </button>

            <p className="birthday-signature">
              With lots of memories and laughter ♡
            </p>
          </div>

          {/* CAKE WITH EXACTLY 19 CANDLES */}
          <section className="cake-section">
            <p className="cake-eyebrow">
              A LITTLE WISH JUST FOR YOU
            </p>

            <h2>Make a Wish, Medha!</h2>

            <div className="birthday-cake">
              <div className="candle-row">
                {Array.from({ length: 19 }, (_, index) => (
                  <div className="candle" key={index}>
                    <div className="candle-flame"></div>
                    <div className="candle-wick"></div>
                    <div className="candle-stick"></div>
                  </div>
                ))}
              </div>

              <div className="cake-top">
                <div className="frosting-drip"></div>
              </div>

              <div className="cake-middle">
                <div className="cake-decoration">✦ ✧ ✦</div>
              </div>

              <div className="cake-bottom">
                <div className="cake-decoration">♡ 19 ♡</div>
              </div>

              <div className="cake-plate"></div>
            </div>

            <p className="cake-message">
              Nineteen candles, a thousand wishes, and endless happiness. ♡
            </p>
          </section>
        </section>
      )}
    </main>
  );
}

export default App;