const FORMATIONS = {
    "4-3-3": [  
    { pos: "GK", x: 50, y: 10 },
    { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
    { pos: "CDM", x: 50, y: 45 }, { pos: "CM", x: 30, y: 60 }, { pos: "CM", x: 70, y: 60 },
    { pos: "LW", x: 12, y: 80 }, { pos: "ST", x: 50, y: 86 }, { pos: "RW", x: 88, y: 80 }
    ],
    "4-4-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "LM", x: 12, y: 55 }, { pos: "CM", x: 35, y: 50 }, { pos: "CM", x: 65, y: 50 }, { pos: "RM", x: 88, y: 55 },
      { pos: "ST", x: 35, y: 82 }, { pos: "ST", x: 65, y: 82 }
    ],
    "4-2-3-1": [
    { pos: "GK", x: 50, y: 10 },
    { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
    { pos: "CDM", x: 35, y: 45 }, { pos: "CDM", x: 65, y: 45 },
    { pos: "LM", x: 22, y: 68 }, { pos: "CAM", x: 50, y: 68 }, { pos: "RM", x: 78, y: 68 },
    { pos: "ST", x: 50, y: 86 }
    ],
    "3-5-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "CB", x: 25, y: 32 }, { pos: "CB", x: 50, y: 32 }, { pos: "CB", x: 75, y: 32 },
      { pos: "LM", x: 10, y: 58 }, { pos: "CM", x: 33, y: 58 }, { pos: "CM", x: 50, y: 58 }, { pos: "CM", x: 67, y: 58 }, { pos: "RM", x: 90, y: 58 },
      { pos: "ST", x: 35, y: 84 }, { pos: "ST", x: 65, y: 84 }
    ],
    "4-1-4-1": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "CDM", x: 50, y: 40 },
      { pos: "LM", x: 12, y: 62 }, { pos: "CM", x: 35, y: 60 }, { pos: "CM", x: 65, y: 60 }, { pos: "RM", x: 88, y: 62 },
      { pos: "ST", x: 50, y: 86 }
    ],
    "4-4-1-1": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "LM", x: 12, y: 55 }, { pos: "CM", x: 35, y: 52 }, { pos: "CM", x: 65, y: 52 }, { pos: "RM", x: 88, y: 55 },
      { pos: "CF", x: 50, y: 68 },
      { pos: "ST", x: 50, y: 88 }
    ],
    "5-3-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 28 }, { pos: "CB", x: 32, y: 30 }, { pos: "CB", x: 50, y: 30 }, { pos: "CB", x: 68, y: 30 }, { pos: "RB", x: 88, y: 28 },
      { pos: "CM", x: 25, y: 58 }, { pos: "CM", x: 50, y: 58 }, { pos: "CM", x: 75, y: 58 },
      { pos: "ST", x: 35, y: 86 }, { pos: "ST", x: 65, y: 86 }
    ],
    "3-4-3": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "CB", x: 22, y: 30 }, { pos: "CB", x: 50, y: 30 }, { pos: "CB", x: 78, y: 30 },
      { pos: "LM", x: 12, y: 58 }, { pos: "CM", x: 38, y: 55 }, { pos: "CM", x: 62, y: 55 }, { pos: "RM", x: 88, y: 58 },
      { pos: "LW", x: 20, y: 82 }, { pos: "ST", x: 50, y: 86 }, { pos: "RW", x: 80, y: 82 }
    ],
    "5-2-1-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 28 }, { pos: "CB", x: 32, y: 30 }, { pos: "CB", x: 50, y: 30 }, { pos: "CB", x: 68, y: 30 }, { pos: "RB", x: 88, y: 28 },
      { pos: "CM", x: 30, y: 58 }, { pos: "CM", x: 70, y: 58 },
      { pos: "CAM", x: 50, y: 70 },
      { pos: "ST", x: 35, y: 86 }, { pos: "ST", x: 65, y: 86 }
    ],
    "4-3-1-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "CM", x: 28, y: 52 }, { pos: "CM", x: 50, y: 48 }, { pos: "CM", x: 72, y: 52 },
      { pos: "CAM", x: 50, y: 68 },
      { pos: "ST", x: 35, y: 86 }, { pos: "ST", x: 65, y: 86 }
    ],
    "4-1-2-1-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "CDM", x: 50, y: 42 },
      { pos: "CM", x: 32, y: 58 }, { pos: "CM", x: 68, y: 58 },
      { pos: "CAM", x: 50, y: 70 },
      { pos: "ST", x: 35, y: 86 }, { pos: "ST", x: 65, y: 86 }
    ],
    "5-4-1": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 28 }, { pos: "CB", x: 32, y: 30 }, { pos: "CB", x: 50, y: 30 }, { pos: "CB", x: 68, y: 30 }, { pos: "RB", x: 88, y: 28 },
      { pos: "LM", x: 12, y: 58 }, { pos: "CM", x: 38, y: 58 }, { pos: "CM", x: 62, y: 58 }, { pos: "RM", x: 88, y: 58 },
      { pos: "ST", x: 50, y: 86 }
    ],
    "4-2-2-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "CDM", x: 32, y: 48 }, { pos: "CDM", x: 68, y: 48 },
      { pos: "CAM", x: 32, y: 68 }, { pos: "CAM", x: 68, y: 68 },
      { pos: "ST", x: 35, y: 86 }, { pos: "ST", x: 65, y: 86 }
    ],
    "4-3-2-1": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "CM", x: 28, y: 52 }, { pos: "CM", x: 50, y: 48 }, { pos: "CM", x: 72, y: 52 },
      { pos: "CAM", x: 35, y: 72 }, { pos: "CAM", x: 65, y: 72 },
      { pos: "ST", x: 50, y: 87 }
    ],
    "4-5-1": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "LM", x: 10, y: 55 }, { pos: "CM", x: 32, y: 55 }, { pos: "CM", x: 50, y: 55 }, { pos: "CM", x: 68, y: 55 }, { pos: "RM", x: 90, y: 55 },
      { pos: "ST", x: 50, y: 86 }
    ],
    "3-4-2-1": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "CB", x: 22, y: 30 }, { pos: "CB", x: 50, y: 30 }, { pos: "CB", x: 78, y: 30 },
      { pos: "LM", x: 12, y: 52 }, { pos: "CM", x: 38, y: 55 }, { pos: "CM", x: 62, y: 55 }, { pos: "RM", x: 88, y: 52 },
      { pos: "CAM", x: 30, y: 72 }, { pos: "CAM", x: 70, y: 72 },
      { pos: "ST", x: 50, y: 88 }
    ],
    "4-2-1-3": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "CDM", x: 35, y: 45 }, { pos: "CDM", x: 65, y: 45 },
      { pos: "CAM", x: 50, y: 62 },
      { pos: "LW", x: 22, y: 75 }, { pos: "ST", x: 50, y: 86 }, { pos: "RW", x: 78, y: 75 }
    ],
    "5-3-1-1": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 28 }, { pos: "CB", x: 32, y: 30 }, { pos: "CB", x: 50, y: 30 }, { pos: "CB", x: 68, y: 30 }, { pos: "RB", x: 88, y: 28 },
      { pos: "CM", x: 25, y: 58 }, { pos: "CM", x: 50, y: 50 }, { pos: "CM", x: 75, y: 58 },
      { pos: "CAM", x: 50, y: 68 },
      { pos: "ST", x: 50, y: 86 }
    ],
    "3-4-1-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "CB", x: 22, y: 30 }, { pos: "CB", x: 50, y: 30 }, { pos: "CB", x: 78, y: 30 },
      { pos: "LM", x: 12, y: 55 }, { pos: "CM", x: 38, y: 55 }, { pos: "CM", x: 62, y: 55 }, { pos: "RM", x: 88, y: 55 },
      { pos: "CAM", x: 50, y: 72 },
      { pos: "ST", x: 35, y: 86 }, { pos: "ST", x: 65, y: 86 }
    ],
    "4-1-3-2": [
      { pos: "GK", x: 50, y: 10 },
      { pos: "LB", x: 12, y: 25 }, { pos: "CB", x: 33, y: 20 }, { pos: "CB", x: 67, y: 20 }, { pos: "RB", x: 88, y: 25 },
      { pos: "CDM", x: 50, y: 40 },
      { pos: "CM", x: 25, y: 62 }, { pos: "CM", x: 50, y: 62 }, { pos: "CM", x: 75, y: 62 },
      { pos: "ST", x: 35, y: 86 }, { pos: "ST", x: 65, y: 86 }
    ]
  };