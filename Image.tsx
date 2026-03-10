import React, { useState, useEffect } from "react";
import ThreephaseButton from "./ThreephaseButton";
import Timer from "./Timer";

const Image = () => {
  const options = ["left", "right", "meh"];

  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"main" | "right" | "meh" | "choose" | "battle">(
    "main"
  );

  const [activeList, setActiveList] = useState<string[]>([]);
  const [rightList, setRightList] = useState<string[]>([]);
  const [mehList, setMehList] = useState<string[]>([]);

  const [currentImage, setCurrentImage] = useState("");
  const [startTimer, setStartTimer] = useState(false);

  // új státusz a battle összevonáshoz
  const [battleList, setBattleList] = useState<string[]>([]);

  const handleClick = () => {
    setIndex((prev) => (prev === options.length - 1 ? 0 : prev + 1));
  };

  const loadImages = async () => {
    const res = await fetch("/kepek.json");
    const data = await res.json();

    const imgs = Object.values(data).flat() as string[];

    setActiveList(imgs);

    if (imgs.length > 0) {
      setCurrentImage(imgs[0]);
      setStartTimer(true);
    }
  };

  useEffect(() => {
    loadImages();
  }, []);

  const nextImage = (list: string[]) => {
    if (list.length === 0) {
      setStartTimer(false);
      setMode("choose");
      return;
    }

    setCurrentImage(list[0]);

    setStartTimer(false);
    setTimeout(() => setStartTimer(true), 50);
  };

  const handleTimerFinish = () => {
    if (activeList.length === 0) return;

    const decision = options[index];
    const img = activeList[0];

    if (mode === "main") {
      if (decision === "right") {
        setRightList((p) => (p.includes(img) ? p : [...p, img]));
      }

      if (decision === "meh") {
        setMehList((p) => (p.includes(img) ? p : [...p, img]));
      }
    }

    const newList = activeList.slice(1);
    setActiveList(newList);

    nextImage(newList);
  };

  const chooseList = (type: "right" | "meh") => {
    const list = type === "right" ? rightList : mehList;

    setMode(type);
    setActiveList(list);

    if (list.length > 0) {
      setCurrentImage(list[0]);
      setStartTimer(true);
    }
  };

  // Battle módot indító függvény: összevonja a két listát és belép a battle módba
  const startBattle = () => {
    const combined = [...rightList, ...mehList];
    if (combined.length === 0) {
      setMode("choose");
      return;
    }
    setBattleList(combined);
    setMode("battle");
  };

  // Battle választás kezelése: az első két elemből a győztest visszatesszük a lista végére, a vesztest eltávolítjuk
  const chooseBattle = (winnerIndex: 0 | 1) => {
    if (battleList.length === 0) return;

    if (battleList.length === 1) {
      // már van győztes
      return;
    }

    const [a, b, ...rest] = battleList;
    const winner = winnerIndex === 0 ? a : b;
    const newList = [...rest, winner];
    setBattleList(newList);
  };

  // Battle újraindítása (vissza választó képernyőre)
  const endBattle = () => {
    setMode("choose");
    setBattleList([]);
  };

  if (mode === "choose") {
    return (
      <div style={{ textAlign: "center", marginTop: "200px" }}>
        <h2>Melyik listát szeretnéd végignézni?</h2>

        <button onClick={() => chooseList("right")}>
          Right lista ({rightList.length})
        </button>

        <button onClick={() => chooseList("meh")}>
          Meh lista ({mehList.length})
        </button>

        <div style={{ marginTop: 20 }}>
          <button onClick={startBattle}>
            Tournament (Right + Meh) — {rightList.length + mehList.length}
          </button>
        </div>
      </div>
    );
  }

  if (mode === "battle") {
    if (battleList.length === 0) {
      return (
        <div style={{ textAlign: "center", marginTop: "200px" }}>
          <h3>Nincs kép a battle-hez.</h3>
          <button onClick={endBattle}>Vissza</button>
        </div>
      );
    }

    if (battleList.length === 1) {
      return (
        <div style={{ textAlign: "center", marginTop: "80px" }}>
          <h2>Győztes</h2>
          <div
            style={{
              width: 300,
              height: 400,
              margin: "20px auto",
              backgroundImage: `url(${battleList[0]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <button onClick={endBattle}>Vissza a választáshoz</button>
        </div>
      );
    }

    const left = battleList[0];
    const right = battleList[1];

    return (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <h3>Válaszd a jobb képet</h3>
        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          <div
            style={{
              width: 300,
              height: 400,
              backgroundImage: `url(${left})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              cursor: "pointer",
              border: "2px solid #ddd",
            }}
            onClick={() => chooseBattle(0)}
          />
          <div
            style={{
              width: 300,
              height: 400,
              backgroundImage: `url(${right})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              cursor: "pointer",
              border: "2px solid #ddd",
            }}
            onClick={() => chooseBattle(1)}
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <button onClick={endBattle}>Mégse / Vissza</button>
        </div>
        <div style={{ marginTop: 8 }}>Maradt: {battleList.length}</div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "400px",
        height: "800px",
        padding: "350px 0px 0px 0px",
        margin: "auto",
        backgroundImage: `url(${currentImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <Timer
        canStart={startTimer}
        value={options[index]}
        onFinish={handleTimerFinish}
      />

      <ThreephaseButton label={options[index]} onClick={handleClick} />
    </div>
  );
};

export default Image;