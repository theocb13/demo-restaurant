export const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export const fmtTime = (t: string) => {
  const [h, m] = t.split(":");
  return `${Number(h)} h ${m === "00" ? "" : m}`.trim();
};
