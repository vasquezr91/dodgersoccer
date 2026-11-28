/* =====================================================================
   DODGER SOCCER ROSTER
   ---------------------------------------------------------------------
   One line = one player card. To add a player, copy a whole line
   (from { to },) and change the details. To remove one, delete the line.

   number   : jersey number
   first    : first name
   last     : last name
   position : GK = Goalkeeper   DF = Defender   MF = Midfielder
              W  = Winger       ST = Striker
   grade    : Senior, Junior, Sophomore, Freshman
   year     : graduation year, e.g. "2027"
   photo    : file name of the photo in the images/players/ folder.
              Leave it as "" to show the placeholder silhouette.

   VARSITY ONLY: the stats shown in the pop-up for each position are
   set in ROSTER_STATS at the bottom of this file.

   Players are sorted automatically by position, then by jersey number,
   so you can type them in any order.
   ===================================================================== */

window.ROSTER = {

  varsity: [
    // Goalkeepers
    { number: 1, first: "Roman", last: "Donnelly", position: "GK", grade: "Junior", year: "2028", saves: 4, seasons: 1, photo: "roman-donnelly.jpg" },
    // Defenders
    { number: 4,  first: "Justin", last: "Aguirre", position: "CB", grade: "Sophomore", year: "2029", goals: 2, assists: 5, seasons: 2, photo: "justin-aguirre.jpg" },
    { number: 28,  first: "Chase", last: "Witz", position: "CB", grade: "Sophomore", year: "2029", goals: 2, assists: 2, seasons: 1, photo: "chase-witz.jpg" },
    { number: 23,  first: "Liam", last: "Waldron", position: "LB", grade: "Junior", year: "2028", goals: 0, assists: 0, seasons: 1, photo: "" },
    // Midfielders
    { number: 8,  first: "Jacob", last: "Engell", position: "CM", grade: "Junior", year: "2028", goals: 6, assists: 3, seasons: 2, photo: "jacob-engell.jpg" },
    { number: 3,  first: "Gustavo", last: "Talrico", position: "DM", grade: "Junior", year: "2028", goals: 1, assists: 0, seasons: 3, photo: "gustavo-t.jpg" },
    { number: 25,  first: "Lucas", last: "Donnelly", position: "DM", grade: "Freshmen", year: "2030", goals: 1, assists: 2, seasons: 1, photo: "lucas-donnelly.jpg" },
    { number: 11,  first: "Luca", last: "Dunkley", position: "CAM", grade: "Sophomore", year: "2029", goals: 1, assists: 2, seasons: 1, photo: "luca-dunkley.jpg" },
    // Wingers
    { number: 29, first: "Ben", last: "Smith", position: "LW",  grade: "Junior", year: "2028", goals: 3, assists: 9, seasons: 2, photo: "ben-smith.jpg" },
    { number: 14,  first: "Keaton", last: "Errington", position: "RW", grade: "Junior", year: "2028", goals: 0, assists: 1, seasons: 2, photo: "keaton-errington.jpg" },
    // Strikers
    { number: 7,  first: "Grayson", last: "Gorski", position: "ST", grade: "Sophomore", year: "2029", goals: 26, assists: 8, seasons: 2, photo: "gg.jpg" },
    { number: 9,  first: "Will", last: "Salamone", position: "ST", grade: "Junior", year: "2028", goals: 3, assists: 3, seasons: 1, photo: "will-salamone.jpg" },
  ],

  jv: [
    { number: 1,  first: "First", last: "Last", position: "GK", grade: "Sophomore", year: "2029", photo: "" },
    { number: 10, first: "First", last: "Last", position: "MF", grade: "Sophomore", year: "2029", photo: "" },
  ],

  freshmen: [
    { number: 1,  first: "First", last: "Last", position: "GK", grade: "Freshman",  year: "2030", photo: "" },
    { number: 7,  first: "First", last: "Last", position: "W",  grade: "Freshman",  year: "2030", photo: "" },
  ],

};

/* =====================================================================
   STATS SHOWN IN THE VARSITY POP-UP, BY POSITION
   ---------------------------------------------------------------------
   Each stat is written as  ["word in the player line", "Label shown"].
   To track a new stat (for example tackles), add ["tackles", "Tackles"]
   to that position's list, then add  tackles: 0,  to each of those
   players' lines above.
   ===================================================================== */

window.ROSTER_STATS = {
  GK: [ ["saves", "Saves"], ["seasons", "Seasons"] ],
  DF: [ ["goals", "Goals"], ["assists", "Assists"], ["seasons", "Seasons"] ],
  MF: [ ["goals", "Goals"], ["assists", "Assists"], ["seasons", "Seasons"] ],
  W:  [ ["goals", "Goals"], ["assists", "Assists"], ["seasons", "Seasons"] ],
  ST: [ ["goals", "Goals"], ["assists", "Assists"], ["seasons", "Seasons"] ],
};
