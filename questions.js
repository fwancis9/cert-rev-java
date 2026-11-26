'use strict';

const questions = [
  {
    "number": 1,
    "source": 1,
    "sourceNumber": 1,
    "question": [
      {
        "source": 1,
        "page": 2,
        "start": 0.107045,
        "end": 0.625682,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 2,
        "start": 0.625682,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 3,
        "start": 0.0,
        "end": 0.13553,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 2,
    "source": 1,
    "sourceNumber": 2,
    "question": [
      {
        "source": 1,
        "page": 3,
        "start": 0.13553,
        "end": 0.432954,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 3,
        "start": 0.432954,
        "end": 0.53356,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 3,
    "source": 1,
    "sourceNumber": 3,
    "question": [
      {
        "source": 1,
        "page": 3,
        "start": 0.53356,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 4,
        "start": 0.0,
        "end": 0.382197,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 4,
        "start": 0.382197,
        "end": 0.786439,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 4,
    "source": 1,
    "sourceNumber": 4,
    "question": [
      {
        "source": 1,
        "page": 4,
        "start": 0.786439,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 5,
        "start": 0.0,
        "end": 0.632197,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 5,
        "start": 0.632197,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 6,
        "start": 0.0,
        "end": 0.514469,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 5,
    "source": 1,
    "sourceNumber": 5,
    "question": [
      {
        "source": 1,
        "page": 6,
        "start": 0.514469,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 7,
        "start": 0.0,
        "end": 0.11053,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 7,
        "start": 0.11053,
        "end": 0.211136,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 6,
    "source": 1,
    "sourceNumber": 6,
    "question": [
      {
        "source": 1,
        "page": 7,
        "start": 0.211136,
        "end": 0.881591,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 7,
        "start": 0.881591,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 8,
        "start": 0.0,
        "end": 0.569318,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 7,
    "source": 1,
    "sourceNumber": 7,
    "question": [
      {
        "source": 1,
        "page": 8,
        "start": 0.569318,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 9,
        "start": 0.0,
        "end": 0.602803,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 9,
        "start": 0.602803,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 10,
        "start": 0.0,
        "end": 0.702803,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 8,
    "source": 1,
    "sourceNumber": 8,
    "question": [
      {
        "source": 1,
        "page": 10,
        "start": 0.702803,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 11,
        "start": 0.0,
        "end": 0.640985,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 11,
        "start": 0.640985,
        "end": 0.881439,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 9,
    "source": 1,
    "sourceNumber": 9,
    "question": [
      {
        "source": 1,
        "page": 11,
        "start": 0.881439,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 12,
        "start": 0.0,
        "end": 0.453712,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 12,
        "start": 0.453712,
        "end": 0.802803,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 10,
    "source": 1,
    "sourceNumber": 10,
    "question": [
      {
        "source": 1,
        "page": 12,
        "start": 0.802803,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 13,
        "start": 0.0,
        "end": 0.854621,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 13,
        "start": 0.854621,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 14,
        "start": 0.0,
        "end": 0.593257,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 11,
    "source": 1,
    "sourceNumber": 11,
    "question": [
      {
        "source": 1,
        "page": 14,
        "start": 0.593257,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 15,
        "start": 0.0,
        "end": 0.206136,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 15,
        "start": 0.206136,
        "end": 0.517348,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 12,
    "source": 1,
    "sourceNumber": 12,
    "question": [
      {
        "source": 1,
        "page": 15,
        "start": 0.517348,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 16,
        "start": 0.0,
        "end": 0.0925,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 16,
        "start": 0.0925,
        "end": 0.461439,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 13,
    "source": 1,
    "sourceNumber": 13,
    "question": [
      {
        "source": 1,
        "page": 16,
        "start": 0.461439,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 17,
        "start": 0.0,
        "end": 0.487348,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 17,
        "start": 0.487348,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 18,
        "start": 0.0,
        "end": 0.164015,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 14,
    "source": 1,
    "sourceNumber": 14,
    "question": [
      {
        "source": 1,
        "page": 18,
        "start": 0.164015,
        "end": 0.727954,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 18,
        "start": 0.727954,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 19,
        "start": 0.0,
        "end": 0.414318,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 15,
    "source": 1,
    "sourceNumber": 15,
    "question": [
      {
        "source": 1,
        "page": 19,
        "start": 0.414318,
        "end": 0.820227,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 19,
        "start": 0.820227,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 20,
        "start": 0.0,
        "end": 0.399318,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 16,
    "source": 1,
    "sourceNumber": 16,
    "question": [
      {
        "source": 1,
        "page": 20,
        "start": 0.399318,
        "end": 0.716742,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 20,
        "start": 0.716742,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 21,
        "start": 0.0,
        "end": 0.134924,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 17,
    "source": 1,
    "sourceNumber": 17,
    "question": [
      {
        "source": 1,
        "page": 21,
        "start": 0.134924,
        "end": 0.4975,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 21,
        "start": 0.4975,
        "end": 0.748409,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 18,
    "source": 1,
    "sourceNumber": 18,
    "question": [
      {
        "source": 1,
        "page": 21,
        "start": 0.748409,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 22,
        "start": 0.0,
        "end": 0.309318,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 22,
        "start": 0.309318,
        "end": 0.654621,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 19,
    "source": 1,
    "sourceNumber": 19,
    "question": [
      {
        "source": 1,
        "page": 22,
        "start": 0.654621,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 23,
        "start": 0.0,
        "end": 0.283712,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 23,
        "start": 0.283712,
        "end": 0.603409,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 20,
    "source": 1,
    "sourceNumber": 20,
    "question": [
      {
        "source": 1,
        "page": 23,
        "start": 0.603409,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 24,
        "start": 0.0,
        "end": 0.300833,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 24,
        "start": 0.300833,
        "end": 0.637651,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 21,
    "source": 1,
    "sourceNumber": 21,
    "question": [
      {
        "source": 1,
        "page": 24,
        "start": 0.637651,
        "end": 0.852045,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 24,
        "start": 0.852045,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 25,
        "start": 0.0,
        "end": 0.106439,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 22,
    "source": 1,
    "sourceNumber": 22,
    "question": [
      {
        "source": 1,
        "page": 25,
        "start": 0.106439,
        "end": 0.32947,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 25,
        "start": 0.32947,
        "end": 0.430076,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 23,
    "source": 1,
    "sourceNumber": 23,
    "question": [
      {
        "source": 1,
        "page": 25,
        "start": 0.430076,
        "end": 0.871136,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 25,
        "start": 0.871136,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 26,
        "start": 0.0,
        "end": 0.364773,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 24,
    "source": 1,
    "sourceNumber": 24,
    "question": [
      {
        "source": 1,
        "page": 26,
        "start": 0.364773,
        "end": 0.549166,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 26,
        "start": 0.549166,
        "end": 0.663712,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 25,
    "source": 1,
    "sourceNumber": 25,
    "question": [
      {
        "source": 1,
        "page": 26,
        "start": 0.663712,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 27,
        "start": 0.0,
        "end": 0.261894,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 27,
        "start": 0.261894,
        "end": 0.545833,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 26,
    "source": 1,
    "sourceNumber": 26,
    "question": [
      {
        "source": 1,
        "page": 27,
        "start": 0.545833,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 28,
        "start": 0.0,
        "end": 0.511894,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 28,
        "start": 0.511894,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 29,
        "start": 0.0,
        "end": 0.597954,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 27,
    "source": 1,
    "sourceNumber": 27,
    "question": [
      {
        "source": 1,
        "page": 29,
        "start": 0.597954,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 30,
        "start": 0.0,
        "end": 0.642651,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 30,
        "start": 0.642651,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 31,
        "start": 0.0,
        "end": 0.742651,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 28,
    "source": 1,
    "sourceNumber": 28,
    "question": [
      {
        "source": 1,
        "page": 31,
        "start": 0.742651,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 32,
        "start": 0.0,
        "end": 0.580075,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 32,
        "start": 0.580075,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 33,
        "start": 0.0,
        "end": 0.680075,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 29,
    "source": 1,
    "sourceNumber": 29,
    "question": [
      {
        "source": 1,
        "page": 33,
        "start": 0.680075,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 34,
        "start": 0.0,
        "end": 0.583863,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 34,
        "start": 0.583863,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 35,
        "start": 0.0,
        "end": 0.669924,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 30,
    "source": 1,
    "sourceNumber": 30,
    "question": [
      {
        "source": 1,
        "page": 35,
        "start": 0.669924,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 36,
        "start": 0.0,
        "end": 0.261894,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 36,
        "start": 0.261894,
        "end": 0.559772,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 31,
    "source": 1,
    "sourceNumber": 31,
    "question": [
      {
        "source": 1,
        "page": 36,
        "start": 0.559772,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 37,
        "start": 0.0,
        "end": 0.314015,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 37,
        "start": 0.314015,
        "end": 0.664015,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 32,
    "source": 1,
    "sourceNumber": 32,
    "question": [
      {
        "source": 1,
        "page": 37,
        "start": 0.664015,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 38,
        "start": 0.0,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 39,
        "start": 0.0,
        "end": 0.630378,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 39,
        "start": 0.630378,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 40,
        "start": 0.0,
        "end": 0.730378,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 33,
    "source": 1,
    "sourceNumber": 33,
    "question": [
      {
        "source": 1,
        "page": 40,
        "start": 0.730378,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 41,
        "start": 0.0,
        "end": 0.444469,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 41,
        "start": 0.444469,
        "end": 0.895833,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 34,
    "source": 1,
    "sourceNumber": 34,
    "question": [
      {
        "source": 1,
        "page": 41,
        "start": 0.895833,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 42,
        "start": 0.0,
        "end": 0.607651,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 42,
        "start": 0.607651,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 43,
        "start": 0.0,
        "end": 0.0925,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 35,
    "source": 1,
    "sourceNumber": 35,
    "question": [
      {
        "source": 1,
        "page": 43,
        "start": 0.0925,
        "end": 0.573106,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 43,
        "start": 0.573106,
        "end": 0.849318,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 36,
    "source": 1,
    "sourceNumber": 36,
    "question": [
      {
        "source": 1,
        "page": 43,
        "start": 0.849318,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 44,
        "start": 0.0,
        "end": 0.567197,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 44,
        "start": 0.567197,
        "end": 0.823409,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 37,
    "source": 1,
    "sourceNumber": 37,
    "question": [
      {
        "source": 1,
        "page": 44,
        "start": 0.823409,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 45,
        "start": 0.0,
        "end": 0.328863,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 45,
        "start": 0.328863,
        "end": 0.580379,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 38,
    "source": 1,
    "sourceNumber": 38,
    "question": [
      {
        "source": 1,
        "page": 45,
        "start": 0.580379,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 46,
        "start": 0.0,
        "end": 0.427651,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 46,
        "start": 0.427651,
        "end": 0.905227,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 39,
    "source": 1,
    "sourceNumber": 39,
    "question": [
      {
        "source": 1,
        "page": 46,
        "start": 0.905227,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 47,
        "start": 0.0,
        "end": 0.8625,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 47,
        "start": 0.8625,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 48,
        "start": 0.0,
        "end": 0.749318,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 40,
    "source": 1,
    "sourceNumber": 40,
    "question": [
      {
        "source": 1,
        "page": 48,
        "start": 0.749318,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 49,
        "start": 0.0,
        "end": 0.365379,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 49,
        "start": 0.365379,
        "end": 0.465985,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 41,
    "source": 1,
    "sourceNumber": 41,
    "question": [
      {
        "source": 1,
        "page": 49,
        "start": 0.465985,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 50,
        "start": 0.0,
        "end": 0.720227,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 50,
        "start": 0.720227,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 51,
        "start": 0.0,
        "end": 0.806288,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 42,
    "source": 1,
    "sourceNumber": 42,
    "question": [
      {
        "source": 1,
        "page": 51,
        "start": 0.806288,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 52,
        "start": 0.0,
        "end": 0.687197,
        "ratio": 0.772727
      }
    ],
    "answer": [
      {
        "source": 1,
        "page": 52,
        "start": 0.687197,
        "end": 1.0,
        "ratio": 0.772727
      },
      {
        "source": 1,
        "page": 53,
        "start": 0.0,
        "end": 1.0,
        "ratio": 0.772727
      }
    ]
  },
  {
    "number": 43,
    "source": 2,
    "sourceNumber": 1,
    "question": [
      {
        "source": 2,
        "page": 2,
        "start": 0.10096,
        "end": 0.493882,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 2,
        "start": 0.493882,
        "end": 0.588514,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 44,
    "source": 2,
    "sourceNumber": 2,
    "question": [
      {
        "source": 2,
        "page": 2,
        "start": 0.588514,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 3,
        "start": 0.0,
        "end": 0.446566,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 3,
        "start": 0.446566,
        "end": 0.541198,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 45,
    "source": 2,
    "sourceNumber": 3,
    "question": [
      {
        "source": 2,
        "page": 3,
        "start": 0.541198,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 4,
        "start": 0.0,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 5,
        "start": 0.0,
        "end": 0.074167,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 5,
        "start": 0.074167,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 6,
        "start": 0.0,
        "end": 0.113502,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 46,
    "source": 2,
    "sourceNumber": 4,
    "question": [
      {
        "source": 2,
        "page": 6,
        "start": 0.113502,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 7,
        "start": 0.0,
        "end": 0.205711,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 7,
        "start": 0.205711,
        "end": 0.431887,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 47,
    "source": 2,
    "sourceNumber": 5,
    "question": [
      {
        "source": 2,
        "page": 7,
        "start": 0.431887,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 8,
        "start": 0.0,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 9,
        "start": 0.0,
        "end": 0.47735,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 9,
        "start": 0.47735,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 10,
        "start": 0.0,
        "end": 0.5583,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 48,
    "source": 2,
    "sourceNumber": 6,
    "question": [
      {
        "source": 2,
        "page": 10,
        "start": 0.5583,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 11,
        "start": 0.0,
        "end": 0.365331,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 11,
        "start": 0.365331,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 12,
        "start": 0.0,
        "end": 0.10039,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 49,
    "source": 2,
    "sourceNumber": 7,
    "question": [
      {
        "source": 2,
        "page": 12,
        "start": 0.10039,
        "end": 0.482195,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 12,
        "start": 0.482195,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 13,
        "start": 0.0,
        "end": 0.375877,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 50,
    "source": 2,
    "sourceNumber": 8,
    "question": [
      {
        "source": 2,
        "page": 13,
        "start": 0.375877,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 14,
        "start": 0.0,
        "end": 0.215545,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 14,
        "start": 0.215545,
        "end": 0.451554,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 51,
    "source": 2,
    "sourceNumber": 9,
    "question": [
      {
        "source": 2,
        "page": 14,
        "start": 0.451554,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 15,
        "start": 0.0,
        "end": 0.204286,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 15,
        "start": 0.204286,
        "end": 0.298918,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 52,
    "source": 2,
    "sourceNumber": 10,
    "question": [
      {
        "source": 2,
        "page": 15,
        "start": 0.298918,
        "end": 0.508704,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 15,
        "start": 0.508704,
        "end": 0.603336,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 53,
    "source": 2,
    "sourceNumber": 11,
    "question": [
      {
        "source": 2,
        "page": 15,
        "start": 0.603336,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 16,
        "start": 0.0,
        "end": 0.449131,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 16,
        "start": 0.449131,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 17,
        "start": 0.0,
        "end": 0.18134,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 54,
    "source": 2,
    "sourceNumber": 12,
    "question": [
      {
        "source": 2,
        "page": 17,
        "start": 0.18134,
        "end": 0.354785,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 17,
        "start": 0.354785,
        "end": 0.462528,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 55,
    "source": 2,
    "sourceNumber": 13,
    "question": [
      {
        "source": 2,
        "page": 17,
        "start": 0.462528,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 18,
        "start": 0.0,
        "end": 0.481768,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 18,
        "start": 0.481768,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 19,
        "start": 0.0,
        "end": 0.562718,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 56,
    "source": 2,
    "sourceNumber": 14,
    "question": [
      {
        "source": 2,
        "page": 19,
        "start": 0.562718,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 20,
        "start": 0.0,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 21,
        "start": 0.0,
        "end": 0.549464,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 21,
        "start": 0.549464,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 22,
        "start": 0.0,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 23,
        "start": 0.0,
        "end": 0.074167,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 57,
    "source": 2,
    "sourceNumber": 15,
    "question": [
      {
        "source": 2,
        "page": 23,
        "start": 0.074167,
        "end": 0.45868,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 23,
        "start": 0.45868,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 24,
        "start": 0.0,
        "end": 0.18134,
        "ratio": 0.706651
      }
    ]
  },
  {
    "number": 58,
    "source": 2,
    "sourceNumber": 16,
    "question": [
      {
        "source": 2,
        "page": 24,
        "start": 0.18134,
        "end": 0.517825,
        "ratio": 0.706651
      }
    ],
    "answer": [
      {
        "source": 2,
        "page": 24,
        "start": 0.517825,
        "end": 1.0,
        "ratio": 0.706651
      },
      {
        "source": 2,
        "page": 25,
        "start": 0.0,
        "end": 1.0,
        "ratio": 0.706651
      }
    ]
  }
];
