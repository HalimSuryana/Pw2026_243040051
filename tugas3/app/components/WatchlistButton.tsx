"use client";

import { useState } from "react";

export default function WatchlistButton() {
  const [masuk, setMasuk] = useState<boolean>(false);

  return (
    <button className={masuk ? "fav-btn on" : "fav-btn"} onClick={() => setMasuk(!masuk)}>
      {masuk ? "✓ Ada di Watchlist" : "+ Tambah ke Watchlist"}
    </button>
  );
}