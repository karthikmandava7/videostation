const viewCount = (num) => {
  if (num < 1000) return num.toString();

  const units = [
    { value: 1e9, symbol: "B" },
    { value: 1e6, symbol: "M" },
    { value: 1e3, symbol: "K" },
  ];

  for (const unit of units) {
    if (num >= unit.value) {
      const scaled = num / unit.value;
      // Show 1 decimal if scaled value is under 100 (e.g., 10.9K), otherwise 0 decimals (e.g., 109K)
      const formatted =
        scaled < 100 ? Math.floor(scaled * 10) / 10 : Math.floor(scaled);
      return `${formatted}${unit.symbol}`;
    }
  }
};

export default viewCount;
