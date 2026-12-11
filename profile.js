const atlasProfile = {
  includes() { return true; },
  title(place) { return place.name; },
  address(place) { return place.address; },
  matches(place, query, normalize) {
    if (/^[№#]/.test(query)) return false;
    const fields = [place.name, place.english, place.address, place.square];
    return Boolean(normalize(query)) && fields.some(field => normalize(field).includes(normalize(query)));
  },
  decorate() {},
  regionSuffix: "P.webp",
  city() {
    return {
      ratio: 1619 / 2148, file: "A Town of Arkham Street Plan Players.webp",
      alt: "План Аркхэма для игроков", viewBox: "119.5 116.5 460.5 611"
    };
  },
  update() {},
  bind() {}
};
