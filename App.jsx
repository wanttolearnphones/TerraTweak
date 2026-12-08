
import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [forest, setForest] = useState(45);
  const [industry, setIndustry] = useState(40);
  const [renewable, setRenewable] = useState(35);
  const [year, setYear] = useState(2026);
  const [activeTab, setActiveTab] = useState("Planet");
  const [challenge, setChallenge] = useState(null);

  const temperature = Math.max(
    0.5,
    1.5 + industry * 0.035 - forest * 0.012 - renewable * 0.018
  );

  const seaLevel = Math.max(0, temperature * 12 - 8);
  const airQuality = Math.min(
    100,
    Math.max(0, 100 - industry * 0.65 + forest * 0.3)
  );

  const health = Math.round(
    Math.max(
      0,
      Math.min(100, forest * 0.4 + renewable * 0.4 + airQuality * 0.2 - industry * 0.1)
    )
  );

  const pipMood =
    health >= 75
      ? "☀️"
      : health >= 45
      ? "☁️"
      : "⛈️";

  const pipMessage =
    health >= 75
      ? "Amazing work! Our planet is thriving!"
      : health >= 45
      ? "We're doing okay, but there's work to do!"
      : "Oh no! Our planet needs your help!";

  const changeValue = (setter, value) => {
    setter((previous) => Math.max(0, Math.min(100, previous + value)));
  };

  const challenges = [
    {
      title: "Urban Heat Island",
      icon: "🏙️",
      description: "Cool down a city using rooftop gardens and green spaces.",
      reward: "150 Eco Points",
      action: () => {
        setForest((v) => Math.min(100, v + 12));
        setRenewable((v) => Math.min(100, v + 5));
      }
    },
    {
      title: "Carbon Catcher",
      icon: "🌳",
      description: "Restore forests and wetlands to absorb carbon emissions.",
      reward: "200 Eco Points",
      action: () => setForest((v) => Math.min(100, v + 18))
    },
    {
      title: "Supply Chain Shuffle",
      icon: "🚚",
      description: "Balance population growth without destroying nature.",
      reward: "250 Eco Points",
      action: () => {
        setRenewable((v) => Math.min(100, v + 12));
        setIndustry((v) => Math.max(0, v - 10));
      }
    }
  ];

  const tabs = ["Planet", "Challenges", "Research"];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">🌎</span>
          <div>
            <h1>TerraTweak</h1>
            <small>Build a better tomorrow</small>
          </div>
        </div>

        <nav>
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "nav active" : "nav"}
              onClick={() => {
                setActiveTab(tab);
                setChallenge(null);
              }}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="year">
          <span>📅</span> {year}
        </div>
      </header>

      <main>
        {activeTab === "Planet" && (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow">YOUR PLANET, YOUR CHOICES</p>
                <h2>Shape the future of Earth.</h2>
                <p>
                  Every decision matters. Build cities, restore nature,
                  and create a sustainable world.
                </p>
              </div>
              <div className="health-pill">
                <span>🌱</span>
                Planet Health: <strong>{health}%</strong>
              </div>
            </section>

            <section className="dashboard">
              <div className="planet-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Your Mini Planet</h3>
                    <p>Explore your changing world</p>
                  </div>
                  <span className="live">● LIVE SIMULATION</span>
                </div>

                <div className="space">
                  <div className="stars">✦　 ·　 ✧　　✦　 ·　 ✧</div>
                  <div className="planet">
                    <div className="land land-one">🌲</div>
                    <div className="land land-two">🏙️</div>
                    <div className="land land-three">🌳</div>
                    <div className="windmill">♻️</div>
                    <div className="planet-shine" />
                  </div>
                  <div className="planet-shadow" />
                  <div className="orbit orbit-one" />
                  <div className="orbit orbit-two" />
                </div>

                <div className="planet-caption">
                  <span>🌍 Earth Simulation</span>
                  <span>Year {year}</span>
                </div>
              </div>

              <div className="stats-panel">
                <h3>Climate Monitor</h3>
                <p className="muted">Real-time planetary indicators</p>

                <div className="stat">
                  <div className="stat-top">
                    <span>🌡️ Global Temperature</span>
                    <strong>{temperature.toFixed(1)}°C</strong>
                  </div>
                  <div className="progress">
                    <div
                      className="fill orange"
                      style={{ width: `${Math.min(100, temperature * 18)}%` }}
                    />
                  </div>
                  <small>Change relative to your simulation baseline</small>
                </div>

                <div className="stat">
                  <div className="stat-top">
                    <span>🌊 Sea Level Rise</span>
                    <strong>{seaLevel.toFixed(1)} cm</strong>
                  </div>
                  <div className="progress">
                    <div
                      className="fill blue"
                      style={{ width: `${Math.min(100, seaLevel * 3)}%` }}
                    />
                  </div>
                </div>

                <div className="stat">
                  <div className="stat-top">
                    <span>💨 Air Quality</span>
                    <strong>{Math.round(airQuality)}%</strong>
                  </div>
                  <div className="progress">
                    <div
                      className="fill green"
                      style={{ width: `${airQuality}%` }}
                    />
                  </div>
                </div>

                <div className="stat">
                  <div className="stat-top">
                    <span>🌱 Forest Coverage</span>
                    <strong>{forest}%</strong>
                  </div>
                  <div className="progress">
                    <div className="fill green" style={{ width: `${forest}%` }} />
                  </div>
                </div>
              </div>
            </section>

            <section className="pip-card">
              <div className="pip-character">{pipMood}</div>
              <div>
                <span className="pip-name">PROFESSOR PIP</span>
                <h3>{pipMessage}</h3>
                <p>
                  {health >= 75
                    ? "Keep investing in clean energy and protecting ecosystems!"
                    : health >= 45
                    ? "Try planting more forests and switching to renewable energy."
                    : "Reduce industrial pollution and restore damaged ecosystems."}
                </p>
              </div>
            </section>

            <section className="controls-section">
              <div className="section-heading">
                <div>
                  <h3>Planet Controls</h3>
                  <p>Make changes and see how your world responds.</p>
                </div>
              </div>

              <div className="control-grid">
                <Control
                  icon="🌳"
                  title="Plant Forests"
                  description="Increase biodiversity and absorb carbon."
                  value={forest}
                  onDecrease={() => changeValue(setForest, -10)}
                  onIncrease={() => changeValue(setForest, 10)}
                />

                <Control
                  icon="🏭"
                  title="Expand Industry"
                  description="Grow your economy but increase emissions."
                  value={industry}
                  onDecrease={() => changeValue(setIndustry, -10)}
                  onIncrease={() => changeValue(setIndustry, 10)}
                />

                <Control
                  icon="☀️"
                  title="Clean Energy"
                  description="Build renewable power infrastructure."
                  value={renewable}
                  onDecrease={() => changeValue(setRenewable, -10)}
                  onIncrease={() => changeValue(setRenewable, 10)}
                />
              </div>
            </section>

            <section className="future-section">
              <div>
                <p className="eyebrow">TIME TRAVEL</p>
                <h3>What will Earth look like?</h3>
                <p>Fast-forward to discover the consequences of your decisions.</p>
              </div>
              <div className="future-buttons">
                {[10, 50, 100].map((years) => (
                  <button
                    key={years}
                    onClick={() => setYear((v) => v + years)}
                  >
                    +{years} Years
                  </button>
                ))}
                <button className="reset" onClick={() => setYear(2026)}>
                  Reset
                </button>
              </div>
            </section>
          </>
        )}

        {activeTab === "Challenges" && (
          <section className="page-section">
            <p className="eyebrow">LEARN THROUGH PLAY</p>
            <h2>Environmental Challenges</h2>
            <p className="muted">
              Complete missions to improve your planet.
            </p>

            <div className="challenge-grid">
              {challenges.map((item, index) => (
                <div className="challenge-card" key={item.title}>
                  <div className="challenge-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <small>🏆 Reward: {item.reward}</small>
                  <button onClick={() => setChallenge(index)}>
                    Start Challenge →
                  </button>
                </div>
              ))}
            </div>

            {challenge !== null && (
              <div className="challenge-active">
                <h3>{challenges[challenge].icon} Mission Started!</h3>
                <p>{challenges[challenge].description}</p>
                <button
                  onClick={() => {
                    challenges[challenge].action();
                    setChallenge(null);
                  }}
                >
                  Complete Mission
                </button>
              </div>
            )}
          </section>
        )}

        {activeTab === "Research" && (
          <section className="page-section">
            <p className="eyebrow">DISCOVER THE SCIENCE</p>
            <h2>Planet Research Center</h2>
            <p className="muted">
              Learn about the systems that keep Earth healthy.
            </p>

            <div className="research-grid">
              {[
                ["🌳", "Forests", "Trees absorb carbon dioxide and support biodiversity."],
                ["☀️", "Renewable Energy", "Solar and wind power can reduce fossil fuel emissions."],
                ["🌊", "Ocean Health", "Healthy oceans regulate climate and support marine life."],
                ["🏙️", "Sustainable Cities", "Green infrastructure can reduce urban heat."],
                ["♻️", "Circular Economy", "Reusing materials reduces waste and resource demand."],
                ["🐝", "Biodiversity", "Healthy ecosystems help nature remain resilient."]
              ].map(([icon, title, description]) => (
                <div className="research-card" key={title}>
                  <span>{icon}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer>
        <span>🌎 TerraTweak</span>
        <span>Small tweaks. Big changes.</span>
      </footer>
    </div>
  );
}

function Control({ icon, title, description, value, onDecrease, onIncrease }) {
  return (
    <div className="control-card">
      <span className="control-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="control-value">{value}%</div>
      <div className="control-actions">
        <button onClick={onDecrease}>−</button>
        <div className="progress">
          <div className="fill green" style={{ width: `${value}%` }} />
        </div>
        <button onClick={onIncrease}>+</button>
      </div>
    </div>
  );
}
