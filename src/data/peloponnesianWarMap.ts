import type { Link, Location, MovementOptions } from '../domain/types'

/*
 * Peloponnesian War route graph data. The source data reflects the board
 * game's printed map LOC graph: 193 locations and 704 directed links.
 */

export const locations = [
  {
    "id": "Abdera",
    "name": "Abdera",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Abydos",
    "name": "Abydos",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Acragas",
    "name": "Acragas",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Aegina",
    "name": "Aegina",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Aegitium",
    "name": "Aegitium",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Aeniania",
    "name": "Aeniania",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Aetolia",
    "name": "Aetolia",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Ambracia",
    "name": "Ambracia",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Amorgos",
    "name": "Amorgos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Amphilochia",
    "name": "Amphilochia",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Amphipolis",
    "name": "Amphipolis",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal",
    "controlKey": "amphipolis"
  },
  {
    "id": "Amphisa",
    "name": "Amphisa",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Anactorium",
    "name": "Anactorium",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Andros",
    "name": "Andros",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Antandrus",
    "name": "Antandrus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Arginusae",
    "name": "Arginusae",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Argos",
    "name": "Argos",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Coastal",
    "allegianceKey": "argos"
  },
  {
    "id": "Asine",
    "name": "Asine",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Astacus",
    "name": "Astacus",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Astipal",
    "name": "Astipal",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "ATHENS",
    "name": "Athens",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Atlante",
    "name": "Atlante",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Belmina",
    "name": "Belmina",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Byzantium",
    "name": "Byzantium",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal",
    "controlKey": "byzantium"
  },
  {
    "id": "Camarina",
    "name": "Camarina",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Camirus",
    "name": "Camirus",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Cape Seyllaeum",
    "name": "Cape Seyllaeum",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Cape Taenarum",
    "name": "Cape Taenarum",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Cardia",
    "name": "Cardia",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Caryae",
    "name": "Caryae",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Carystos",
    "name": "Carystos",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Catana",
    "name": "Catana",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Cenchrae",
    "name": "Cenchrae",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Cephallenia",
    "name": "Cephallenia",
    "region": "Yellow area",
    "kind": "island",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Chalce",
    "name": "Chalce",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Chalcis",
    "name": "Chalcis",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Charonea",
    "name": "Charonea",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Chios",
    "name": "Chios",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Clazomenae",
    "name": "Clazomenae",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Cleonae",
    "name": "Cleonae",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Cnidus",
    "name": "Cnidus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Colophon",
    "name": "Colophon",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Corcyra",
    "name": "Corcyra",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Corinth",
    "name": "Corinth",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Corone",
    "name": "Corone",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Cyllere",
    "name": "Cyllere",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Cyme",
    "name": "Cyme",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Cythera",
    "name": "Cythera",
    "region": "Red area",
    "kind": "island",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Cytinium",
    "name": "Cytinium",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Cyzicus",
    "name": "Cyzicus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Decelea",
    "name": "Decelea",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Delium",
    "name": "Delium",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Delos",
    "name": "Delos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Delphi",
    "name": "Delphi",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Dium",
    "name": "Dium",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Dolopia",
    "name": "Dolopia",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Dyme",
    "name": "Dyme",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Elaeus",
    "name": "Elaeus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Elis",
    "name": "Elis",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Enna",
    "name": "Enna",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Ephesus",
    "name": "Ephesus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Epidamnos",
    "name": "Epidamnos",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Epidaurus",
    "name": "Epidaurus",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Epidaurus Limera",
    "name": "Epidaurus Limera",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Eretria",
    "name": "Eretria",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Erineus",
    "name": "Erineus",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Erythrae",
    "name": "Erythrae",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Eupalium",
    "name": "Eupalium",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Gela",
    "name": "Gela",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Gythium",
    "name": "Gythium",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Halicarnarsus",
    "name": "Halicarnarsus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Helorus",
    "name": "Helorus",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Heraclea",
    "name": "Heraclea",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Hermione",
    "name": "Hermione",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Himera",
    "name": "Himera",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Histiaea",
    "name": "Histiaea",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Iasus",
    "name": "Iasus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Icaros",
    "name": "Icaros",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Idhra",
    "name": "Idhra",
    "region": "Red area",
    "kind": "island",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Idomene",
    "name": "Idomene",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Imbros",
    "name": "Imbros",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Ios",
    "name": "Ios",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Ithaca",
    "name": "Ithaca",
    "region": "Yellow area",
    "kind": "island",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Kaliminos",
    "name": "Kaliminos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Kea",
    "name": "Kea",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Kithnos",
    "name": "Kithnos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Kos",
    "name": "Kos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Lampsacus",
    "name": "Lampsacus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Larisa",
    "name": "Larisa",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Leontini",
    "name": "Leontini",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Lepreum",
    "name": "Lepreum",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Leros",
    "name": "Leros",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Leucas",
    "name": "Leucas",
    "region": "Red area",
    "kind": "island",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Lilybaeum",
    "name": "Lilybaeum",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Limnos",
    "name": "Limnos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Lindus",
    "name": "Lindus",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Liparian Is.",
    "name": "Liparian Is.",
    "region": "Yellow area",
    "kind": "island",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Locri",
    "name": "Locri",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Loryma",
    "name": "Loryma",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Macedonia",
    "name": "Macedonia",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Magnesia",
    "name": "Magnesia",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Mantinea",
    "name": "Mantinea",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Maraneia",
    "name": "Maraneia",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Marathon",
    "name": "Marathon",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Megara",
    "name": "Megara",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Melos",
    "name": "Melos",
    "region": "Red area",
    "kind": "island",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Messina",
    "name": "Messina",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Methana",
    "name": "Methana",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Methone",
    "name": "Methone",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Methydrum",
    "name": "Methydrum",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Methymna",
    "name": "Methymna",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Mikonos",
    "name": "Mikonos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Miletus",
    "name": "Miletus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Mycenae",
    "name": "Mycenae",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Mytilene",
    "name": "Mytilene",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Naupactus",
    "name": "Naupactus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal",
    "controlKey": "naupactus"
  },
  {
    "id": "Naxos",
    "name": "Naxos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Nemea",
    "name": "Nemea",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Oeniadae",
    "name": "Oeniadae",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Oeta",
    "name": "Oeta",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Olizon",
    "name": "Olizon",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Olpae",
    "name": "Olpae",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Olympia",
    "name": "Olympia",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Olynthus",
    "name": "Olynthus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Orchomenus",
    "name": "Orchomenus",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Oronae",
    "name": "Oronae",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Oropus",
    "name": "Oropus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Panactum",
    "name": "Panactum",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Panormus",
    "name": "Panormus",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Panormus (Sicily)",
    "name": "Panormus (Sicily)",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Paros",
    "name": "Paros",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Patmos",
    "name": "Patmos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Patrae",
    "name": "Patrae",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Pegae",
    "name": "Pegae",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Pela",
    "name": "Pela",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Perinthus",
    "name": "Perinthus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Pharsalus",
    "name": "Pharsalus",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Pheia",
    "name": "Pheia",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Philius",
    "name": "Philius",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Phocaea",
    "name": "Phocaea",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Piraeus",
    "name": "Piraeus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Platea",
    "name": "Platea",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Potidaea",
    "name": "Potidaea",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Prasiae",
    "name": "Prasiae",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Priene",
    "name": "Priene",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Proconneus",
    "name": "Proconneus",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Psara",
    "name": "Psara",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Pteleum",
    "name": "Pteleum",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Pydna",
    "name": "Pydna",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Pygela",
    "name": "Pygela",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Pylos",
    "name": "Pylos",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Rhegium",
    "name": "Rhegium",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Salamis",
    "name": "Salamis",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Samos",
    "name": "Samos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Samothraki",
    "name": "Samothraki",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Sardis",
    "name": "Sardis",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Scione",
    "name": "Scione",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Segesta",
    "name": "Segesta",
    "region": "Yellow area",
    "kind": "land",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Selinus",
    "name": "Selinus",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Serifos",
    "name": "Serifos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Sicyon",
    "name": "Sicyon",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Sifnos",
    "name": "Sifnos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Sigeum",
    "name": "Sigeum",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Siphae",
    "name": "Siphae",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Siros",
    "name": "Siros",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Skiros",
    "name": "Skiros",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Smyrna",
    "name": "Smyrna",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Sollum",
    "name": "Sollum",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "SPARTA",
    "name": "Sparta",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Land"
  },
  {
    "id": "Sporades",
    "name": "Sporades",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Stagirus",
    "name": "Stagirus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Stratus",
    "name": "Stratus",
    "region": "Green area",
    "kind": "land",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Sunium",
    "name": "Sunium",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Sybota",
    "name": "Sybota",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Syme",
    "name": "Syme",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Syracuse",
    "name": "Syracuse",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal",
    "allegianceKey": "syracuse"
  },
  {
    "id": "Tanagra",
    "name": "Tanagra",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Taras",
    "name": "Taras",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Tegea",
    "name": "Tegea",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Teichum",
    "name": "Teichum",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Tenedos",
    "name": "Tenedos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Teos",
    "name": "Teos",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Thasos",
    "name": "Thasos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Island"
  },
  {
    "id": "Thebes",
    "name": "Thebes",
    "region": "Red area",
    "kind": "land",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Land"
  },
  {
    "id": "Thera",
    "name": "Thera",
    "region": "Red area",
    "kind": "island",
    "color": "Red",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Thermopylae",
    "name": "Thermopylae",
    "region": "Yellow area",
    "kind": "coastal",
    "color": "Yellow",
    "hasFortress": false,
    "sourceType": "Coastal"
  },
  {
    "id": "Thyrea",
    "name": "Thyrea",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Thyssus",
    "name": "Thyssus",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Tinos",
    "name": "Tinos",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  },
  {
    "id": "Torone",
    "name": "Torone",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Triopium",
    "name": "Triopium",
    "region": "Green area",
    "kind": "coastal",
    "color": "Green",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Troezen",
    "name": "Troezen",
    "region": "Red area",
    "kind": "coastal",
    "color": "Red",
    "hasFortress": true,
    "sourceType": "Coastal"
  },
  {
    "id": "Zacynthus",
    "name": "Zacynthus",
    "region": "Green area",
    "kind": "island",
    "color": "Green",
    "hasFortress": false,
    "sourceType": "Island"
  }
] satisfies Location[]

export const links = [
  {
    "id": "abdera-amphipolis-0",
    "from": "Abdera",
    "to": "Amphipolis",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "abdera-thasos-1",
    "from": "Abdera",
    "to": "Thasos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "abdera-maraneia-2",
    "from": "Abdera",
    "to": "Maraneia",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "abydos-lampsacus-0",
    "from": "Abydos",
    "to": "Lampsacus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "abydos-elaeus-1",
    "from": "Abydos",
    "to": "Elaeus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "abydos-sigeum-2",
    "from": "Abydos",
    "to": "Sigeum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "acragas-selinus-0",
    "from": "Acragas",
    "to": "Selinus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "acragas-segesta-1",
    "from": "Acragas",
    "to": "Segesta",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "acragas-enna-2",
    "from": "Acragas",
    "to": "Enna",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "acragas-gela-3",
    "from": "Acragas",
    "to": "Gela",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegina-piraeus-0",
    "from": "Aegina",
    "to": "Piraeus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegina-kithnos-1",
    "from": "Aegina",
    "to": "Kithnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegina-methana-2",
    "from": "Aegina",
    "to": "Methana",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegina-epidaurus-3",
    "from": "Aegina",
    "to": "Epidaurus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegina-cenchrae-4",
    "from": "Aegina",
    "to": "Cenchrae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegina-megara-5",
    "from": "Aegina",
    "to": "Megara",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegina-salamis-6",
    "from": "Aegina",
    "to": "Salamis",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegitium-aetolia-0",
    "from": "Aegitium",
    "to": "Aetolia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegitium-amphisa-1",
    "from": "Aegitium",
    "to": "Amphisa",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aegitium-naupactus-2",
    "from": "Aegitium",
    "to": "Naupactus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aeniania-dolopia-0",
    "from": "Aeniania",
    "to": "Dolopia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aeniania-heraclea-1",
    "from": "Aeniania",
    "to": "Heraclea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aetolia-stratus-0",
    "from": "Aetolia",
    "to": "Stratus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aetolia-amphilochia-1",
    "from": "Aetolia",
    "to": "Amphilochia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aetolia-oeta-2",
    "from": "Aetolia",
    "to": "Oeta",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aetolia-aegitium-3",
    "from": "Aetolia",
    "to": "Aegitium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "aetolia-naupactus-4",
    "from": "Aetolia",
    "to": "Naupactus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ambracia-sybota-0",
    "from": "Ambracia",
    "to": "Sybota",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ambracia-idomene-1",
    "from": "Ambracia",
    "to": "Idomene",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amorgos-naxos-0",
    "from": "Amorgos",
    "to": "Naxos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amorgos-patmos-1",
    "from": "Amorgos",
    "to": "Patmos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amorgos-astipal-2",
    "from": "Amorgos",
    "to": "Astipal",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amorgos-thera-3",
    "from": "Amorgos",
    "to": "Thera",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphilochia-idomene-0",
    "from": "Amphilochia",
    "to": "Idomene",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphilochia-dolopia-1",
    "from": "Amphilochia",
    "to": "Dolopia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphilochia-aetolia-2",
    "from": "Amphilochia",
    "to": "Aetolia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphilochia-olpae-3",
    "from": "Amphilochia",
    "to": "Olpae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphipolis-pela-0",
    "from": "Amphipolis",
    "to": "Pela",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphipolis-abdera-1",
    "from": "Amphipolis",
    "to": "Abdera",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphipolis-thasos-2",
    "from": "Amphipolis",
    "to": "Thasos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphipolis-stagirus-3",
    "from": "Amphipolis",
    "to": "Stagirus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphisa-aegitium-0",
    "from": "Amphisa",
    "to": "Aegitium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphisa-oeta-1",
    "from": "Amphisa",
    "to": "Oeta",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphisa-heraclea-2",
    "from": "Amphisa",
    "to": "Heraclea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "amphisa-delphi-3",
    "from": "Amphisa",
    "to": "Delphi",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "anactorium-sybota-0",
    "from": "Anactorium",
    "to": "Sybota",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "anactorium-olpae-1",
    "from": "Anactorium",
    "to": "Olpae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "anactorium-sollum-2",
    "from": "Anactorium",
    "to": "Sollum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "anactorium-leucas-3",
    "from": "Anactorium",
    "to": "Leucas",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "anactorium-stratus-4",
    "from": "Anactorium",
    "to": "Stratus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "andros-chios-0",
    "from": "Andros",
    "to": "Chios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "andros-tinos-1",
    "from": "Andros",
    "to": "Tinos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "andros-siros-2",
    "from": "Andros",
    "to": "Siros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "andros-carystos-3",
    "from": "Andros",
    "to": "Carystos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "antandrus-sigeum-0",
    "from": "Antandrus",
    "to": "Sigeum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "antandrus-methymna-1",
    "from": "Antandrus",
    "to": "Methymna",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "antandrus-cyme-2",
    "from": "Antandrus",
    "to": "Cyme",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "antandrus-arginusae-3",
    "from": "Antandrus",
    "to": "Arginusae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "antandrus-mytilene-4",
    "from": "Antandrus",
    "to": "Mytilene",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "arginusae-antandrus-0",
    "from": "Arginusae",
    "to": "Antandrus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "arginusae-cyme-1",
    "from": "Arginusae",
    "to": "Cyme",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "arginusae-mytilene-2",
    "from": "Arginusae",
    "to": "Mytilene",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "arginusae-chios-3",
    "from": "Arginusae",
    "to": "Chios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "argos-oronae-0",
    "from": "Argos",
    "to": "Oronae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "argos-mycenae-1",
    "from": "Argos",
    "to": "Mycenae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "argos-epidaurus-2",
    "from": "Argos",
    "to": "Epidaurus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "argos-hermione-3",
    "from": "Argos",
    "to": "Hermione",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "argos-thyrea-4",
    "from": "Argos",
    "to": "Thyrea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "argos-caryae-5",
    "from": "Argos",
    "to": "Caryae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "argos-mantinea-6",
    "from": "Argos",
    "to": "Mantinea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "asine-corone-0",
    "from": "Asine",
    "to": "Corone",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "asine-pylos-1",
    "from": "Asine",
    "to": "Pylos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "astacus-sollum-0",
    "from": "Astacus",
    "to": "Sollum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "astacus-stratus-1",
    "from": "Astacus",
    "to": "Stratus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "astacus-oeniadae-2",
    "from": "Astacus",
    "to": "Oeniadae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "astacus-cephallenia-3",
    "from": "Astacus",
    "to": "Cephallenia",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "astipal-amorgos-0",
    "from": "Astipal",
    "to": "Amorgos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "astipal-kos-1",
    "from": "Astipal",
    "to": "Kos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "athens-decelea-0",
    "from": "ATHENS",
    "to": "Decelea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "athens-piraeus-1",
    "from": "ATHENS",
    "to": "Piraeus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "athens-panactum-2",
    "from": "ATHENS",
    "to": "Panactum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "atlante-thermopylae-0",
    "from": "Atlante",
    "to": "Thermopylae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "atlante-delium-1",
    "from": "Atlante",
    "to": "Delium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "belmina-methydrum-0",
    "from": "Belmina",
    "to": "Methydrum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "belmina-sparta-1",
    "from": "Belmina",
    "to": "SPARTA",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "belmina-pylos-2",
    "from": "Belmina",
    "to": "Pylos",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "byzantium-perinthus-0",
    "from": "Byzantium",
    "to": "Perinthus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "byzantium-proconneus-1",
    "from": "Byzantium",
    "to": "Proconneus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "byzantium-cyzicus-2",
    "from": "Byzantium",
    "to": "Cyzicus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "camarina-gela-0",
    "from": "Camarina",
    "to": "Gela",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "camarina-leontini-1",
    "from": "Camarina",
    "to": "Leontini",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "camarina-helorus-2",
    "from": "Camarina",
    "to": "Helorus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "camirus-syme-0",
    "from": "Camirus",
    "to": "Syme",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "camirus-lindus-1",
    "from": "Camirus",
    "to": "Lindus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "camirus-chalce-2",
    "from": "Camirus",
    "to": "Chalce",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cape-seyllaeum-methana-0",
    "from": "Cape Seyllaeum",
    "to": "Methana",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cape-seyllaeum-troezen-1",
    "from": "Cape Seyllaeum",
    "to": "Troezen",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cape-seyllaeum-idhra-2",
    "from": "Cape Seyllaeum",
    "to": "Idhra",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cape-taenarum-gythium-0",
    "from": "Cape Taenarum",
    "to": "Gythium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cape-taenarum-cythera-1",
    "from": "Cape Taenarum",
    "to": "Cythera",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cape-taenarum-syracuse-2",
    "from": "Cape Taenarum",
    "to": "Syracuse",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false,
    "label": "Cape Taenarum passage",
    "requirement": {
      "option": "capeTaenarumSyracuse"
    }
  },
  {
    "id": "cape-taenarum-corone-3",
    "from": "Cape Taenarum",
    "to": "Corone",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cardia-maraneia-0",
    "from": "Cardia",
    "to": "Maraneia",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cardia-perinthus-1",
    "from": "Cardia",
    "to": "Perinthus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cardia-elaeus-2",
    "from": "Cardia",
    "to": "Elaeus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "caryae-argos-0",
    "from": "Caryae",
    "to": "Argos",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "caryae-thyrea-1",
    "from": "Caryae",
    "to": "Thyrea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "caryae-sparta-2",
    "from": "Caryae",
    "to": "SPARTA",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "carystos-eretria-0",
    "from": "Carystos",
    "to": "Eretria",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "carystos-andros-1",
    "from": "Carystos",
    "to": "Andros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "carystos-kea-2",
    "from": "Carystos",
    "to": "Kea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "carystos-marathon-3",
    "from": "Carystos",
    "to": "Marathon",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "catana-messina-0",
    "from": "Catana",
    "to": "Messina",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "catana-syracuse-1",
    "from": "Catana",
    "to": "Syracuse",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "catana-leontini-2",
    "from": "Catana",
    "to": "Leontini",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cenchrae-corinth-0",
    "from": "Cenchrae",
    "to": "Corinth",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false,
    "label": "Corinthian Isthmus",
    "requirement": {
      "controls": [
        "corinthianIsthmus"
      ]
    }
  },
  {
    "id": "cenchrae-epidaurus-1",
    "from": "Cenchrae",
    "to": "Epidaurus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cenchrae-aegina-2",
    "from": "Cenchrae",
    "to": "Aegina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cenchrae-cleonae-3",
    "from": "Cenchrae",
    "to": "Cleonae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cephallenia-leucas-0",
    "from": "Cephallenia",
    "to": "Leucas",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cephallenia-ithaca-1",
    "from": "Cephallenia",
    "to": "Ithaca",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cephallenia-zacynthus-2",
    "from": "Cephallenia",
    "to": "Zacynthus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cephallenia-astacus-3",
    "from": "Cephallenia",
    "to": "Astacus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cephallenia-oeniadae-4",
    "from": "Cephallenia",
    "to": "Oeniadae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cephallenia-teichum-5",
    "from": "Cephallenia",
    "to": "Teichum",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cephallenia-cyllere-6",
    "from": "Cephallenia",
    "to": "Cyllere",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chalce-syme-0",
    "from": "Chalce",
    "to": "Syme",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chalce-camirus-1",
    "from": "Chalce",
    "to": "Camirus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chalce-kos-2",
    "from": "Chalce",
    "to": "Kos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chalce-triopium-3",
    "from": "Chalce",
    "to": "Triopium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chalcis-histiaea-0",
    "from": "Chalcis",
    "to": "Histiaea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chalcis-eretria-1",
    "from": "Chalcis",
    "to": "Eretria",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chalcis-oropus-2",
    "from": "Chalcis",
    "to": "Oropus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chalcis-delium-3",
    "from": "Chalcis",
    "to": "Delium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "charonea-cytinium-0",
    "from": "Charonea",
    "to": "Cytinium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "charonea-thebes-1",
    "from": "Charonea",
    "to": "Thebes",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "charonea-siphae-2",
    "from": "Charonea",
    "to": "Siphae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "charonea-delphi-3",
    "from": "Charonea",
    "to": "Delphi",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chios-psara-0",
    "from": "Chios",
    "to": "Psara",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chios-methymna-1",
    "from": "Chios",
    "to": "Methymna",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chios-arginusae-2",
    "from": "Chios",
    "to": "Arginusae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chios-erythrae-3",
    "from": "Chios",
    "to": "Erythrae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chios-teos-4",
    "from": "Chios",
    "to": "Teos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chios-icaros-5",
    "from": "Chios",
    "to": "Icaros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "chios-andros-6",
    "from": "Chios",
    "to": "Andros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "clazomenae-smyrna-0",
    "from": "Clazomenae",
    "to": "Smyrna",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "clazomenae-colophon-1",
    "from": "Clazomenae",
    "to": "Colophon",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "clazomenae-erythrae-2",
    "from": "Clazomenae",
    "to": "Erythrae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cleonae-corinth-0",
    "from": "Cleonae",
    "to": "Corinth",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cleonae-cenchrae-1",
    "from": "Cleonae",
    "to": "Cenchrae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cleonae-mycenae-2",
    "from": "Cleonae",
    "to": "Mycenae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cleonae-nemea-3",
    "from": "Cleonae",
    "to": "Nemea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cnidus-halicarnarsus-0",
    "from": "Cnidus",
    "to": "Halicarnarsus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cnidus-loryma-1",
    "from": "Cnidus",
    "to": "Loryma",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cnidus-syme-2",
    "from": "Cnidus",
    "to": "Syme",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cnidus-triopium-3",
    "from": "Cnidus",
    "to": "Triopium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "colophon-smyrna-0",
    "from": "Colophon",
    "to": "Smyrna",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "colophon-ephesus-1",
    "from": "Colophon",
    "to": "Ephesus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "colophon-teos-2",
    "from": "Colophon",
    "to": "Teos",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "colophon-clazomenae-3",
    "from": "Colophon",
    "to": "Clazomenae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corcyra-epidamnos-0",
    "from": "Corcyra",
    "to": "Epidamnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corcyra-sybota-1",
    "from": "Corcyra",
    "to": "Sybota",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corcyra-leucas-2",
    "from": "Corcyra",
    "to": "Leucas",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corcyra-taras-3",
    "from": "Corcyra",
    "to": "Taras",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corinth-pegae-0",
    "from": "Corinth",
    "to": "Pegae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corinth-cenchrae-1",
    "from": "Corinth",
    "to": "Cenchrae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false,
    "label": "Corinthian Isthmus",
    "requirement": {
      "controls": [
        "corinthianIsthmus"
      ]
    }
  },
  {
    "id": "corinth-cleonae-2",
    "from": "Corinth",
    "to": "Cleonae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corinth-sicyon-3",
    "from": "Corinth",
    "to": "Sicyon",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corone-sparta-0",
    "from": "Corone",
    "to": "SPARTA",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corone-cape-taenarum-1",
    "from": "Corone",
    "to": "Cape Taenarum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "corone-asine-2",
    "from": "Corone",
    "to": "Asine",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyllere-cephallenia-0",
    "from": "Cyllere",
    "to": "Cephallenia",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyllere-teichum-1",
    "from": "Cyllere",
    "to": "Teichum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyllere-elis-2",
    "from": "Cyllere",
    "to": "Elis",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyllere-pheia-3",
    "from": "Cyllere",
    "to": "Pheia",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyme-antandrus-0",
    "from": "Cyme",
    "to": "Antandrus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyme-phocaea-1",
    "from": "Cyme",
    "to": "Phocaea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyme-arginusae-2",
    "from": "Cyme",
    "to": "Arginusae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cythera-gythium-0",
    "from": "Cythera",
    "to": "Gythium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cythera-epidaurus-limera-1",
    "from": "Cythera",
    "to": "Epidaurus Limera",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cythera-cape-taenarum-2",
    "from": "Cythera",
    "to": "Cape Taenarum",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cytinium-thermopylae-0",
    "from": "Cytinium",
    "to": "Thermopylae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cytinium-charonea-1",
    "from": "Cytinium",
    "to": "Charonea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyzicus-byzantium-0",
    "from": "Cyzicus",
    "to": "Byzantium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyzicus-proconneus-1",
    "from": "Cyzicus",
    "to": "Proconneus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "cyzicus-lampsacus-2",
    "from": "Cyzicus",
    "to": "Lampsacus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "decelea-oropus-0",
    "from": "Decelea",
    "to": "Oropus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "decelea-marathon-1",
    "from": "Decelea",
    "to": "Marathon",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "decelea-athens-2",
    "from": "Decelea",
    "to": "ATHENS",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delium-atlante-0",
    "from": "Delium",
    "to": "Atlante",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delium-thebes-1",
    "from": "Delium",
    "to": "Thebes",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delium-tanagra-2",
    "from": "Delium",
    "to": "Tanagra",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delium-oropus-3",
    "from": "Delium",
    "to": "Oropus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delium-chalcis-4",
    "from": "Delium",
    "to": "Chalcis",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delos-siros-0",
    "from": "Delos",
    "to": "Siros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delos-mikonos-1",
    "from": "Delos",
    "to": "Mikonos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delos-naxos-2",
    "from": "Delos",
    "to": "Naxos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delos-paros-3",
    "from": "Delos",
    "to": "Paros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delphi-heraclea-0",
    "from": "Delphi",
    "to": "Heraclea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delphi-charonea-1",
    "from": "Delphi",
    "to": "Charonea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delphi-eupalium-2",
    "from": "Delphi",
    "to": "Eupalium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "delphi-amphisa-3",
    "from": "Delphi",
    "to": "Amphisa",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dium-stagirus-0",
    "from": "Dium",
    "to": "Stagirus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dium-thyssus-1",
    "from": "Dium",
    "to": "Thyssus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dium-olynthus-2",
    "from": "Dium",
    "to": "Olynthus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dolopia-amphilochia-0",
    "from": "Dolopia",
    "to": "Amphilochia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dolopia-pharsalus-1",
    "from": "Dolopia",
    "to": "Pharsalus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dolopia-aeniania-2",
    "from": "Dolopia",
    "to": "Aeniania",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dolopia-oeta-3",
    "from": "Dolopia",
    "to": "Oeta",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dyme-teichum-0",
    "from": "Dyme",
    "to": "Teichum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "dyme-patrae-1",
    "from": "Dyme",
    "to": "Patrae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "elaeus-abydos-0",
    "from": "Elaeus",
    "to": "Abydos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "elaeus-cardia-1",
    "from": "Elaeus",
    "to": "Cardia",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "elaeus-imbros-2",
    "from": "Elaeus",
    "to": "Imbros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "elis-cyllere-0",
    "from": "Elis",
    "to": "Cyllere",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "elis-pheia-1",
    "from": "Elis",
    "to": "Pheia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "elis-olympia-2",
    "from": "Elis",
    "to": "Olympia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "enna-segesta-0",
    "from": "Enna",
    "to": "Segesta",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "enna-himera-1",
    "from": "Enna",
    "to": "Himera",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "enna-leontini-2",
    "from": "Enna",
    "to": "Leontini",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "enna-gela-3",
    "from": "Enna",
    "to": "Gela",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "enna-acragas-4",
    "from": "Enna",
    "to": "Acragas",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ephesus-colophon-0",
    "from": "Ephesus",
    "to": "Colophon",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ephesus-pygela-1",
    "from": "Ephesus",
    "to": "Pygela",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ephesus-samos-2",
    "from": "Ephesus",
    "to": "Samos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ephesus-teos-3",
    "from": "Ephesus",
    "to": "Teos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidamnos-macedonia-0",
    "from": "Epidamnos",
    "to": "Macedonia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidamnos-sybota-1",
    "from": "Epidamnos",
    "to": "Sybota",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidamnos-corcyra-2",
    "from": "Epidamnos",
    "to": "Corcyra",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidaurus-cenchrae-0",
    "from": "Epidaurus",
    "to": "Cenchrae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidaurus-aegina-1",
    "from": "Epidaurus",
    "to": "Aegina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidaurus-methana-2",
    "from": "Epidaurus",
    "to": "Methana",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidaurus-argos-3",
    "from": "Epidaurus",
    "to": "Argos",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidaurus-mycenae-4",
    "from": "Epidaurus",
    "to": "Mycenae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidaurus-limera-gythium-0",
    "from": "Epidaurus Limera",
    "to": "Gythium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidaurus-limera-prasiae-1",
    "from": "Epidaurus Limera",
    "to": "Prasiae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "epidaurus-limera-cythera-2",
    "from": "Epidaurus Limera",
    "to": "Cythera",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "eretria-chalcis-0",
    "from": "Eretria",
    "to": "Chalcis",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "eretria-carystos-1",
    "from": "Eretria",
    "to": "Carystos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "eretria-marathon-2",
    "from": "Eretria",
    "to": "Marathon",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "eretria-oropus-3",
    "from": "Eretria",
    "to": "Oropus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "erineus-panormus-0",
    "from": "Erineus",
    "to": "Panormus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "erineus-sicyon-1",
    "from": "Erineus",
    "to": "Sicyon",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "erythrae-clazomenae-0",
    "from": "Erythrae",
    "to": "Clazomenae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "erythrae-teos-1",
    "from": "Erythrae",
    "to": "Teos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "erythrae-chios-2",
    "from": "Erythrae",
    "to": "Chios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "eupalium-delphi-0",
    "from": "Eupalium",
    "to": "Delphi",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "eupalium-siphae-1",
    "from": "Eupalium",
    "to": "Siphae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "eupalium-naupactus-2",
    "from": "Eupalium",
    "to": "Naupactus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gela-acragas-0",
    "from": "Gela",
    "to": "Acragas",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gela-enna-1",
    "from": "Gela",
    "to": "Enna",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gela-leontini-2",
    "from": "Gela",
    "to": "Leontini",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gela-camarina-3",
    "from": "Gela",
    "to": "Camarina",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gythium-sparta-0",
    "from": "Gythium",
    "to": "SPARTA",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gythium-prasiae-1",
    "from": "Gythium",
    "to": "Prasiae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gythium-epidaurus-limera-2",
    "from": "Gythium",
    "to": "Epidaurus Limera",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gythium-cythera-3",
    "from": "Gythium",
    "to": "Cythera",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "gythium-cape-taenarum-4",
    "from": "Gythium",
    "to": "Cape Taenarum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "halicarnarsus-iasus-0",
    "from": "Halicarnarsus",
    "to": "Iasus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "halicarnarsus-cnidus-1",
    "from": "Halicarnarsus",
    "to": "Cnidus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "halicarnarsus-kos-2",
    "from": "Halicarnarsus",
    "to": "Kos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "halicarnarsus-kaliminos-3",
    "from": "Halicarnarsus",
    "to": "Kaliminos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "helorus-camarina-0",
    "from": "Helorus",
    "to": "Camarina",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "helorus-syracuse-1",
    "from": "Helorus",
    "to": "Syracuse",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "helorus-leontini-2",
    "from": "Helorus",
    "to": "Leontini",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "heraclea-aeniania-0",
    "from": "Heraclea",
    "to": "Aeniania",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "heraclea-pteleum-1",
    "from": "Heraclea",
    "to": "Pteleum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "heraclea-thermopylae-2",
    "from": "Heraclea",
    "to": "Thermopylae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "heraclea-delphi-3",
    "from": "Heraclea",
    "to": "Delphi",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "heraclea-amphisa-4",
    "from": "Heraclea",
    "to": "Amphisa",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "hermione-troezen-0",
    "from": "Hermione",
    "to": "Troezen",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "hermione-idhra-1",
    "from": "Hermione",
    "to": "Idhra",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "hermione-argos-2",
    "from": "Hermione",
    "to": "Argos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "hermione-thyrea-3",
    "from": "Hermione",
    "to": "Thyrea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "hermione-prasiae-4",
    "from": "Hermione",
    "to": "Prasiae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "himera-panormus-sicily-0",
    "from": "Himera",
    "to": "Panormus (Sicily)",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "himera-liparian-is-1",
    "from": "Himera",
    "to": "Liparian Is.",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "himera-messina-2",
    "from": "Himera",
    "to": "Messina",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "himera-enna-3",
    "from": "Himera",
    "to": "Enna",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "histiaea-olizon-0",
    "from": "Histiaea",
    "to": "Olizon",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "histiaea-chalcis-1",
    "from": "Histiaea",
    "to": "Chalcis",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "histiaea-thermopylae-2",
    "from": "Histiaea",
    "to": "Thermopylae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "iasus-miletus-0",
    "from": "Iasus",
    "to": "Miletus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "iasus-halicarnarsus-1",
    "from": "Iasus",
    "to": "Halicarnarsus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "icaros-chios-0",
    "from": "Icaros",
    "to": "Chios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "icaros-samos-1",
    "from": "Icaros",
    "to": "Samos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "icaros-naxos-2",
    "from": "Icaros",
    "to": "Naxos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "icaros-mikonos-3",
    "from": "Icaros",
    "to": "Mikonos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "idhra-hermione-0",
    "from": "Idhra",
    "to": "Hermione",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "idhra-troezen-1",
    "from": "Idhra",
    "to": "Troezen",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "idhra-cape-seyllaeum-2",
    "from": "Idhra",
    "to": "Cape Seyllaeum",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "idomene-ambracia-0",
    "from": "Idomene",
    "to": "Ambracia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "idomene-amphilochia-1",
    "from": "Idomene",
    "to": "Amphilochia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "idomene-olpae-2",
    "from": "Idomene",
    "to": "Olpae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "imbros-samothraki-0",
    "from": "Imbros",
    "to": "Samothraki",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "imbros-elaeus-1",
    "from": "Imbros",
    "to": "Elaeus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "imbros-sigeum-2",
    "from": "Imbros",
    "to": "Sigeum",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "imbros-tenedos-3",
    "from": "Imbros",
    "to": "Tenedos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "imbros-limnos-4",
    "from": "Imbros",
    "to": "Limnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ios-melos-0",
    "from": "Ios",
    "to": "Melos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ios-paros-1",
    "from": "Ios",
    "to": "Paros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ios-naxos-2",
    "from": "Ios",
    "to": "Naxos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ios-thera-3",
    "from": "Ios",
    "to": "Thera",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ithaca-leucas-0",
    "from": "Ithaca",
    "to": "Leucas",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "ithaca-cephallenia-1",
    "from": "Ithaca",
    "to": "Cephallenia",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kaliminos-leros-0",
    "from": "Kaliminos",
    "to": "Leros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kaliminos-halicarnarsus-1",
    "from": "Kaliminos",
    "to": "Halicarnarsus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kaliminos-kos-2",
    "from": "Kaliminos",
    "to": "Kos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kea-sunium-0",
    "from": "Kea",
    "to": "Sunium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kea-carystos-1",
    "from": "Kea",
    "to": "Carystos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kea-siros-2",
    "from": "Kea",
    "to": "Siros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kea-kithnos-3",
    "from": "Kea",
    "to": "Kithnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kithnos-kea-0",
    "from": "Kithnos",
    "to": "Kea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kithnos-aegina-1",
    "from": "Kithnos",
    "to": "Aegina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kithnos-siros-2",
    "from": "Kithnos",
    "to": "Siros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kithnos-serifos-3",
    "from": "Kithnos",
    "to": "Serifos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kos-astipal-0",
    "from": "Kos",
    "to": "Astipal",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kos-kaliminos-1",
    "from": "Kos",
    "to": "Kaliminos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kos-halicarnarsus-2",
    "from": "Kos",
    "to": "Halicarnarsus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kos-triopium-3",
    "from": "Kos",
    "to": "Triopium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "kos-chalce-4",
    "from": "Kos",
    "to": "Chalce",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lampsacus-proconneus-0",
    "from": "Lampsacus",
    "to": "Proconneus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lampsacus-cyzicus-1",
    "from": "Lampsacus",
    "to": "Cyzicus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lampsacus-abydos-2",
    "from": "Lampsacus",
    "to": "Abydos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "larisa-pharsalus-0",
    "from": "Larisa",
    "to": "Pharsalus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "larisa-macedonia-1",
    "from": "Larisa",
    "to": "Macedonia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "larisa-magnesia-2",
    "from": "Larisa",
    "to": "Magnesia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leontini-enna-0",
    "from": "Leontini",
    "to": "Enna",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leontini-camarina-1",
    "from": "Leontini",
    "to": "Camarina",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leontini-gela-2",
    "from": "Leontini",
    "to": "Gela",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leontini-catana-3",
    "from": "Leontini",
    "to": "Catana",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leontini-syracuse-4",
    "from": "Leontini",
    "to": "Syracuse",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leontini-helorus-5",
    "from": "Leontini",
    "to": "Helorus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lepreum-pylos-0",
    "from": "Lepreum",
    "to": "Pylos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lepreum-pheia-1",
    "from": "Lepreum",
    "to": "Pheia",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lepreum-methydrum-2",
    "from": "Lepreum",
    "to": "Methydrum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lepreum-olympia-3",
    "from": "Lepreum",
    "to": "Olympia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leros-samos-0",
    "from": "Leros",
    "to": "Samos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leros-kaliminos-1",
    "from": "Leros",
    "to": "Kaliminos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leros-patmos-2",
    "from": "Leros",
    "to": "Patmos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leucas-corcyra-0",
    "from": "Leucas",
    "to": "Corcyra",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leucas-anactorium-1",
    "from": "Leucas",
    "to": "Anactorium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leucas-ithaca-2",
    "from": "Leucas",
    "to": "Ithaca",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "leucas-cephallenia-3",
    "from": "Leucas",
    "to": "Cephallenia",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lilybaeum-panormus-sicily-0",
    "from": "Lilybaeum",
    "to": "Panormus (Sicily)",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lilybaeum-segesta-1",
    "from": "Lilybaeum",
    "to": "Segesta",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lilybaeum-selinus-2",
    "from": "Lilybaeum",
    "to": "Selinus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "limnos-samothraki-0",
    "from": "Limnos",
    "to": "Samothraki",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "limnos-imbros-1",
    "from": "Limnos",
    "to": "Imbros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "limnos-methymna-2",
    "from": "Limnos",
    "to": "Methymna",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "limnos-skiros-3",
    "from": "Limnos",
    "to": "Skiros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lindus-syme-0",
    "from": "Lindus",
    "to": "Syme",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "lindus-camirus-1",
    "from": "Lindus",
    "to": "Camirus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "liparian-is-himera-0",
    "from": "Liparian Is.",
    "to": "Himera",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "liparian-is-messina-1",
    "from": "Liparian Is.",
    "to": "Messina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "liparian-is-rhegium-2",
    "from": "Liparian Is.",
    "to": "Rhegium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "locri-rhegium-0",
    "from": "Locri",
    "to": "Rhegium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "locri-taras-1",
    "from": "Locri",
    "to": "Taras",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "loryma-cnidus-0",
    "from": "Loryma",
    "to": "Cnidus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "loryma-syme-1",
    "from": "Loryma",
    "to": "Syme",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "macedonia-epidamnos-0",
    "from": "Macedonia",
    "to": "Epidamnos",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "macedonia-pela-1",
    "from": "Macedonia",
    "to": "Pela",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "macedonia-larisa-2",
    "from": "Macedonia",
    "to": "Larisa",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "magnesia-pydna-0",
    "from": "Magnesia",
    "to": "Pydna",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "magnesia-larisa-1",
    "from": "Magnesia",
    "to": "Larisa",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "magnesia-olizon-2",
    "from": "Magnesia",
    "to": "Olizon",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mantinea-orchomenus-0",
    "from": "Mantinea",
    "to": "Orchomenus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mantinea-oronae-1",
    "from": "Mantinea",
    "to": "Oronae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mantinea-argos-2",
    "from": "Mantinea",
    "to": "Argos",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mantinea-methydrum-3",
    "from": "Mantinea",
    "to": "Methydrum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mantinea-tegea-4",
    "from": "Mantinea",
    "to": "Tegea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "maraneia-abdera-0",
    "from": "Maraneia",
    "to": "Abdera",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "maraneia-samothraki-1",
    "from": "Maraneia",
    "to": "Samothraki",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "maraneia-cardia-2",
    "from": "Maraneia",
    "to": "Cardia",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "marathon-eretria-0",
    "from": "Marathon",
    "to": "Eretria",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "marathon-carystos-1",
    "from": "Marathon",
    "to": "Carystos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "marathon-sunium-2",
    "from": "Marathon",
    "to": "Sunium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "marathon-decelea-3",
    "from": "Marathon",
    "to": "Decelea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "marathon-oropus-4",
    "from": "Marathon",
    "to": "Oropus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "megara-panactum-0",
    "from": "Megara",
    "to": "Panactum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "megara-aegina-1",
    "from": "Megara",
    "to": "Aegina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "megara-pegae-2",
    "from": "Megara",
    "to": "Pegae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "melos-serifos-0",
    "from": "Melos",
    "to": "Serifos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "melos-sifnos-1",
    "from": "Melos",
    "to": "Sifnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "melos-ios-2",
    "from": "Melos",
    "to": "Ios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "messina-himera-0",
    "from": "Messina",
    "to": "Himera",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "messina-liparian-is-1",
    "from": "Messina",
    "to": "Liparian Is.",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "messina-rhegium-2",
    "from": "Messina",
    "to": "Rhegium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "messina-catana-3",
    "from": "Messina",
    "to": "Catana",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methana-epidaurus-0",
    "from": "Methana",
    "to": "Epidaurus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methana-aegina-1",
    "from": "Methana",
    "to": "Aegina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methana-cape-seyllaeum-2",
    "from": "Methana",
    "to": "Cape Seyllaeum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methone-pela-0",
    "from": "Methone",
    "to": "Pela",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methone-pydna-1",
    "from": "Methone",
    "to": "Pydna",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methone-potidaea-2",
    "from": "Methone",
    "to": "Potidaea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methydrum-olympia-0",
    "from": "Methydrum",
    "to": "Olympia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methydrum-orchomenus-1",
    "from": "Methydrum",
    "to": "Orchomenus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methydrum-mantinea-2",
    "from": "Methydrum",
    "to": "Mantinea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methydrum-belmina-3",
    "from": "Methydrum",
    "to": "Belmina",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methydrum-lepreum-4",
    "from": "Methydrum",
    "to": "Lepreum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methymna-antandrus-0",
    "from": "Methymna",
    "to": "Antandrus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methymna-mytilene-1",
    "from": "Methymna",
    "to": "Mytilene",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methymna-chios-2",
    "from": "Methymna",
    "to": "Chios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methymna-psara-3",
    "from": "Methymna",
    "to": "Psara",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methymna-limnos-4",
    "from": "Methymna",
    "to": "Limnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "methymna-tenedos-5",
    "from": "Methymna",
    "to": "Tenedos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mikonos-tinos-0",
    "from": "Mikonos",
    "to": "Tinos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mikonos-icaros-1",
    "from": "Mikonos",
    "to": "Icaros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mikonos-naxos-2",
    "from": "Mikonos",
    "to": "Naxos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mikonos-delos-3",
    "from": "Mikonos",
    "to": "Delos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "miletus-priene-0",
    "from": "Miletus",
    "to": "Priene",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "miletus-iasus-1",
    "from": "Miletus",
    "to": "Iasus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "miletus-samos-2",
    "from": "Miletus",
    "to": "Samos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mycenae-cleonae-0",
    "from": "Mycenae",
    "to": "Cleonae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mycenae-epidaurus-1",
    "from": "Mycenae",
    "to": "Epidaurus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mycenae-argos-2",
    "from": "Mycenae",
    "to": "Argos",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mycenae-nemea-3",
    "from": "Mycenae",
    "to": "Nemea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mytilene-antandrus-0",
    "from": "Mytilene",
    "to": "Antandrus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mytilene-arginusae-1",
    "from": "Mytilene",
    "to": "Arginusae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "mytilene-methymna-2",
    "from": "Mytilene",
    "to": "Methymna",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naupactus-aetolia-0",
    "from": "Naupactus",
    "to": "Aetolia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naupactus-aegitium-1",
    "from": "Naupactus",
    "to": "Aegitium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naupactus-eupalium-2",
    "from": "Naupactus",
    "to": "Eupalium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naupactus-panormus-3",
    "from": "Naupactus",
    "to": "Panormus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naupactus-patrae-4",
    "from": "Naupactus",
    "to": "Patrae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naupactus-oeniadae-5",
    "from": "Naupactus",
    "to": "Oeniadae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naxos-mikonos-0",
    "from": "Naxos",
    "to": "Mikonos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naxos-icaros-1",
    "from": "Naxos",
    "to": "Icaros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naxos-amorgos-2",
    "from": "Naxos",
    "to": "Amorgos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naxos-ios-3",
    "from": "Naxos",
    "to": "Ios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naxos-paros-4",
    "from": "Naxos",
    "to": "Paros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "naxos-delos-5",
    "from": "Naxos",
    "to": "Delos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "nemea-philius-0",
    "from": "Nemea",
    "to": "Philius",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "nemea-cleonae-1",
    "from": "Nemea",
    "to": "Cleonae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "nemea-mycenae-2",
    "from": "Nemea",
    "to": "Mycenae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oeniadae-astacus-0",
    "from": "Oeniadae",
    "to": "Astacus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oeniadae-stratus-1",
    "from": "Oeniadae",
    "to": "Stratus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oeniadae-naupactus-2",
    "from": "Oeniadae",
    "to": "Naupactus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oeniadae-cephallenia-3",
    "from": "Oeniadae",
    "to": "Cephallenia",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oeta-dolopia-0",
    "from": "Oeta",
    "to": "Dolopia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oeta-amphisa-1",
    "from": "Oeta",
    "to": "Amphisa",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oeta-aetolia-2",
    "from": "Oeta",
    "to": "Aetolia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olizon-magnesia-0",
    "from": "Olizon",
    "to": "Magnesia",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olizon-sporades-1",
    "from": "Olizon",
    "to": "Sporades",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olizon-histiaea-2",
    "from": "Olizon",
    "to": "Histiaea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olizon-pteleum-3",
    "from": "Olizon",
    "to": "Pteleum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olpae-anactorium-0",
    "from": "Olpae",
    "to": "Anactorium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olpae-idomene-1",
    "from": "Olpae",
    "to": "Idomene",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olpae-amphilochia-2",
    "from": "Olpae",
    "to": "Amphilochia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olpae-stratus-3",
    "from": "Olpae",
    "to": "Stratus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olympia-elis-0",
    "from": "Olympia",
    "to": "Elis",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olympia-methydrum-1",
    "from": "Olympia",
    "to": "Methydrum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olympia-lepreum-2",
    "from": "Olympia",
    "to": "Lepreum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olympia-pheia-3",
    "from": "Olympia",
    "to": "Pheia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olynthus-potidaea-0",
    "from": "Olynthus",
    "to": "Potidaea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olynthus-pela-1",
    "from": "Olynthus",
    "to": "Pela",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olynthus-stagirus-2",
    "from": "Olynthus",
    "to": "Stagirus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olynthus-dium-3",
    "from": "Olynthus",
    "to": "Dium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "olynthus-torone-4",
    "from": "Olynthus",
    "to": "Torone",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "orchomenus-philius-0",
    "from": "Orchomenus",
    "to": "Philius",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "orchomenus-oronae-1",
    "from": "Orchomenus",
    "to": "Oronae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "orchomenus-mantinea-2",
    "from": "Orchomenus",
    "to": "Mantinea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "orchomenus-methydrum-3",
    "from": "Orchomenus",
    "to": "Methydrum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oronae-orchomenus-0",
    "from": "Oronae",
    "to": "Orchomenus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oronae-argos-1",
    "from": "Oronae",
    "to": "Argos",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oronae-mantinea-2",
    "from": "Oronae",
    "to": "Mantinea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oropus-tanagra-0",
    "from": "Oropus",
    "to": "Tanagra",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oropus-delium-1",
    "from": "Oropus",
    "to": "Delium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oropus-chalcis-2",
    "from": "Oropus",
    "to": "Chalcis",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oropus-eretria-3",
    "from": "Oropus",
    "to": "Eretria",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oropus-marathon-4",
    "from": "Oropus",
    "to": "Marathon",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "oropus-decelea-5",
    "from": "Oropus",
    "to": "Decelea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panactum-platea-0",
    "from": "Panactum",
    "to": "Platea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panactum-tanagra-1",
    "from": "Panactum",
    "to": "Tanagra",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panactum-athens-2",
    "from": "Panactum",
    "to": "ATHENS",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panactum-megara-3",
    "from": "Panactum",
    "to": "Megara",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panactum-pegae-4",
    "from": "Panactum",
    "to": "Pegae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panormus-naupactus-0",
    "from": "Panormus",
    "to": "Naupactus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panormus-erineus-1",
    "from": "Panormus",
    "to": "Erineus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panormus-sicily-lilybaeum-0",
    "from": "Panormus (Sicily)",
    "to": "Lilybaeum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panormus-sicily-himera-1",
    "from": "Panormus (Sicily)",
    "to": "Himera",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "panormus-sicily-segesta-2",
    "from": "Panormus (Sicily)",
    "to": "Segesta",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "paros-delos-0",
    "from": "Paros",
    "to": "Delos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "paros-naxos-1",
    "from": "Paros",
    "to": "Naxos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "paros-ios-2",
    "from": "Paros",
    "to": "Ios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "paros-sifnos-3",
    "from": "Paros",
    "to": "Sifnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "patmos-samos-0",
    "from": "Patmos",
    "to": "Samos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "patmos-leros-1",
    "from": "Patmos",
    "to": "Leros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "patmos-amorgos-2",
    "from": "Patmos",
    "to": "Amorgos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "patrae-naupactus-0",
    "from": "Patrae",
    "to": "Naupactus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "patrae-dyme-1",
    "from": "Patrae",
    "to": "Dyme",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pegae-siphae-0",
    "from": "Pegae",
    "to": "Siphae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pegae-panactum-1",
    "from": "Pegae",
    "to": "Panactum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pegae-megara-2",
    "from": "Pegae",
    "to": "Megara",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pegae-corinth-3",
    "from": "Pegae",
    "to": "Corinth",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pela-macedonia-0",
    "from": "Pela",
    "to": "Macedonia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pela-methone-1",
    "from": "Pela",
    "to": "Methone",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pela-amphipolis-2",
    "from": "Pela",
    "to": "Amphipolis",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pela-olynthus-3",
    "from": "Pela",
    "to": "Olynthus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "perinthus-cardia-0",
    "from": "Perinthus",
    "to": "Cardia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "perinthus-proconneus-1",
    "from": "Perinthus",
    "to": "Proconneus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "perinthus-byzantium-2",
    "from": "Perinthus",
    "to": "Byzantium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pharsalus-larisa-0",
    "from": "Pharsalus",
    "to": "Larisa",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pharsalus-dolopia-1",
    "from": "Pharsalus",
    "to": "Dolopia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pheia-cyllere-0",
    "from": "Pheia",
    "to": "Cyllere",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pheia-elis-1",
    "from": "Pheia",
    "to": "Elis",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pheia-olympia-2",
    "from": "Pheia",
    "to": "Olympia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pheia-lepreum-3",
    "from": "Pheia",
    "to": "Lepreum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "philius-sicyon-0",
    "from": "Philius",
    "to": "Sicyon",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "philius-nemea-1",
    "from": "Philius",
    "to": "Nemea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "philius-orchomenus-2",
    "from": "Philius",
    "to": "Orchomenus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "phocaea-cyme-0",
    "from": "Phocaea",
    "to": "Cyme",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "phocaea-smyrna-1",
    "from": "Phocaea",
    "to": "Smyrna",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "piraeus-athens-0",
    "from": "Piraeus",
    "to": "ATHENS",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "piraeus-sunium-1",
    "from": "Piraeus",
    "to": "Sunium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "piraeus-salamis-2",
    "from": "Piraeus",
    "to": "Salamis",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "piraeus-aegina-3",
    "from": "Piraeus",
    "to": "Aegina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "platea-thebes-0",
    "from": "Platea",
    "to": "Thebes",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "platea-panactum-1",
    "from": "Platea",
    "to": "Panactum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "platea-siphae-2",
    "from": "Platea",
    "to": "Siphae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "potidaea-methone-0",
    "from": "Potidaea",
    "to": "Methone",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "potidaea-olynthus-1",
    "from": "Potidaea",
    "to": "Olynthus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "potidaea-scione-2",
    "from": "Potidaea",
    "to": "Scione",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "potidaea-pydna-3",
    "from": "Potidaea",
    "to": "Pydna",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "prasiae-thyrea-0",
    "from": "Prasiae",
    "to": "Thyrea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "prasiae-hermione-1",
    "from": "Prasiae",
    "to": "Hermione",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "prasiae-epidaurus-limera-2",
    "from": "Prasiae",
    "to": "Epidaurus Limera",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "prasiae-gythium-3",
    "from": "Prasiae",
    "to": "Gythium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "prasiae-sparta-4",
    "from": "Prasiae",
    "to": "SPARTA",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "priene-pygela-0",
    "from": "Priene",
    "to": "Pygela",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "priene-miletus-1",
    "from": "Priene",
    "to": "Miletus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "priene-samos-2",
    "from": "Priene",
    "to": "Samos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "proconneus-perinthus-0",
    "from": "Proconneus",
    "to": "Perinthus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "proconneus-byzantium-1",
    "from": "Proconneus",
    "to": "Byzantium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "proconneus-cyzicus-2",
    "from": "Proconneus",
    "to": "Cyzicus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "proconneus-lampsacus-3",
    "from": "Proconneus",
    "to": "Lampsacus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "psara-skiros-0",
    "from": "Psara",
    "to": "Skiros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "psara-methymna-1",
    "from": "Psara",
    "to": "Methymna",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "psara-chios-2",
    "from": "Psara",
    "to": "Chios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pteleum-olizon-0",
    "from": "Pteleum",
    "to": "Olizon",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pteleum-thermopylae-1",
    "from": "Pteleum",
    "to": "Thermopylae",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pteleum-heraclea-2",
    "from": "Pteleum",
    "to": "Heraclea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pydna-methone-0",
    "from": "Pydna",
    "to": "Methone",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pydna-magnesia-1",
    "from": "Pydna",
    "to": "Magnesia",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pydna-potidaea-2",
    "from": "Pydna",
    "to": "Potidaea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pygela-ephesus-0",
    "from": "Pygela",
    "to": "Ephesus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pygela-priene-1",
    "from": "Pygela",
    "to": "Priene",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pygela-samos-2",
    "from": "Pygela",
    "to": "Samos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pylos-zacynthus-0",
    "from": "Pylos",
    "to": "Zacynthus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pylos-asine-1",
    "from": "Pylos",
    "to": "Asine",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pylos-lepreum-2",
    "from": "Pylos",
    "to": "Lepreum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "pylos-belmina-3",
    "from": "Pylos",
    "to": "Belmina",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "rhegium-messina-0",
    "from": "Rhegium",
    "to": "Messina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "rhegium-liparian-is-1",
    "from": "Rhegium",
    "to": "Liparian Is.",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "rhegium-locri-2",
    "from": "Rhegium",
    "to": "Locri",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "salamis-piraeus-0",
    "from": "Salamis",
    "to": "Piraeus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "salamis-aegina-1",
    "from": "Salamis",
    "to": "Aegina",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samos-teos-0",
    "from": "Samos",
    "to": "Teos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samos-ephesus-1",
    "from": "Samos",
    "to": "Ephesus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samos-pygela-2",
    "from": "Samos",
    "to": "Pygela",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samos-priene-3",
    "from": "Samos",
    "to": "Priene",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samos-miletus-4",
    "from": "Samos",
    "to": "Miletus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samos-leros-5",
    "from": "Samos",
    "to": "Leros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samos-patmos-6",
    "from": "Samos",
    "to": "Patmos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samos-icaros-7",
    "from": "Samos",
    "to": "Icaros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samothraki-thasos-0",
    "from": "Samothraki",
    "to": "Thasos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samothraki-limnos-1",
    "from": "Samothraki",
    "to": "Limnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samothraki-imbros-2",
    "from": "Samothraki",
    "to": "Imbros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "samothraki-maraneia-3",
    "from": "Samothraki",
    "to": "Maraneia",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sardis-smyrna-0",
    "from": "Sardis",
    "to": "Smyrna",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "scione-potidaea-0",
    "from": "Scione",
    "to": "Potidaea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "scione-torone-1",
    "from": "Scione",
    "to": "Torone",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "scione-sporades-2",
    "from": "Scione",
    "to": "Sporades",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "segesta-lilybaeum-0",
    "from": "Segesta",
    "to": "Lilybaeum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "segesta-panormus-sicily-1",
    "from": "Segesta",
    "to": "Panormus (Sicily)",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "segesta-enna-2",
    "from": "Segesta",
    "to": "Enna",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "segesta-acragas-3",
    "from": "Segesta",
    "to": "Acragas",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "selinus-lilybaeum-0",
    "from": "Selinus",
    "to": "Lilybaeum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "selinus-segesta-1",
    "from": "Selinus",
    "to": "Segesta",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "selinus-acragas-2",
    "from": "Selinus",
    "to": "Acragas",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "serifos-kithnos-0",
    "from": "Serifos",
    "to": "Kithnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "serifos-sifnos-1",
    "from": "Serifos",
    "to": "Sifnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "serifos-melos-2",
    "from": "Serifos",
    "to": "Melos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sicyon-erineus-0",
    "from": "Sicyon",
    "to": "Erineus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sicyon-corinth-1",
    "from": "Sicyon",
    "to": "Corinth",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sicyon-philius-2",
    "from": "Sicyon",
    "to": "Philius",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sifnos-serifos-0",
    "from": "Sifnos",
    "to": "Serifos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sifnos-siros-1",
    "from": "Sifnos",
    "to": "Siros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sifnos-paros-2",
    "from": "Sifnos",
    "to": "Paros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sifnos-melos-3",
    "from": "Sifnos",
    "to": "Melos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sigeum-abydos-0",
    "from": "Sigeum",
    "to": "Abydos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sigeum-imbros-1",
    "from": "Sigeum",
    "to": "Imbros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sigeum-tenedos-2",
    "from": "Sigeum",
    "to": "Tenedos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sigeum-antandrus-3",
    "from": "Sigeum",
    "to": "Antandrus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siphae-eupalium-0",
    "from": "Siphae",
    "to": "Eupalium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siphae-charonea-1",
    "from": "Siphae",
    "to": "Charonea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siphae-platea-2",
    "from": "Siphae",
    "to": "Platea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siphae-pegae-3",
    "from": "Siphae",
    "to": "Pegae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siros-andros-0",
    "from": "Siros",
    "to": "Andros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siros-tinos-1",
    "from": "Siros",
    "to": "Tinos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siros-delos-2",
    "from": "Siros",
    "to": "Delos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siros-sifnos-3",
    "from": "Siros",
    "to": "Sifnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siros-kithnos-4",
    "from": "Siros",
    "to": "Kithnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "siros-kea-5",
    "from": "Siros",
    "to": "Kea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "skiros-sporades-0",
    "from": "Skiros",
    "to": "Sporades",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "skiros-limnos-1",
    "from": "Skiros",
    "to": "Limnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "skiros-psara-2",
    "from": "Skiros",
    "to": "Psara",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "smyrna-phocaea-0",
    "from": "Smyrna",
    "to": "Phocaea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "smyrna-sardis-1",
    "from": "Smyrna",
    "to": "Sardis",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "smyrna-colophon-2",
    "from": "Smyrna",
    "to": "Colophon",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "smyrna-clazomenae-3",
    "from": "Smyrna",
    "to": "Clazomenae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sollum-anactorium-0",
    "from": "Sollum",
    "to": "Anactorium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sollum-stratus-1",
    "from": "Sollum",
    "to": "Stratus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sollum-astacus-2",
    "from": "Sollum",
    "to": "Astacus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sparta-tegea-0",
    "from": "SPARTA",
    "to": "Tegea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sparta-caryae-1",
    "from": "SPARTA",
    "to": "Caryae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sparta-prasiae-2",
    "from": "SPARTA",
    "to": "Prasiae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sparta-gythium-3",
    "from": "SPARTA",
    "to": "Gythium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sparta-corone-4",
    "from": "SPARTA",
    "to": "Corone",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sparta-belmina-5",
    "from": "SPARTA",
    "to": "Belmina",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sporades-olizon-0",
    "from": "Sporades",
    "to": "Olizon",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sporades-skiros-1",
    "from": "Sporades",
    "to": "Skiros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sporades-scione-2",
    "from": "Sporades",
    "to": "Scione",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stagirus-amphipolis-0",
    "from": "Stagirus",
    "to": "Amphipolis",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stagirus-dium-1",
    "from": "Stagirus",
    "to": "Dium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stagirus-olynthus-2",
    "from": "Stagirus",
    "to": "Olynthus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stratus-astacus-0",
    "from": "Stratus",
    "to": "Astacus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stratus-sollum-1",
    "from": "Stratus",
    "to": "Sollum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stratus-anactorium-2",
    "from": "Stratus",
    "to": "Anactorium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stratus-olpae-3",
    "from": "Stratus",
    "to": "Olpae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stratus-aetolia-4",
    "from": "Stratus",
    "to": "Aetolia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "stratus-oeniadae-5",
    "from": "Stratus",
    "to": "Oeniadae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sunium-marathon-0",
    "from": "Sunium",
    "to": "Marathon",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sunium-kea-1",
    "from": "Sunium",
    "to": "Kea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sunium-piraeus-2",
    "from": "Sunium",
    "to": "Piraeus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sybota-epidamnos-0",
    "from": "Sybota",
    "to": "Epidamnos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sybota-corcyra-1",
    "from": "Sybota",
    "to": "Corcyra",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sybota-ambracia-2",
    "from": "Sybota",
    "to": "Ambracia",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "sybota-anactorium-3",
    "from": "Sybota",
    "to": "Anactorium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syme-triopium-0",
    "from": "Syme",
    "to": "Triopium",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syme-cnidus-1",
    "from": "Syme",
    "to": "Cnidus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syme-loryma-2",
    "from": "Syme",
    "to": "Loryma",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syme-lindus-3",
    "from": "Syme",
    "to": "Lindus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syme-camirus-4",
    "from": "Syme",
    "to": "Camirus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syme-chalce-5",
    "from": "Syme",
    "to": "Chalce",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syracuse-leontini-0",
    "from": "Syracuse",
    "to": "Leontini",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syracuse-catana-1",
    "from": "Syracuse",
    "to": "Catana",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syracuse-helorus-2",
    "from": "Syracuse",
    "to": "Helorus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "syracuse-cape-taenarum-3",
    "from": "Syracuse",
    "to": "Cape Taenarum",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false,
    "label": "Cape Taenarum passage",
    "requirement": {
      "option": "capeTaenarumSyracuse"
    }
  },
  {
    "id": "tanagra-thebes-0",
    "from": "Tanagra",
    "to": "Thebes",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tanagra-delium-1",
    "from": "Tanagra",
    "to": "Delium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tanagra-oropus-2",
    "from": "Tanagra",
    "to": "Oropus",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tanagra-panactum-3",
    "from": "Tanagra",
    "to": "Panactum",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "taras-locri-0",
    "from": "Taras",
    "to": "Locri",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "taras-corcyra-1",
    "from": "Taras",
    "to": "Corcyra",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tegea-mantinea-0",
    "from": "Tegea",
    "to": "Mantinea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tegea-sparta-1",
    "from": "Tegea",
    "to": "SPARTA",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "teichum-cephallenia-0",
    "from": "Teichum",
    "to": "Cephallenia",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "teichum-cyllere-1",
    "from": "Teichum",
    "to": "Cyllere",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "teichum-dyme-2",
    "from": "Teichum",
    "to": "Dyme",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tenedos-imbros-0",
    "from": "Tenedos",
    "to": "Imbros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tenedos-limnos-1",
    "from": "Tenedos",
    "to": "Limnos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tenedos-methymna-2",
    "from": "Tenedos",
    "to": "Methymna",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tenedos-sigeum-3",
    "from": "Tenedos",
    "to": "Sigeum",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "teos-erythrae-0",
    "from": "Teos",
    "to": "Erythrae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "teos-colophon-1",
    "from": "Teos",
    "to": "Colophon",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "teos-ephesus-2",
    "from": "Teos",
    "to": "Ephesus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "teos-samos-3",
    "from": "Teos",
    "to": "Samos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "teos-chios-4",
    "from": "Teos",
    "to": "Chios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thasos-amphipolis-0",
    "from": "Thasos",
    "to": "Amphipolis",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thasos-abdera-1",
    "from": "Thasos",
    "to": "Abdera",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thasos-samothraki-2",
    "from": "Thasos",
    "to": "Samothraki",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thebes-charonea-0",
    "from": "Thebes",
    "to": "Charonea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thebes-delium-1",
    "from": "Thebes",
    "to": "Delium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thebes-tanagra-2",
    "from": "Thebes",
    "to": "Tanagra",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thebes-platea-3",
    "from": "Thebes",
    "to": "Platea",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thera-ios-0",
    "from": "Thera",
    "to": "Ios",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thera-amorgos-1",
    "from": "Thera",
    "to": "Amorgos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thermopylae-heraclea-0",
    "from": "Thermopylae",
    "to": "Heraclea",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thermopylae-pteleum-1",
    "from": "Thermopylae",
    "to": "Pteleum",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thermopylae-histiaea-2",
    "from": "Thermopylae",
    "to": "Histiaea",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thermopylae-atlante-3",
    "from": "Thermopylae",
    "to": "Atlante",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thermopylae-cytinium-4",
    "from": "Thermopylae",
    "to": "Cytinium",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thyrea-hermione-0",
    "from": "Thyrea",
    "to": "Hermione",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thyrea-prasiae-1",
    "from": "Thyrea",
    "to": "Prasiae",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thyrea-caryae-2",
    "from": "Thyrea",
    "to": "Caryae",
    "modes": [
      "land"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thyrea-argos-3",
    "from": "Thyrea",
    "to": "Argos",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thyssus-dium-0",
    "from": "Thyssus",
    "to": "Dium",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "thyssus-torone-1",
    "from": "Thyssus",
    "to": "Torone",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tinos-andros-0",
    "from": "Tinos",
    "to": "Andros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tinos-mikonos-1",
    "from": "Tinos",
    "to": "Mikonos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "tinos-siros-2",
    "from": "Tinos",
    "to": "Siros",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "torone-olynthus-0",
    "from": "Torone",
    "to": "Olynthus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "torone-scione-1",
    "from": "Torone",
    "to": "Scione",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "torone-thyssus-2",
    "from": "Torone",
    "to": "Thyssus",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "triopium-cnidus-0",
    "from": "Triopium",
    "to": "Cnidus",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "triopium-syme-1",
    "from": "Triopium",
    "to": "Syme",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "triopium-chalce-2",
    "from": "Triopium",
    "to": "Chalce",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "triopium-kos-3",
    "from": "Triopium",
    "to": "Kos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "troezen-cape-seyllaeum-0",
    "from": "Troezen",
    "to": "Cape Seyllaeum",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "troezen-idhra-1",
    "from": "Troezen",
    "to": "Idhra",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "troezen-hermione-2",
    "from": "Troezen",
    "to": "Hermione",
    "modes": [
      "land",
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "zacynthus-cephallenia-0",
    "from": "Zacynthus",
    "to": "Cephallenia",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  },
  {
    "id": "zacynthus-pylos-1",
    "from": "Zacynthus",
    "to": "Pylos",
    "modes": [
      "naval"
    ],
    "cost": 1,
    "bidirectional": false
  }
] satisfies Link[]

export const defaultOptions: MovementOptions = {
  activeSide: 'athens',
  movementProfile: 'leader',
  allegiances: {
    argos: 'neutral',
    syracuse: 'neutral',
  },
  controls: {
    corinthianIsthmus: 'sparta',
    naupactus: 'athens',
    byzantium: 'athens',
    amphipolis: 'athens',
  },
  useCapeTaenarumSyracuse: true,
  excludedLocationIds: [],
}
