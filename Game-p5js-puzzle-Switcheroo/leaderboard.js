let users = [{
  name: "CodingCactus",
  score: 518,
}, {
  name: "maxyang",
  score: 159
}, {
  name: "AustinZhang1",
  score: 284
}, {
  name: "ShivankChhaya",
  score: 599
}, {
  name: "python88",
  score: 1133
}, {
  name: "python88",
  score: 529
}, {
  name: "DanielColombo",
  score: 355
}, {
  name: "python88",
  score: 484
}, {
  name: "Nettakrim",
  score: 552
}, {
  name: "Gor",
  score: 191
}, {
  name: "LoganB2",
  score: 452
}, {
  name: "maxyang",
  score: 146
}, {
  name: "VivaanSa",
  score: 159
}, {
  name: "andliu766",
  score: 506
}, {
  name: "nk1rwc",
  score: 790
}, {
  name: "Futuristics",
  score: 565
}, {
  name: "JudeAustin1",
  score: 146
}, {
  name: "Spodormon",
  score: 2812
}, {
  name: "poetaetoes",
  score: 1976
}, {
  name: "AmazingMech2418",
  score: 648
}, {
  name: "IMaperson2",
  score: 793
}, {
  name: "Brayden0",
  score: 275
}, {
  name: "SystematicError",
  score: 186
}, {
  name: "Brayden0",
  score: 248
}, {
  name: "CodyTrainer",
  score: 165
}, {
  name: "CodyTrainer",
  score: 153
}, {
  name: "CoolGuy27",
  score: 147
}, {
  name: "Brayden0",
  score: 174
}, {
  name: "conkon300",
  score: 242
}];

users = users.sort((a, b) => a.score - b.score);
users = users.filter((user, index) => users.findIndex(usr => usr.name == user.name) == index);
users = users.slice(0, 15);

users.forEach(user => {
  let el = document.createElement("li");
  el.innerHTML = `${user.name}: ${user.score}`
  document.querySelector("ol").appendChild(el)
})