document.querySelector("input").onchange = (e) => {
  for (const f of e.target.files) {
    if (!f.type.startsWith("image/")) continue;
    const img = new Image();
    img.src = URL.createObjectURL(f);
    img.alt = f.name;
    document.querySelector("section").append(img);
  }
};
