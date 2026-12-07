// Fichier généré par scripts/build-market-data.py — ne pas modifier à la main.
// Source : Inside Airbnb (CC BY 4.0), logements entiers actifs à Paris.

export type MarketCell = {
  price: number;
  occupancy: number;
  occupancyTop: number;
  sample: number;
  estimated?: boolean;
};

export const MARKET_PARIS = {
  "source": "Inside Airbnb",
  "sourceUrl": "https://insideairbnb.com/paris/",
  "license": "CC BY 4.0",
  "snapshot": "2026-12-02",
  "snapshots": [
    "2025-12-13",
    "2026-01-17",
    "2026-02-18",
    "2026-03-21",
    "2026-04-19",
    "2026-05-23",
    "2026-06-16",
    "2026-07-15",
    "2026-08-15",
    "2026-09-16",
    "2026-10-08",
    "2026-11-02",
    "2026-12-02"
  ],
  "previousSnapshot": "2025-11-12",
  "listings": 21293,
  "paris": {
    "0": {
      "price": 126,
      "occupancy": 0.427,
      "occupancyTop": 0.699,
      "sample": 5327
    },
    "1": {
      "price": 163,
      "occupancy": 0.312,
      "occupancyTop": 0.57,
      "sample": 9467
    },
    "2": {
      "price": 271,
      "occupancy": 0.37,
      "occupancyTop": 0.699,
      "sample": 4363
    },
    "3": {
      "price": 407,
      "occupancy": 0.342,
      "occupancyTop": 0.699,
      "sample": 2136
    }
  },
  "parisTrend": {
    "price": 0.404,
    "occupancy": 0.027
  },
  "capacity": {
    "0": {
      "1": 0.727,
      "2": 0.963,
      "3": 1.137,
      "4": 1.267
    },
    "1": {
      "1": 0.547,
      "2": 0.902,
      "3": 0.945,
      "4": 1.113,
      "5": 1.25,
      "6": 1.329
    },
    "2": {
      "2": 0.634,
      "3": 0.737,
      "4": 0.964,
      "5": 0.933,
      "6": 1.119,
      "7": 1.038,
      "8": 1.159
    },
    "3": {
      "4": 0.647,
      "5": 0.787,
      "6": 0.963,
      "7": 0.963,
      "8": 1.098,
      "9": 1.11,
      "10": 1.326
    }
  },
  "amenities": {
    "clim": {
      "occupancy": 1.08,
      "price": 1.12
    },
    "ascenseur": {
      "occupancy": 1,
      "price": 1.119
    },
    "balcon": {
      "occupancy": 1,
      "price": 1.12
    },
    "parking": {
      "occupancy": 1.08,
      "price": 1.055
    },
    "jardin": {
      "occupancy": 1.044,
      "price": 1.058
    },
    "vue": {
      "occupancy": 1,
      "price": 1.096
    }
  },
  "propertyKinds": {
    "loft": {
      "price": 1.047,
      "occupancy": 1.041,
      "sample": 101
    },
    "maison": {
      "price": 1,
      "occupancy": 1,
      "sample": 21
    }
  },
  "bathrooms": {
    "2": {
      "price": 1.285,
      "occupancy": 1.1,
      "sample": 1455
    }
  },
  "extraBedrooms": {
    "4": {
      "price": 1.266,
      "occupancy": 1.1,
      "sample": 400
    },
    "5": {
      "price": 1,
      "occupancy": 1,
      "sample": 19
    }
  },
  "seasonality": {
    "1": {
      "price": 0.912,
      "occupancy": 0.88
    },
    "2": {
      "price": 0.956,
      "occupancy": 0.891
    },
    "3": {
      "price": 1.001,
      "occupancy": 1.059
    },
    "4": {
      "price": 0.997,
      "occupancy": 0.968
    },
    "5": {
      "price": 1.056,
      "occupancy": 1.148
    },
    "6": {
      "price": 1.133,
      "occupancy": 1.098
    },
    "7": {
      "price": 0.941,
      "occupancy": 0.832
    },
    "8": {
      "price": 0.873,
      "occupancy": 0.95
    },
    "9": {
      "price": 1.166,
      "occupancy": 1.189
    },
    "10": {
      "price": 1.111,
      "occupancy": 1.066
    },
    "11": {
      "price": 0.919,
      "occupancy": 0.955
    },
    "12": {
      "price": 0.937,
      "occupancy": 0.965
    }
  },
  "arrondissements": {
    "1": {
      "priceIndex": 1.44,
      "priceTrend": 0.289,
      "sectors": {
        "nord": {
          "index": 0.926,
          "occupancyIndex": 1.0,
          "sample": 561
        },
        "sud": {
          "index": 1.024,
          "occupancyIndex": 1.0,
          "sample": 1864
        },
        "est": {
          "index": 0.909,
          "occupancyIndex": 1.0,
          "sample": 2063
        },
        "ouest": {
          "index": 1.072,
          "occupancyIndex": 1.0,
          "sample": 2855
        }
      },
      "buckets": {
        "0": {
          "price": 176,
          "occupancy": 0.485,
          "occupancyTop": 0.699,
          "sample": 202
        },
        "1": {
          "price": 241,
          "occupancy": 0.356,
          "occupancyTop": 0.597,
          "sample": 302
        },
        "2": {
          "price": 404,
          "occupancy": 0.455,
          "occupancyTop": 0.699,
          "sample": 176
        },
        "3": {
          "price": 536,
          "occupancy": 0.627,
          "occupancyTop": 0.699,
          "sample": 77
        }
      }
    },
    "2": {
      "priceIndex": 1.216,
      "priceTrend": 0.345,
      "sectors": {
        "nord": {
          "index": 0.949,
          "occupancyIndex": 1.0,
          "sample": 1677
        },
        "sud": {
          "index": 0.976,
          "occupancyIndex": 1.0,
          "sample": 3000
        },
        "est": {
          "index": 0.974,
          "occupancyIndex": 1.0,
          "sample": 3492
        },
        "ouest": {
          "index": 1.064,
          "occupancyIndex": 1.0,
          "sample": 4074
        }
      },
      "buckets": {
        "0": {
          "price": 148,
          "occupancy": 0.485,
          "occupancyTop": 0.699,
          "sample": 322
        },
        "1": {
          "price": 208,
          "occupancy": 0.37,
          "occupancyTop": 0.699,
          "sample": 439
        },
        "2": {
          "price": 319,
          "occupancy": 0.485,
          "occupancyTop": 0.699,
          "sample": 268
        },
        "3": {
          "price": 469,
          "occupancy": 0.542,
          "occupancyTop": 0.699,
          "sample": 189
        }
      }
    },
    "3": {
      "priceIndex": 1.222,
      "priceTrend": 0.33,
      "sectors": {
        "nord": {
          "index": 0.946,
          "occupancyIndex": 1.0,
          "sample": 3735
        },
        "sud": {
          "index": 1.089,
          "occupancyIndex": 1.0,
          "sample": 2784
        },
        "est": {
          "index": 1.027,
          "occupancyIndex": 1.0,
          "sample": 3476
        },
        "ouest": {
          "index": 0.981,
          "occupancyIndex": 1.0,
          "sample": 3679
        }
      },
      "buckets": {
        "0": {
          "price": 149,
          "occupancy": 0.427,
          "occupancyTop": 0.699,
          "sample": 345
        },
        "1": {
          "price": 206,
          "occupancy": 0.37,
          "occupancyTop": 0.699,
          "sample": 550
        },
        "2": {
          "price": 328,
          "occupancy": 0.4,
          "occupancyTop": 0.699,
          "sample": 295
        },
        "3": {
          "price": 483,
          "occupancy": 0.441,
          "occupancyTop": 0.699,
          "sample": 172
        }
      }
    },
    "4": {
      "priceIndex": 1.31,
      "priceTrend": 0.384,
      "sectors": {
        "nord": {
          "index": 1.034,
          "occupancyIndex": 1.046,
          "sample": 2207
        },
        "sud": {
          "index": 1.018,
          "occupancyIndex": 0.9,
          "sample": 1475
        },
        "est": {
          "index": 0.973,
          "occupancyIndex": 1.0,
          "sample": 3162
        },
        "ouest": {
          "index": 1.005,
          "occupancyIndex": 1.067,
          "sample": 1883
        }
      },
      "buckets": {
        "0": {
          "price": 155,
          "occupancy": 0.427,
          "occupancyTop": 0.699,
          "sample": 236
        },
        "1": {
          "price": 223,
          "occupancy": 0.342,
          "occupancyTop": 0.542,
          "sample": 361
        },
        "2": {
          "price": 362,
          "occupancy": 0.342,
          "occupancyTop": 0.655,
          "sample": 199
        },
        "3": {
          "price": 494,
          "occupancy": 0.342,
          "occupancyTop": 0.699,
          "sample": 78
        }
      }
    },
    "5": {
      "priceIndex": 1.141,
      "priceTrend": 0.415,
      "sectors": {
        "nord": {
          "index": 1.137,
          "occupancyIndex": 1.1,
          "sample": 3103
        },
        "sud": {
          "index": 0.9,
          "occupancyIndex": 0.9,
          "sample": 2287
        },
        "est": {
          "index": 0.952,
          "occupancyIndex": 0.908,
          "sample": 1644
        },
        "ouest": {
          "index": 1.001,
          "occupancyIndex": 0.908,
          "sample": 1102
        }
      },
      "buckets": {
        "0": {
          "price": 141,
          "occupancy": 0.342,
          "occupancyTop": 0.655,
          "sample": 183
        },
        "1": {
          "price": 192,
          "occupancy": 0.312,
          "occupancyTop": 0.512,
          "sample": 335
        },
        "2": {
          "price": 303,
          "occupancy": 0.4,
          "occupancyTop": 0.597,
          "sample": 181
        },
        "3": {
          "price": 444,
          "occupancy": 0.342,
          "occupancyTop": 0.699,
          "sample": 89
        }
      }
    },
    "6": {
      "priceIndex": 1.398,
      "priceTrend": 0.303,
      "sectors": {
        "nord": {
          "index": 1.055,
          "occupancyIndex": 0.952,
          "sample": 1804
        },
        "sud": {
          "index": 0.96,
          "occupancyIndex": 0.9,
          "sample": 1374
        },
        "est": {
          "index": 1.048,
          "occupancyIndex": 1.1,
          "sample": 1980
        },
        "ouest": {
          "index": 0.919,
          "occupancyIndex": 1.1,
          "sample": 2003
        }
      },
      "buckets": {
        "0": {
          "price": 155,
          "occupancy": 0.4,
          "occupancyTop": 0.699,
          "sample": 178
        },
        "1": {
          "price": 241,
          "occupancy": 0.329,
          "occupancyTop": 0.57,
          "sample": 298
        },
        "2": {
          "price": 391,
          "occupancy": 0.342,
          "occupancyTop": 0.655,
          "sample": 165
        },
        "3": {
          "price": 546,
          "occupancy": 0.342,
          "occupancyTop": 0.627,
          "sample": 79
        }
      }
    },
    "7": {
      "priceIndex": 1.373,
      "priceTrend": 0.312,
      "sectors": {
        "nord": {
          "index": 0.978,
          "occupancyIndex": 1.0,
          "sample": 1168
        },
        "sud": {
          "index": 0.921,
          "occupancyIndex": 0.9,
          "sample": 1160
        },
        "est": {
          "index": 1.067,
          "occupancyIndex": 0.937,
          "sample": 1908
        },
        "ouest": {
          "index": 1.015,
          "occupancyIndex": 1.0,
          "sample": 2293
        }
      },
      "buckets": {
        "0": {
          "price": 157,
          "occupancy": 0.427,
          "occupancyTop": 0.699,
          "sample": 159
        },
        "1": {
          "price": 228,
          "occupancy": 0.37,
          "occupancyTop": 0.655,
          "sample": 280
        },
        "2": {
          "price": 379,
          "occupancy": 0.342,
          "occupancyTop": 0.685,
          "sample": 121
        },
        "3": {
          "price": 608,
          "occupancy": 0.342,
          "occupancyTop": 0.699,
          "sample": 55
        }
      }
    },
    "8": {
      "priceIndex": 1.373,
      "priceTrend": 0.36,
      "sectors": {
        "nord": {
          "index": 0.785,
          "occupancyIndex": 1.0,
          "sample": 1180
        },
        "sud": {
          "index": 1.068,
          "occupancyIndex": 1.0,
          "sample": 1020
        },
        "est": {
          "index": 0.968,
          "occupancyIndex": 1.0,
          "sample": 3209
        },
        "ouest": {
          "index": 1.099,
          "occupancyIndex": 1.0,
          "sample": 3176
        }
      },
      "buckets": {
        "0": {
          "price": 164,
          "occupancy": 0.455,
          "occupancyTop": 0.699,
          "sample": 200
        },
        "1": {
          "price": 228,
          "occupancy": 0.4,
          "occupancyTop": 0.699,
          "sample": 297
        },
        "2": {
          "price": 387,
          "occupancy": 0.485,
          "occupancyTop": 0.699,
          "sample": 223
        },
        "3": {
          "price": 541,
          "occupancy": 0.4,
          "occupancyTop": 0.699,
          "sample": 130
        }
      }
    },
    "9": {
      "priceIndex": 1.035,
      "priceTrend": 0.372,
      "sectors": {
        "nord": {
          "index": 0.966,
          "occupancyIndex": 0.9,
          "sample": 1721
        },
        "sud": {
          "index": 1.1,
          "occupancyIndex": 1.0,
          "sample": 2362
        },
        "est": {
          "index": 0.904,
          "occupancyIndex": 1.0,
          "sample": 2822
        },
        "ouest": {
          "index": 1.039,
          "occupancyIndex": 1.0,
          "sample": 3638
        }
      },
      "buckets": {
        "0": {
          "price": 133,
          "occupancy": 0.512,
          "occupancyTop": 0.699,
          "sample": 280
        },
        "1": {
          "price": 171,
          "occupancy": 0.342,
          "occupancyTop": 0.627,
          "sample": 422
        },
        "2": {
          "price": 272,
          "occupancy": 0.385,
          "occupancyTop": 0.699,
          "sample": 216
        },
        "3": {
          "price": 400,
          "occupancy": 0.4,
          "occupancyTop": 0.699,
          "sample": 107
        }
      }
    },
    "10": {
      "priceIndex": 0.927,
      "priceTrend": 0.419,
      "sectors": {
        "nord": {
          "index": 0.902,
          "occupancyIndex": 0.916,
          "sample": 4238
        },
        "sud": {
          "index": 1.086,
          "occupancyIndex": 1.02,
          "sample": 2581
        },
        "est": {
          "index": 0.97,
          "occupancyIndex": 0.9,
          "sample": 3970
        },
        "ouest": {
          "index": 1.077,
          "occupancyIndex": 1.02,
          "sample": 4715
        }
      },
      "buckets": {
        "0": {
          "price": 120,
          "occupancy": 0.455,
          "occupancyTop": 0.699,
          "sample": 348
        },
        "1": {
          "price": 152,
          "occupancy": 0.312,
          "occupancyTop": 0.542,
          "sample": 693
        },
        "2": {
          "price": 242,
          "occupancy": 0.342,
          "occupancyTop": 0.699,
          "sample": 346
        },
        "3": {
          "price": 369,
          "occupancy": 0.4,
          "occupancyTop": 0.699,
          "sample": 175
        }
      }
    },
    "11": {
      "priceIndex": 0.918,
      "priceTrend": 0.427,
      "sectors": {
        "nord": {
          "index": 0.945,
          "occupancyIndex": 0.9,
          "sample": 6426
        },
        "sud": {
          "index": 1.026,
          "occupancyIndex": 1.1,
          "sample": 5377
        },
        "est": {
          "index": 0.948,
          "occupancyIndex": 1.0,
          "sample": 4198
        },
        "ouest": {
          "index": 1.2,
          "occupancyIndex": 0.954,
          "sample": 3127
        }
      },
      "buckets": {
        "0": {
          "price": 118,
          "occupancy": 0.37,
          "occupancyTop": 0.655,
          "sample": 437
        },
        "1": {
          "price": 152,
          "occupancy": 0.312,
          "occupancyTop": 0.512,
          "sample": 962
        },
        "2": {
          "price": 242,
          "occupancy": 0.37,
          "occupancyTop": 0.699,
          "sample": 358
        },
        "3": {
          "price": 328,
          "occupancy": 0.312,
          "occupancyTop": 0.597,
          "sample": 154
        }
      }
    },
    "12": {
      "priceIndex": 0.82,
      "priceTrend": 0.41,
      "sectors": {
        "nord": {
          "index": 1.052,
          "occupancyIndex": 0.9,
          "sample": 450
        },
        "sud": {
          "index": 0.925,
          "occupancyIndex": 0.9,
          "sample": 1582
        },
        "est": {
          "index": 0.922,
          "occupancyIndex": 0.9,
          "sample": 2243
        },
        "ouest": {
          "index": 1.091,
          "occupancyIndex": 1.0,
          "sample": 3546
        }
      },
      "buckets": {
        "0": {
          "price": 106,
          "occupancy": 0.485,
          "occupancyTop": 0.699,
          "sample": 208
        },
        "1": {
          "price": 139,
          "occupancy": 0.37,
          "occupancyTop": 0.685,
          "sample": 366
        },
        "2": {
          "price": 203,
          "occupancy": 0.342,
          "occupancyTop": 0.685,
          "sample": 127
        },
        "3": {
          "price": 296,
          "occupancy": 0.312,
          "occupancyTop": 0.597,
          "sample": 66
        }
      }
    },
    "13": {
      "priceIndex": 0.804,
      "priceTrend": 0.439,
      "sectors": {
        "nord": {
          "index": 1.082,
          "occupancyIndex": 0.952,
          "sample": 1564
        },
        "sud": {
          "index": 0.925,
          "occupancyIndex": 1.048,
          "sample": 1107
        },
        "est": {
          "index": 0.976,
          "occupancyIndex": 1.0,
          "sample": 1569
        },
        "ouest": {
          "index": 0.995,
          "occupancyIndex": 1.1,
          "sample": 1528
        }
      },
      "buckets": {
        "0": {
          "price": 106,
          "occupancy": 0.4,
          "occupancyTop": 0.685,
          "sample": 159
        },
        "1": {
          "price": 137,
          "occupancy": 0.285,
          "occupancyTop": 0.57,
          "sample": 259
        },
        "2": {
          "price": 198,
          "occupancy": 0.312,
          "occupancyTop": 0.542,
          "sample": 103
        },
        "3": {
          "price": 268,
          "occupancy": 0.285,
          "occupancyTop": 0.427,
          "sample": 53
        }
      }
    },
    "14": {
      "priceIndex": 0.863,
      "priceTrend": 0.404,
      "sectors": {
        "nord": {
          "index": 1.157,
          "occupancyIndex": 0.908,
          "sample": 1969
        },
        "sud": {
          "index": 0.933,
          "occupancyIndex": 1.0,
          "sample": 1534
        },
        "est": {
          "index": 0.969,
          "occupancyIndex": 0.9,
          "sample": 1568
        },
        "ouest": {
          "index": 0.931,
          "occupancyIndex": 1.1,
          "sample": 1694
        }
      },
      "buckets": {
        "0": {
          "price": 112,
          "occupancy": 0.4,
          "occupancyTop": 0.655,
          "sample": 180
        },
        "1": {
          "price": 144,
          "occupancy": 0.312,
          "occupancyTop": 0.57,
          "sample": 304
        },
        "2": {
          "price": 217,
          "occupancy": 0.336,
          "occupancyTop": 0.699,
          "sample": 122
        },
        "3": {
          "price": 318,
          "occupancy": 0.285,
          "occupancyTop": 0.455,
          "sample": 59
        }
      }
    },
    "15": {
      "priceIndex": 0.998,
      "priceTrend": 0.396,
      "sectors": {
        "nord": {
          "index": 1.174,
          "occupancyIndex": 1.062,
          "sample": 4763
        },
        "sud": {
          "index": 0.866,
          "occupancyIndex": 1.042,
          "sample": 4149
        },
        "est": {
          "index": 0.985,
          "occupancyIndex": 1.062,
          "sample": 4322
        },
        "ouest": {
          "index": 0.981,
          "occupancyIndex": 0.9,
          "sample": 3253
        }
      },
      "buckets": {
        "0": {
          "price": 127,
          "occupancy": 0.455,
          "occupancyTop": 0.699,
          "sample": 471
        },
        "1": {
          "price": 163,
          "occupancy": 0.312,
          "occupancyTop": 0.597,
          "sample": 702
        },
        "2": {
          "price": 263,
          "occupancy": 0.37,
          "occupancyTop": 0.685,
          "sample": 319
        },
        "3": {
          "price": 407,
          "occupancy": 0.285,
          "occupancyTop": 0.627,
          "sample": 138
        }
      }
    },
    "16": {
      "priceIndex": 1.148,
      "priceTrend": 0.407,
      "sectors": {
        "nord": {
          "index": 1.074,
          "occupancyIndex": 1.096,
          "sample": 3353
        },
        "sud": {
          "index": 0.871,
          "occupancyIndex": 0.9,
          "sample": 4291
        },
        "est": {
          "index": 1.184,
          "occupancyIndex": 1.1,
          "sample": 2323
        },
        "ouest": {
          "index": 0.92,
          "occupancyIndex": 0.9,
          "sample": 1253
        }
      },
      "buckets": {
        "0": {
          "price": 131,
          "occupancy": 0.427,
          "occupancyTop": 0.699,
          "sample": 217
        },
        "1": {
          "price": 189,
          "occupancy": 0.285,
          "occupancyTop": 0.57,
          "sample": 417
        },
        "2": {
          "price": 318,
          "occupancy": 0.312,
          "occupancyTop": 0.512,
          "sample": 303
        },
        "3": {
          "price": 503,
          "occupancy": 0.299,
          "occupancyTop": 0.57,
          "sample": 138
        }
      }
    },
    "17": {
      "priceIndex": 0.927,
      "priceTrend": 0.448,
      "sectors": {
        "nord": {
          "index": 0.863,
          "occupancyIndex": 1.046,
          "sample": 2325
        },
        "sud": {
          "index": 1.077,
          "occupancyIndex": 1,
          "sample": 420
        },
        "est": {
          "index": 0.917,
          "occupancyIndex": 0.9,
          "sample": 3406
        },
        "ouest": {
          "index": 1.119,
          "occupancyIndex": 1.067,
          "sample": 5354
        }
      },
      "buckets": {
        "0": {
          "price": 119,
          "occupancy": 0.542,
          "occupancyTop": 0.699,
          "sample": 299
        },
        "1": {
          "price": 153,
          "occupancy": 0.312,
          "occupancyTop": 0.542,
          "sample": 504
        },
        "2": {
          "price": 238,
          "occupancy": 0.342,
          "occupancyTop": 0.685,
          "sample": 206
        },
        "3": {
          "price": 379,
          "occupancy": 0.285,
          "occupancyTop": 0.627,
          "sample": 106
        }
      }
    },
    "18": {
      "priceIndex": 0.827,
      "priceTrend": 0.417,
      "sectors": {
        "nord": {
          "index": 0.932,
          "occupancyIndex": 1.0,
          "sample": 4172
        },
        "sud": {
          "index": 1.163,
          "occupancyIndex": 1.1,
          "sample": 4134
        },
        "est": {
          "index": 0.9,
          "occupancyIndex": 0.9,
          "sample": 6637
        },
        "ouest": {
          "index": 1.082,
          "occupancyIndex": 1.0,
          "sample": 5370
        }
      },
      "buckets": {
        "0": {
          "price": 108,
          "occupancy": 0.427,
          "occupancyTop": 0.699,
          "sample": 459
        },
        "1": {
          "price": 137,
          "occupancy": 0.312,
          "occupancyTop": 0.512,
          "sample": 1102
        },
        "2": {
          "price": 204,
          "occupancy": 0.342,
          "occupancyTop": 0.627,
          "sample": 323
        },
        "3": {
          "price": 303,
          "occupancy": 0.312,
          "occupancyTop": 0.512,
          "sample": 123
        }
      }
    },
    "19": {
      "priceIndex": 0.725,
      "priceTrend": 0.45,
      "sectors": {
        "nord": {
          "index": 0.95,
          "occupancyIndex": 1.0,
          "sample": 2724
        },
        "sud": {
          "index": 1.072,
          "occupancyIndex": 0.9,
          "sample": 2281
        },
        "est": {
          "index": 0.99,
          "occupancyIndex": 1.1,
          "sample": 2277
        },
        "ouest": {
          "index": 0.988,
          "occupancyIndex": 1.059,
          "sample": 1693
        }
      },
      "buckets": {
        "0": {
          "price": 99,
          "occupancy": 0.342,
          "occupancyTop": 0.685,
          "sample": 198
        },
        "1": {
          "price": 121,
          "occupancy": 0.285,
          "occupancyTop": 0.455,
          "sample": 429
        },
        "2": {
          "price": 169,
          "occupancy": 0.227,
          "occupancyTop": 0.455,
          "sample": 166
        },
        "3": {
          "price": 258,
          "occupancy": 0.285,
          "occupancyTop": 0.4,
          "sample": 78
        }
      }
    },
    "20": {
      "priceIndex": 0.693,
      "priceTrend": 0.385,
      "sectors": {
        "nord": {
          "index": 0.982,
          "occupancyIndex": 0.9,
          "sample": 1891
        },
        "sud": {
          "index": 0.995,
          "occupancyIndex": 1.059,
          "sample": 3452
        },
        "est": {
          "index": 0.98,
          "occupancyIndex": 0.9,
          "sample": 1229
        },
        "ouest": {
          "index": 1.031,
          "occupancyIndex": 1.0,
          "sample": 2692
        }
      },
      "buckets": {
        "0": {
          "price": 92,
          "occupancy": 0.392,
          "occupancyTop": 0.655,
          "sample": 246
        },
        "1": {
          "price": 114,
          "occupancy": 0.285,
          "occupancyTop": 0.455,
          "sample": 445
        },
        "2": {
          "price": 164,
          "occupancy": 0.258,
          "occupancyTop": 0.427,
          "sample": 146
        },
        "3": {
          "price": 251,
          "occupancy": 0.185,
          "occupancyTop": 0.512,
          "sample": 70
        }
      }
    }
  },
  "cities": {
    "lyon": {
      "label": "Lyon",
      "snapshot": "2026-12-03",
      "snapshots": 10,
      "listings": 2746,
      "areas": [
        "1er Arrondissement",
        "2e Arrondissement",
        "3e Arrondissement",
        "4e Arrondissement",
        "5e Arrondissement",
        "6e Arrondissement",
        "7e Arrondissement",
        "8e Arrondissement",
        "9e Arrondissement"
      ],
      "buckets": {
        "0": {
          "price": 76,
          "occupancy": 0.362,
          "occupancyTop": 0.658,
          "sample": 809
        },
        "1": {
          "price": 96,
          "occupancy": 0.296,
          "occupancyTop": 0.542,
          "sample": 1173
        },
        "2": {
          "price": 143,
          "occupancy": 0.263,
          "occupancyTop": 0.46,
          "sample": 505
        },
        "3": {
          "price": 227,
          "occupancy": 0.197,
          "occupancyTop": 0.444,
          "sample": 259
        }
      },
      "seasonality": {
        "1": {
          "price": 0.937,
          "occupancy": 0.895
        },
        "2": {
          "price": 0.967,
          "occupancy": 0.906
        },
        "3": {
          "price": 0.997,
          "occupancy": 0.979
        },
        "4": {
          "price": 0.993,
          "occupancy": 0.975
        },
        "5": {
          "price": 0.989,
          "occupancy": 1.022
        },
        "6": {
          "price": 0.997,
          "occupancy": 0.98
        },
        "7": {
          "price": 0.941,
          "occupancy": 0.823
        },
        "8": {
          "price": 0.954,
          "occupancy": 1.071
        },
        "9": {
          "price": 1.023,
          "occupancy": 1.194
        },
        "10": {
          "price": 1.041,
          "occupancy": 1.095
        },
        "11": {
          "price": 0.997,
          "occupancy": 1.06
        },
        "12": {
          "price": 1.164,
          "occupancy": 0.999
        }
      }
    },
    "bordeaux": {
      "label": "Bordeaux",
      "snapshot": "2026-12-03",
      "snapshots": 10,
      "listings": 3530,
      "areas": [
        "3M-Bourgailh",
        "Ambars-et-Lagrave",
        "Ambs",
        "Arago-La Chataigneraie",
        "Arlac",
        "Artigues-Prs-Bordeaux",
        "Bassens",
        "Beaudsert",
        "Beutre",
        "Bgles",
        "Blanquefort",
        "Bordeaux Maritime",
        "Bordeaux Sud",
        "Bouliac",
        "Bourran",
        "Brivazac-Candau",
        "Bruges",
        "Cap de Bos",
        "Capeyron",
        "Carbon-Blanc",
        "Casino",
        "Caudran",
        "Centre ville (Bordeaux)",
        "Centre ville (Merignac)",
        "Chartrons - Grand Parc - Jardin Public",
        "Chemin Long",
        "Chiquet-Fontaudin",
        "Eysines",
        "Floirac",
        "France Alouette",
        "Gambetta-Mairie-Lissandre",
        "Gradignan",
        "La Bastide",
        "La Glacire",
        "La Paillre-Compostelle",
        "Le Bourg",
        "Le Bouscat",
        "Le Burck",
        "Le Haillan",
        "Le Monteil",
        "Le Taillan-Mdoc",
        "Le Vallon-Les Echoppes",
        "Les Eyquems",
        "Lormont",
        "Magonty",
        "Martignas-sur-Jalle",
        "Nansouty - Saint Gens",
        "Nos",
        "Palmer-Gravires-Cavailles",
        "Parempuyre",
        "Plaisance-Loret-Maregue",
        "Saige",
        "Saint Augustin - Tauzin - Alphonse Dupeux",
        "Saint-Aubin-de-Mdoc",
        "Saint-Louis-de-Montferrand",
        "Saint-Mdard-en-Jalles",
        "Saint-Vincent-de-Paul",
        "Sardine",
        "Talence",
        "Toctoucau",
        "Verthamon",
        "Villenave-d'Ornon"
      ],
      "buckets": {
        "0": {
          "price": 74,
          "occupancy": 0.279,
          "occupancyTop": 0.542,
          "sample": 906
        },
        "1": {
          "price": 96,
          "occupancy": 0.214,
          "occupancyTop": 0.427,
          "sample": 1270
        },
        "2": {
          "price": 139,
          "occupancy": 0.214,
          "occupancyTop": 0.395,
          "sample": 690
        },
        "3": {
          "price": 245,
          "occupancy": 0.164,
          "occupancyTop": 0.279,
          "sample": 664
        }
      },
      "seasonality": {
        "1": {
          "price": 0.98,
          "occupancy": 0.906
        },
        "2": {
          "price": 0.969,
          "occupancy": 0.91
        },
        "3": {
          "price": 0.958,
          "occupancy": 0.958
        },
        "4": {
          "price": 0.981,
          "occupancy": 1.011
        },
        "5": {
          "price": 1.005,
          "occupancy": 1.065
        },
        "6": {
          "price": 1.005,
          "occupancy": 1.015
        },
        "7": {
          "price": 1.034,
          "occupancy": 1.011
        },
        "8": {
          "price": 1.039,
          "occupancy": 1.083
        },
        "9": {
          "price": 1.03,
          "occupancy": 1.128
        },
        "10": {
          "price": 1.024,
          "occupancy": 0.992
        },
        "11": {
          "price": 0.976,
          "occupancy": 0.929
        },
        "12": {
          "price": 1.0,
          "occupancy": 0.991
        }
      }
    },
    "pays-basque": {
      "label": "Pays basque",
      "snapshot": "2026-12-04",
      "snapshots": 10,
      "listings": 4191,
      "areas": [
        "Ahaxe-Alciette-Bascassan",
        "Ahetze",
        "Aincille",
        "Ainhice-Mongelos",
        "Ainhoa",
        "Aldudes",
        "Alos-Sibas-Abense",
        "AlÃ§ay-AlÃ§abÃ©hÃ©ty-Sunharette",
        "Amorots-Succos",
        "Anglet",
        "Anhaux",
        "Arbonne",
        "Arbouet-Sussaute",
        "ArbÃ©rats-SillÃ¨gue",
        "Arcangues",
        "Arhansus",
        "Armendarits",
        "ArnÃ©guy",
        "Arraute-Charritte",
        "Ascain",
        "Ascarat",
        "Aussurucq",
        "Ayherre",
        "AÃ¯cirits-Camou-Suhast",
        "Banca",
        "Barcus",
        "Bardos",
        "Bassussarry",
        "Bayonne",
        "Beyrie-sur-Joyeuse",
        "Biarritz",
        "Bidache",
        "Bidarray",
        "Bidart",
        "Biriatou",
        "Bonloc",
        "Boucau",
        "Briscous",
        "Cambo-les-Bains",
        "Came",
        "Caro",
        "Charritte-de-Bas",
        "ChÃ©raute",
        "Ciboure",
        "Domezain-Berraute",
        "Espelette",
        "EstÃ©renÃ§uby",
        "Gabat",
        "Gamarthe",
        "Garindein",
        "Gotein-Libarrenx",
        "Guiche",
        "GuÃ©thary",
        "Halsou",
        "Hasparren",
        "Haux",
        "Hendaye",
        "Hosta",
        "HÃ©lette",
        "Ibarrolle",
        "Idaux-Mendy",
        "Iholdy",
        "Ilharre",
        "Irissarry",
        "IroulÃ©guy",
        "Ispoure",
        "Isturits",
        "Itxassou",
        "Jatxou",
        "Jaxu",
        "L'HÃ´pital-Saint-Blaise",
        "La Bastide-Clairence",
        "Labets-Biscay",
        "Lacarre",
        "Laguinge-Restoue",
        "Lahonce",
        "Lantabat",
        "Larceveau-Arros-Cibits",
        "Larrau",
        "Larressore",
        "Lasse",
        "Lecumberry",
        "Licq-AthÃ©rey",
        "Louhossoa",
        "Macaye",
        "Masparraute",
        "MaulÃ©on-Licharre",
        "Mendionde",
        "Menditte",
        "Mendive",
        "Moncayolle-Larrory-Mendibieu",
        "Montory",
        "Mouguerre",
        "Musculdy",
        "MÃ©harin",
        "Ordiarp",
        "OrÃ¨gue",
        "Osserain-Rivareyte",
        "OssÃ¨s",
        "Roquiague",
        "Saint-Esteben",
        "Saint-Jean-Pied-de-Port",
        "Saint-Jean-de-Luz",
        "Saint-Jean-le-Vieux",
        "Saint-Just-Ibarre",
        "Saint-Martin-d'Arberoue",
        "Saint-Martin-d'Arrossa",
        "Saint-Michel",
        "Saint-Palais",
        "Saint-Pierre-d'Irube",
        "Saint-PÃ©e-sur-Nivelle",
        "Saint-Ãtienne-de-BaÃ¯gorry",
        "Sainte-EngrÃ¢ce",
        "Sames",
        "Sare",
        "SouraÃ¯de",
        "Suhescun",
        "Tardets-Sorholus",
        "Trois-Villes",
        "Uhart-Cize",
        "Uhart-Mixe",
        "Urcuit",
        "Urepel",
        "Urrugne",
        "Urt",
        "Ustaritz",
        "Villefranque",
        "Viodos-Abense-de-Bas"
      ],
      "buckets": {
        "0": {
          "price": 86,
          "occupancy": 0.214,
          "occupancyTop": 0.362,
          "sample": 752
        },
        "1": {
          "price": 96,
          "occupancy": 0.197,
          "occupancyTop": 0.329,
          "sample": 1389
        },
        "2": {
          "price": 125,
          "occupancy": 0.181,
          "occupancyTop": 0.296,
          "sample": 1050
        },
        "3": {
          "price": 247,
          "occupancy": 0.115,
          "occupancyTop": 0.214,
          "sample": 1000
        }
      },
      "seasonality": {
        "1": {
          "price": 0.955,
          "occupancy": 0.908
        },
        "2": {
          "price": 0.94,
          "occupancy": 0.877
        },
        "3": {
          "price": 0.924,
          "occupancy": 1.022
        },
        "4": {
          "price": 0.968,
          "occupancy": 0.976
        },
        "5": {
          "price": 0.964,
          "occupancy": 0.942
        },
        "6": {
          "price": 1.006,
          "occupancy": 1.047
        },
        "7": {
          "price": 1.217,
          "occupancy": 1.3
        },
        "8": {
          "price": 1.2,
          "occupancy": 0.991
        },
        "9": {
          "price": 1.003,
          "occupancy": 0.978
        },
        "10": {
          "price": 0.973,
          "occupancy": 0.984
        },
        "11": {
          "price": 0.917,
          "occupancy": 0.951
        },
        "12": {
          "price": 0.935,
          "occupancy": 1.025
        }
      }
    }
  },
  "nationalModel": {
    "price": {
      "a": -1.356,
      "b": 0.6991,
      "r2": 0.887,
      "residualSd": 0.123,
      "zones": 72,
      "crossValidationError": {
        "Paris": 0.124,
        "bordeaux": 0.093,
        "lyon": 0.077,
        "pays-basque": 0.057
      }
    },
    "buckets": {
      "0": {
        "ratio": 0.791,
        "occupancy": 0.321,
        "occupancyTop": 0.6
      },
      "1": {
        "ratio": 1.0,
        "occupancy": 0.255,
        "occupancyTop": 0.485
      },
      "2": {
        "ratio": 1.447,
        "occupancy": 0.238,
        "occupancyTop": 0.427
      },
      "3": {
        "ratio": 2.553,
        "occupancy": 0.18,
        "occupancyTop": 0.362
      }
    },
    "bucketsIdf": {
      "0": {
        "occupancy": 0.427,
        "occupancyTop": 0.699
      },
      "1": {
        "occupancy": 0.312,
        "occupancyTop": 0.57
      },
      "2": {
        "occupancy": 0.37,
        "occupancyTop": 0.699
      },
      "3": {
        "occupancy": 0.342,
        "occupancyTop": 0.699
      }
    },
    "priceSeasonSlope": 0.716,
    "seasonality": {
      "FRC1": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.464,
            "price": 0.616
          },
          "2": {
            "occupancy": 0.522,
            "price": 0.658
          },
          "3": {
            "occupancy": 0.537,
            "price": 0.668
          },
          "4": {
            "occupancy": 0.982,
            "price": 0.987
          },
          "5": {
            "occupancy": 1.245,
            "price": 1.175
          },
          "6": {
            "occupancy": 1.108,
            "price": 1.077
          },
          "7": {
            "occupancy": 1.727,
            "price": 1.521
          },
          "8": {
            "occupancy": 1.956,
            "price": 1.684
          },
          "9": {
            "occupancy": 0.993,
            "price": 0.995
          },
          "10": {
            "occupancy": 0.954,
            "price": 0.967
          },
          "11": {
            "occupancy": 0.656,
            "price": 0.754
          },
          "12": {
            "occupancy": 0.856,
            "price": 0.897
          }
        }
      },
      "FRF2": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.47,
            "price": 0.621
          },
          "2": {
            "occupancy": 0.531,
            "price": 0.664
          },
          "3": {
            "occupancy": 0.571,
            "price": 0.693
          },
          "4": {
            "occupancy": 1.035,
            "price": 1.025
          },
          "5": {
            "occupancy": 1.247,
            "price": 1.177
          },
          "6": {
            "occupancy": 1.132,
            "price": 1.095
          },
          "7": {
            "occupancy": 1.552,
            "price": 1.395
          },
          "8": {
            "occupancy": 1.692,
            "price": 1.495
          },
          "9": {
            "occupancy": 1.012,
            "price": 1.009
          },
          "10": {
            "occupancy": 1.071,
            "price": 1.051
          },
          "11": {
            "occupancy": 0.698,
            "price": 0.784
          },
          "12": {
            "occupancy": 0.989,
            "price": 0.992
          }
        }
      },
      "FRD2": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.416,
            "price": 0.582
          },
          "2": {
            "occupancy": 0.509,
            "price": 0.648
          },
          "3": {
            "occupancy": 0.516,
            "price": 0.653
          },
          "4": {
            "occupancy": 1.069,
            "price": 1.049
          },
          "5": {
            "occupancy": 1.203,
            "price": 1.145
          },
          "6": {
            "occupancy": 1.064,
            "price": 1.046
          },
          "7": {
            "occupancy": 1.868,
            "price": 1.621
          },
          "8": {
            "occupancy": 2.227,
            "price": 1.879
          },
          "9": {
            "occupancy": 0.869,
            "price": 0.906
          },
          "10": {
            "occupancy": 0.89,
            "price": 0.921
          },
          "11": {
            "occupancy": 0.572,
            "price": 0.694
          },
          "12": {
            "occupancy": 0.797,
            "price": 0.855
          }
        }
      },
      "FRI1": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.27,
            "price": 0.477
          },
          "2": {
            "occupancy": 0.339,
            "price": 0.527
          },
          "3": {
            "occupancy": 0.351,
            "price": 0.535
          },
          "4": {
            "occupancy": 0.786,
            "price": 0.847
          },
          "5": {
            "occupancy": 0.95,
            "price": 0.964
          },
          "6": {
            "occupancy": 1.008,
            "price": 1.006
          },
          "7": {
            "occupancy": 2.502,
            "price": 2.075
          },
          "8": {
            "occupancy": 3.401,
            "price": 2.719
          },
          "9": {
            "occupancy": 0.877,
            "price": 0.912
          },
          "10": {
            "occupancy": 0.633,
            "price": 0.737
          },
          "11": {
            "occupancy": 0.338,
            "price": 0.526
          },
          "12": {
            "occupancy": 0.546,
            "price": 0.675
          }
        }
      },
      "FRY3": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.73,
            "price": 0.807
          },
          "2": {
            "occupancy": 0.957,
            "price": 0.969
          },
          "3": {
            "occupancy": 0.987,
            "price": 0.991
          },
          "4": {
            "occupancy": 0.891,
            "price": 0.922
          },
          "5": {
            "occupancy": 0.789,
            "price": 0.849
          },
          "6": {
            "occupancy": 0.749,
            "price": 0.82
          },
          "7": {
            "occupancy": 1.197,
            "price": 1.141
          },
          "8": {
            "occupancy": 1.489,
            "price": 1.35
          },
          "9": {
            "occupancy": 0.924,
            "price": 0.946
          },
          "10": {
            "occupancy": 1.254,
            "price": 1.182
          },
          "11": {
            "occupancy": 1.018,
            "price": 1.013
          },
          "12": {
            "occupancy": 1.014,
            "price": 1.01
          }
        }
      },
      "FRI2": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.394,
            "price": 0.566
          },
          "2": {
            "occupancy": 0.492,
            "price": 0.636
          },
          "3": {
            "occupancy": 0.519,
            "price": 0.656
          },
          "4": {
            "occupancy": 0.861,
            "price": 0.9
          },
          "5": {
            "occupancy": 1.084,
            "price": 1.06
          },
          "6": {
            "occupancy": 0.988,
            "price": 0.991
          },
          "7": {
            "occupancy": 1.969,
            "price": 1.694
          },
          "8": {
            "occupancy": 2.676,
            "price": 2.2
          },
          "9": {
            "occupancy": 0.85,
            "price": 0.893
          },
          "10": {
            "occupancy": 0.831,
            "price": 0.879
          },
          "11": {
            "occupancy": 0.547,
            "price": 0.676
          },
          "12": {
            "occupancy": 0.789,
            "price": 0.849
          }
        }
      },
      "FRY2": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 1.515,
            "price": 1.369
          },
          "2": {
            "occupancy": 1.703,
            "price": 1.503
          },
          "3": {
            "occupancy": 1.396,
            "price": 1.284
          },
          "4": {
            "occupancy": 1.325,
            "price": 1.233
          },
          "5": {
            "occupancy": 0.603,
            "price": 0.716
          },
          "6": {
            "occupancy": 0.442,
            "price": 0.6
          },
          "7": {
            "occupancy": 1.1,
            "price": 1.072
          },
          "8": {
            "occupancy": 1.061,
            "price": 1.044
          },
          "9": {
            "occupancy": 0.282,
            "price": 0.486
          },
          "10": {
            "occupancy": 0.559,
            "price": 0.684
          },
          "11": {
            "occupancy": 0.704,
            "price": 0.788
          },
          "12": {
            "occupancy": 1.31,
            "price": 1.222
          }
        }
      },
      "FRD1": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.267,
            "price": 0.475
          },
          "2": {
            "occupancy": 0.394,
            "price": 0.566
          },
          "3": {
            "occupancy": 0.37,
            "price": 0.549
          },
          "4": {
            "occupancy": 1.064,
            "price": 1.046
          },
          "5": {
            "occupancy": 1.246,
            "price": 1.176
          },
          "6": {
            "occupancy": 1.136,
            "price": 1.097
          },
          "7": {
            "occupancy": 2.188,
            "price": 1.851
          },
          "8": {
            "occupancy": 2.639,
            "price": 2.174
          },
          "9": {
            "occupancy": 0.841,
            "price": 0.886
          },
          "10": {
            "occupancy": 0.781,
            "price": 0.843
          },
          "11": {
            "occupancy": 0.411,
            "price": 0.578
          },
          "12": {
            "occupancy": 0.665,
            "price": 0.76
          }
        }
      },
      "FRJ2": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.646,
            "price": 0.747
          },
          "2": {
            "occupancy": 1.095,
            "price": 1.068
          },
          "3": {
            "occupancy": 0.668,
            "price": 0.762
          },
          "4": {
            "occupancy": 0.724,
            "price": 0.802
          },
          "5": {
            "occupancy": 0.837,
            "price": 0.883
          },
          "6": {
            "occupancy": 0.822,
            "price": 0.873
          },
          "7": {
            "occupancy": 1.783,
            "price": 1.561
          },
          "8": {
            "occupancy": 2.504,
            "price": 2.077
          },
          "9": {
            "occupancy": 0.731,
            "price": 0.807
          },
          "10": {
            "occupancy": 0.732,
            "price": 0.808
          },
          "11": {
            "occupancy": 0.458,
            "price": 0.612
          },
          "12": {
            "occupancy": 1.0,
            "price": 1.0
          }
        }
      },
      "FRK2": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 1.138,
            "price": 1.099
          },
          "2": {
            "occupancy": 1.679,
            "price": 1.486
          },
          "3": {
            "occupancy": 1.097,
            "price": 1.069
          },
          "4": {
            "occupancy": 0.72,
            "price": 0.8
          },
          "5": {
            "occupancy": 0.643,
            "price": 0.744
          },
          "6": {
            "occupancy": 0.761,
            "price": 0.829
          },
          "7": {
            "occupancy": 1.422,
            "price": 1.302
          },
          "8": {
            "occupancy": 1.761,
            "price": 1.545
          },
          "9": {
            "occupancy": 0.603,
            "price": 0.716
          },
          "10": {
            "occupancy": 0.534,
            "price": 0.666
          },
          "11": {
            "occupancy": 0.395,
            "price": 0.567
          },
          "12": {
            "occupancy": 1.247,
            "price": 1.177
          }
        }
      },
      "FRH0": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.279,
            "price": 0.484
          },
          "2": {
            "occupancy": 0.367,
            "price": 0.547
          },
          "3": {
            "occupancy": 0.37,
            "price": 0.549
          },
          "4": {
            "occupancy": 0.95,
            "price": 0.964
          },
          "5": {
            "occupancy": 1.087,
            "price": 1.062
          },
          "6": {
            "occupancy": 1.06,
            "price": 1.043
          },
          "7": {
            "occupancy": 2.28,
            "price": 1.916
          },
          "8": {
            "occupancy": 3.018,
            "price": 2.445
          },
          "9": {
            "occupancy": 0.908,
            "price": 0.934
          },
          "10": {
            "occupancy": 0.712,
            "price": 0.794
          },
          "11": {
            "occupancy": 0.36,
            "price": 0.542
          },
          "12": {
            "occupancy": 0.61,
            "price": 0.721
          }
        }
      },
      "FRG0": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.347,
            "price": 0.532
          },
          "2": {
            "occupancy": 0.41,
            "price": 0.578
          },
          "3": {
            "occupancy": 0.429,
            "price": 0.591
          },
          "4": {
            "occupancy": 0.933,
            "price": 0.952
          },
          "5": {
            "occupancy": 1.157,
            "price": 1.112
          },
          "6": {
            "occupancy": 1.127,
            "price": 1.091
          },
          "7": {
            "occupancy": 2.101,
            "price": 1.788
          },
          "8": {
            "occupancy": 2.766,
            "price": 2.264
          },
          "9": {
            "occupancy": 0.831,
            "price": 0.879
          },
          "10": {
            "occupancy": 0.791,
            "price": 0.85
          },
          "11": {
            "occupancy": 0.466,
            "price": 0.618
          },
          "12": {
            "occupancy": 0.642,
            "price": 0.744
          }
        }
      },
      "FRY4": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.913,
            "price": 0.938
          },
          "2": {
            "occupancy": 0.758,
            "price": 0.827
          },
          "3": {
            "occupancy": 0.738,
            "price": 0.812
          },
          "4": {
            "occupancy": 0.882,
            "price": 0.916
          },
          "5": {
            "occupancy": 0.87,
            "price": 0.907
          },
          "6": {
            "occupancy": 0.609,
            "price": 0.72
          },
          "7": {
            "occupancy": 1.245,
            "price": 1.175
          },
          "8": {
            "occupancy": 1.149,
            "price": 1.107
          },
          "9": {
            "occupancy": 0.957,
            "price": 0.969
          },
          "10": {
            "occupancy": 1.424,
            "price": 1.304
          },
          "11": {
            "occupancy": 1.304,
            "price": 1.218
          },
          "12": {
            "occupancy": 1.15,
            "price": 1.107
          }
        }
      },
      "FRM0": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.041,
            "price": 0.313
          },
          "2": {
            "occupancy": 0.056,
            "price": 0.324
          },
          "3": {
            "occupancy": 0.069,
            "price": 0.333
          },
          "4": {
            "occupancy": 0.625,
            "price": 0.732
          },
          "5": {
            "occupancy": 0.84,
            "price": 0.885
          },
          "6": {
            "occupancy": 1.574,
            "price": 1.411
          },
          "7": {
            "occupancy": 2.952,
            "price": 2.398
          },
          "8": {
            "occupancy": 3.48,
            "price": 2.776
          },
          "9": {
            "occupancy": 1.489,
            "price": 1.35
          },
          "10": {
            "occupancy": 0.715,
            "price": 0.796
          },
          "11": {
            "occupancy": 0.068,
            "price": 0.333
          },
          "12": {
            "occupancy": 0.091,
            "price": 0.349
          }
        }
      },
      "FRE2": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.444,
            "price": 0.602
          },
          "2": {
            "occupancy": 0.532,
            "price": 0.665
          },
          "3": {
            "occupancy": 0.536,
            "price": 0.668
          },
          "4": {
            "occupancy": 1.188,
            "price": 1.135
          },
          "5": {
            "occupancy": 1.249,
            "price": 1.178
          },
          "6": {
            "occupancy": 1.11,
            "price": 1.079
          },
          "7": {
            "occupancy": 1.645,
            "price": 1.462
          },
          "8": {
            "occupancy": 1.934,
            "price": 1.669
          },
          "9": {
            "occupancy": 0.914,
            "price": 0.938
          },
          "10": {
            "occupancy": 0.944,
            "price": 0.96
          },
          "11": {
            "occupancy": 0.596,
            "price": 0.711
          },
          "12": {
            "occupancy": 0.906,
            "price": 0.933
          }
        }
      },
      "FRL0": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.359,
            "price": 0.541
          },
          "2": {
            "occupancy": 0.549,
            "price": 0.677
          },
          "3": {
            "occupancy": 0.451,
            "price": 0.607
          },
          "4": {
            "occupancy": 0.806,
            "price": 0.861
          },
          "5": {
            "occupancy": 0.998,
            "price": 0.999
          },
          "6": {
            "occupancy": 1.275,
            "price": 1.197
          },
          "7": {
            "occupancy": 2.296,
            "price": 1.928
          },
          "8": {
            "occupancy": 2.718,
            "price": 2.23
          },
          "9": {
            "occupancy": 1.027,
            "price": 1.019
          },
          "10": {
            "occupancy": 0.692,
            "price": 0.779
          },
          "11": {
            "occupancy": 0.293,
            "price": 0.494
          },
          "12": {
            "occupancy": 0.537,
            "price": 0.668
          }
        }
      },
      "FRJ1": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.342,
            "price": 0.529
          },
          "2": {
            "occupancy": 0.453,
            "price": 0.608
          },
          "3": {
            "occupancy": 0.374,
            "price": 0.552
          },
          "4": {
            "occupancy": 0.763,
            "price": 0.83
          },
          "5": {
            "occupancy": 0.878,
            "price": 0.913
          },
          "6": {
            "occupancy": 0.984,
            "price": 0.989
          },
          "7": {
            "occupancy": 2.404,
            "price": 2.005
          },
          "8": {
            "occupancy": 3.322,
            "price": 2.663
          },
          "9": {
            "occupancy": 0.82,
            "price": 0.871
          },
          "10": {
            "occupancy": 0.647,
            "price": 0.747
          },
          "11": {
            "occupancy": 0.343,
            "price": 0.53
          },
          "12": {
            "occupancy": 0.672,
            "price": 0.765
          }
        }
      },
      "FRI3": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.286,
            "price": 0.489
          },
          "2": {
            "occupancy": 0.379,
            "price": 0.555
          },
          "3": {
            "occupancy": 0.4,
            "price": 0.57
          },
          "4": {
            "occupancy": 0.969,
            "price": 0.978
          },
          "5": {
            "occupancy": 1.083,
            "price": 1.059
          },
          "6": {
            "occupancy": 0.986,
            "price": 0.99
          },
          "7": {
            "occupancy": 2.336,
            "price": 1.957
          },
          "8": {
            "occupancy": 3.125,
            "price": 2.521
          },
          "9": {
            "occupancy": 0.808,
            "price": 0.863
          },
          "10": {
            "occupancy": 0.679,
            "price": 0.77
          },
          "11": {
            "occupancy": 0.385,
            "price": 0.56
          },
          "12": {
            "occupancy": 0.566,
            "price": 0.689
          }
        }
      },
      "FRF1": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.421,
            "price": 0.585
          },
          "2": {
            "occupancy": 0.449,
            "price": 0.605
          },
          "3": {
            "occupancy": 0.472,
            "price": 0.622
          },
          "4": {
            "occupancy": 1.004,
            "price": 1.003
          },
          "5": {
            "occupancy": 1.029,
            "price": 1.021
          },
          "6": {
            "occupancy": 0.995,
            "price": 0.996
          },
          "7": {
            "occupancy": 1.357,
            "price": 1.256
          },
          "8": {
            "occupancy": 1.542,
            "price": 1.388
          },
          "9": {
            "occupancy": 0.859,
            "price": 0.899
          },
          "10": {
            "occupancy": 1.022,
            "price": 1.016
          },
          "11": {
            "occupancy": 0.782,
            "price": 0.844
          },
          "12": {
            "occupancy": 2.068,
            "price": 1.765
          }
        }
      },
      "FRF3": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.649,
            "price": 0.749
          },
          "2": {
            "occupancy": 0.962,
            "price": 0.973
          },
          "3": {
            "occupancy": 0.552,
            "price": 0.679
          },
          "4": {
            "occupancy": 0.966,
            "price": 0.976
          },
          "5": {
            "occupancy": 1.041,
            "price": 1.029
          },
          "6": {
            "occupancy": 0.991,
            "price": 0.994
          },
          "7": {
            "occupancy": 1.442,
            "price": 1.316
          },
          "8": {
            "occupancy": 1.749,
            "price": 1.536
          },
          "9": {
            "occupancy": 0.796,
            "price": 0.854
          },
          "10": {
            "occupancy": 0.91,
            "price": 0.936
          },
          "11": {
            "occupancy": 0.581,
            "price": 0.7
          },
          "12": {
            "occupancy": 1.361,
            "price": 1.258
          }
        }
      },
      "FR10": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.719,
            "price": 0.799
          },
          "2": {
            "occupancy": 0.682,
            "price": 0.772
          },
          "3": {
            "occupancy": 0.829,
            "price": 0.878
          },
          "4": {
            "occupancy": 1.187,
            "price": 1.134
          },
          "5": {
            "occupancy": 1.123,
            "price": 1.088
          },
          "6": {
            "occupancy": 1.277,
            "price": 1.198
          },
          "7": {
            "occupancy": 1.234,
            "price": 1.168
          },
          "8": {
            "occupancy": 1.086,
            "price": 1.062
          },
          "9": {
            "occupancy": 1.003,
            "price": 1.002
          },
          "10": {
            "occupancy": 1.118,
            "price": 1.084
          },
          "11": {
            "occupancy": 0.777,
            "price": 0.84
          },
          "12": {
            "occupancy": 0.964,
            "price": 0.974
          }
        }
      },
      "FRK1": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.547,
            "price": 0.676
          },
          "2": {
            "occupancy": 1.09,
            "price": 1.064
          },
          "3": {
            "occupancy": 0.52,
            "price": 0.656
          },
          "4": {
            "occupancy": 0.848,
            "price": 0.891
          },
          "5": {
            "occupancy": 1.046,
            "price": 1.033
          },
          "6": {
            "occupancy": 0.839,
            "price": 0.885
          },
          "7": {
            "occupancy": 1.758,
            "price": 1.543
          },
          "8": {
            "occupancy": 2.45,
            "price": 2.038
          },
          "9": {
            "occupancy": 0.711,
            "price": 0.793
          },
          "10": {
            "occupancy": 0.768,
            "price": 0.834
          },
          "11": {
            "occupancy": 0.452,
            "price": 0.608
          },
          "12": {
            "occupancy": 0.972,
            "price": 0.98
          }
        }
      },
      "FRE1": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.48,
            "price": 0.628
          },
          "2": {
            "occupancy": 0.61,
            "price": 0.721
          },
          "3": {
            "occupancy": 0.625,
            "price": 0.732
          },
          "4": {
            "occupancy": 1.131,
            "price": 1.094
          },
          "5": {
            "occupancy": 1.171,
            "price": 1.122
          },
          "6": {
            "occupancy": 1.014,
            "price": 1.01
          },
          "7": {
            "occupancy": 1.679,
            "price": 1.486
          },
          "8": {
            "occupancy": 1.884,
            "price": 1.633
          },
          "9": {
            "occupancy": 0.894,
            "price": 0.924
          },
          "10": {
            "occupancy": 0.949,
            "price": 0.963
          },
          "11": {
            "occupancy": 0.646,
            "price": 0.747
          },
          "12": {
            "occupancy": 0.916,
            "price": 0.94
          }
        }
      },
      "FRB0": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.413,
            "price": 0.58
          },
          "2": {
            "occupancy": 0.504,
            "price": 0.645
          },
          "3": {
            "occupancy": 0.532,
            "price": 0.665
          },
          "4": {
            "occupancy": 1.137,
            "price": 1.098
          },
          "5": {
            "occupancy": 1.296,
            "price": 1.212
          },
          "6": {
            "occupancy": 1.088,
            "price": 1.063
          },
          "7": {
            "occupancy": 1.692,
            "price": 1.495
          },
          "8": {
            "occupancy": 2.022,
            "price": 1.732
          },
          "9": {
            "occupancy": 0.906,
            "price": 0.933
          },
          "10": {
            "occupancy": 0.984,
            "price": 0.989
          },
          "11": {
            "occupancy": 0.59,
            "price": 0.706
          },
          "12": {
            "occupancy": 0.835,
            "price": 0.882
          }
        }
      },
      "FRY5": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.62,
            "price": 0.728
          },
          "2": {
            "occupancy": 0.7,
            "price": 0.785
          },
          "3": {
            "occupancy": 0.669,
            "price": 0.763
          },
          "4": {
            "occupancy": 0.927,
            "price": 0.948
          },
          "5": {
            "occupancy": 1.065,
            "price": 1.047
          },
          "6": {
            "occupancy": 0.919,
            "price": 0.942
          },
          "7": {
            "occupancy": 1.044,
            "price": 1.032
          },
          "8": {
            "occupancy": 1.214,
            "price": 1.153
          },
          "9": {
            "occupancy": 1.046,
            "price": 1.033
          },
          "10": {
            "occupancy": 1.255,
            "price": 1.183
          },
          "11": {
            "occupancy": 1.353,
            "price": 1.253
          },
          "12": {
            "occupancy": 1.187,
            "price": 1.134
          }
        }
      },
      "FRC2": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 0.551,
            "price": 0.679
          },
          "2": {
            "occupancy": 0.927,
            "price": 0.948
          },
          "3": {
            "occupancy": 0.556,
            "price": 0.682
          },
          "4": {
            "occupancy": 0.861,
            "price": 0.9
          },
          "5": {
            "occupancy": 1.056,
            "price": 1.04
          },
          "6": {
            "occupancy": 0.991,
            "price": 0.994
          },
          "7": {
            "occupancy": 1.759,
            "price": 1.543
          },
          "8": {
            "occupancy": 2.068,
            "price": 1.765
          },
          "9": {
            "occupancy": 0.784,
            "price": 0.845
          },
          "10": {
            "occupancy": 0.835,
            "price": 0.882
          },
          "11": {
            "occupancy": 0.538,
            "price": 0.669
          },
          "12": {
            "occupancy": 1.073,
            "price": 1.052
          }
        }
      },
      "FRY1": {
        "year": "2025",
        "months": {
          "1": {
            "occupancy": 1.61,
            "price": 1.437
          },
          "2": {
            "occupancy": 1.734,
            "price": 1.526
          },
          "3": {
            "occupancy": 1.486,
            "price": 1.348
          },
          "4": {
            "occupancy": 1.371,
            "price": 1.266
          },
          "5": {
            "occupancy": 0.626,
            "price": 0.732
          },
          "6": {
            "occupancy": 0.514,
            "price": 0.652
          },
          "7": {
            "occupancy": 1.023,
            "price": 1.016
          },
          "8": {
            "occupancy": 0.922,
            "price": 0.944
          },
          "9": {
            "occupancy": 0.266,
            "price": 0.474
          },
          "10": {
            "occupancy": 0.461,
            "price": 0.614
          },
          "11": {
            "occupancy": 0.708,
            "price": 0.791
          },
          "12": {
            "occupancy": 1.279,
            "price": 1.2
          }
        }
      }
    },
    "cityNights": {
      "paris": {
        "name": "Paris",
        "nights": 26299564,
        "year": "2025"
      },
      "lyon": {
        "name": "Lyon",
        "nights": 2475930,
        "year": "2025"
      },
      "lille": {
        "name": "Lille",
        "nights": 1373994,
        "year": "2025"
      },
      "marseille": {
        "name": "Marseille",
        "nights": 3026253,
        "year": "2025"
      },
      "bordeaux": {
        "name": "Bordeaux",
        "nights": 1659485,
        "year": "2025"
      },
      "toulouse": {
        "name": "Toulouse",
        "nights": 1588676,
        "year": "2025"
      },
      "nantes": {
        "name": "Nantes",
        "nights": 703098,
        "year": "2025"
      },
      "nice": {
        "name": "Nice",
        "nights": 8697965,
        "year": "2025"
      },
      "strasbourg": {
        "name": "Strasbourg",
        "nights": 1362649,
        "year": "2025"
      },
      "rouen": {
        "name": "Rouen",
        "nights": 665611,
        "year": "2025"
      },
      "montpellier": {
        "name": "Montpellier",
        "nights": 1107916,
        "year": "2025"
      },
      "grenoble": {
        "name": "Grenoble",
        "nights": 553581,
        "year": "2025"
      },
      "tours": {
        "name": "Tours",
        "nights": 533447,
        "year": "2025"
      },
      "toulon": {
        "name": "Toulon",
        "nights": 1363444,
        "year": "2025"
      },
      "rennes": {
        "name": "Rennes",
        "nights": 436548,
        "year": "2025"
      },
      "reims": {
        "name": "Reims",
        "nights": 748972,
        "year": "2025"
      },
      "orleans": {
        "name": "Orléans",
        "nights": 425236,
        "year": "2025"
      },
      "nancy": {
        "name": "Nancy",
        "nights": 414619,
        "year": "2025"
      },
      "dijon": {
        "name": "Dijon",
        "nights": 665837,
        "year": "2025"
      },
      "aix en provence": {
        "name": "Aix-en-Provence",
        "nights": 698324,
        "year": "2025"
      },
      "annecy": {
        "name": "Annecy",
        "nights": 1197553,
        "year": "2025"
      },
      "bayonne": {
        "name": "Bayonne",
        "nights": 793464,
        "year": "2025"
      },
      "avignon": {
        "name": "Avignon",
        "nights": 675687,
        "year": "2025"
      },
      "frejus": {
        "name": "Fréjus",
        "nights": 1128922,
        "year": "2025"
      },
      "la rochelle": {
        "name": "La Rochelle",
        "nights": 822599,
        "year": "2025"
      },
      "colmar": {
        "name": "Colmar",
        "nights": 762029,
        "year": "2025"
      }
    },
    "anchors": {
      "marseille": {
        "name": "Marseille",
        "price": 97.0,
        "m2": 2943,
        "occupancy": 1.0,
        "occupancyTop": 1.0,
        "listings": 8767,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 68.6,
        "seasonality": {
          "1": {
            "occupancy": 0.716,
            "price": 0.908
          },
          "10": {
            "occupancy": 1.099,
            "price": 0.939
          },
          "11": {
            "occupancy": 0.905,
            "price": 0.911
          },
          "12": {
            "occupancy": 0.795,
            "price": 0.91
          },
          "2": {
            "occupancy": 0.824,
            "price": 0.906
          },
          "3": {
            "occupancy": 0.876,
            "price": 1.016
          },
          "4": {
            "occupancy": 1.106,
            "price": 1.065
          },
          "5": {
            "occupancy": 1.069,
            "price": 1.104
          },
          "6": {
            "occupancy": 0.949,
            "price": 1.128
          },
          "7": {
            "occupancy": 1.156,
            "price": 1.168
          },
          "8": {
            "occupancy": 1.363,
            "price": 0.999
          },
          "9": {
            "occupancy": 1.141,
            "price": 0.947
          }
        }
      },
      "toulouse": {
        "name": "Toulouse",
        "price": 65.2,
        "m2": 3295,
        "occupancy": 1.022,
        "occupancyTop": 1.0,
        "listings": 3878,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 74.2,
        "seasonality": {
          "1": {
            "occupancy": 0.864,
            "price": 0.934
          },
          "10": {
            "occupancy": 1.151,
            "price": 0.971
          },
          "11": {
            "occupancy": 1.033,
            "price": 0.944
          },
          "12": {
            "occupancy": 1.034,
            "price": 0.95
          },
          "2": {
            "occupancy": 0.964,
            "price": 0.925
          },
          "3": {
            "occupancy": 0.979,
            "price": 1.029
          },
          "4": {
            "occupancy": 1.03,
            "price": 1.065
          },
          "5": {
            "occupancy": 0.948,
            "price": 1.076
          },
          "6": {
            "occupancy": 0.882,
            "price": 1.084
          },
          "7": {
            "occupancy": 0.97,
            "price": 1.1
          },
          "8": {
            "occupancy": 1.059,
            "price": 0.955
          },
          "9": {
            "occupancy": 1.085,
            "price": 0.967
          }
        }
      },
      "nice": {
        "name": "Nice",
        "price": 127.0,
        "m2": 4638,
        "occupancy": 1.022,
        "occupancyTop": 1.015,
        "listings": 9856,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 94.3,
        "seasonality": {
          "1": {
            "occupancy": 0.636,
            "price": 0.88
          },
          "10": {
            "occupancy": 1.058,
            "price": 0.936
          },
          "11": {
            "occupancy": 0.75,
            "price": 0.881
          },
          "12": {
            "occupancy": 0.706,
            "price": 0.894
          },
          "2": {
            "occupancy": 0.822,
            "price": 0.896
          },
          "3": {
            "occupancy": 0.856,
            "price": 0.939
          },
          "4": {
            "occupancy": 1.042,
            "price": 1.007
          },
          "5": {
            "occupancy": 1.143,
            "price": 1.082
          },
          "6": {
            "occupancy": 1.068,
            "price": 1.166
          },
          "7": {
            "occupancy": 1.234,
            "price": 1.219
          },
          "8": {
            "occupancy": 1.399,
            "price": 1.085
          },
          "9": {
            "occupancy": 1.285,
            "price": 1.015
          }
        }
      },
      "nantes": {
        "name": "Nantes",
        "price": 68.6,
        "m2": 3621,
        "occupancy": 0.933,
        "occupancyTop": 0.941,
        "listings": 2103,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 79.3,
        "seasonality": {
          "1": {
            "occupancy": 0.885,
            "price": 0.947
          },
          "10": {
            "occupancy": 1.078,
            "price": 0.959
          },
          "11": {
            "occupancy": 1.047,
            "price": 0.944
          },
          "12": {
            "occupancy": 1.052,
            "price": 0.944
          },
          "2": {
            "occupancy": 0.924,
            "price": 0.947
          },
          "3": {
            "occupancy": 0.963,
            "price": 1.055
          },
          "4": {
            "occupancy": 0.974,
            "price": 1.065
          },
          "5": {
            "occupancy": 0.921,
            "price": 1.074
          },
          "6": {
            "occupancy": 0.97,
            "price": 1.091
          },
          "7": {
            "occupancy": 1.015,
            "price": 1.066
          },
          "8": {
            "occupancy": 1.06,
            "price": 0.955
          },
          "9": {
            "occupancy": 1.111,
            "price": 0.954
          }
        }
      },
      "montpellier": {
        "name": "Montpellier",
        "price": 72.9,
        "m2": 3351,
        "occupancy": 1.0,
        "occupancyTop": 0.985,
        "listings": 3241,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 75.1,
        "seasonality": {
          "1": {
            "occupancy": 0.815,
            "price": 0.928
          },
          "10": {
            "occupancy": 1.088,
            "price": 0.952
          },
          "11": {
            "occupancy": 1.037,
            "price": 0.932
          },
          "12": {
            "occupancy": 0.933,
            "price": 0.932
          },
          "2": {
            "occupancy": 0.887,
            "price": 0.924
          },
          "3": {
            "occupancy": 0.898,
            "price": 1.024
          },
          "4": {
            "occupancy": 1.013,
            "price": 1.048
          },
          "5": {
            "occupancy": 0.974,
            "price": 1.078
          },
          "6": {
            "occupancy": 0.894,
            "price": 1.09
          },
          "7": {
            "occupancy": 1.074,
            "price": 1.133
          },
          "8": {
            "occupancy": 1.253,
            "price": 0.999
          },
          "9": {
            "occupancy": 1.133,
            "price": 0.96
          }
        }
      },
      "strasbourg": {
        "name": "Strasbourg",
        "price": 104.7,
        "m2": 0,
        "occupancy": 1.044,
        "occupancyTop": 1.015,
        "listings": 2655,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": null,
        "seasonality": {
          "1": {
            "occupancy": 0.77,
            "price": 0.95
          },
          "10": {
            "occupancy": 1.137,
            "price": 0.941
          },
          "11": {
            "occupancy": 1.015,
            "price": 1.04
          },
          "12": {
            "occupancy": 1.38,
            "price": 1.353
          },
          "2": {
            "occupancy": 0.815,
            "price": 0.907
          },
          "3": {
            "occupancy": 0.88,
            "price": 0.947
          },
          "4": {
            "occupancy": 1.024,
            "price": 0.97
          },
          "5": {
            "occupancy": 1.012,
            "price": 1.019
          },
          "6": {
            "occupancy": 0.83,
            "price": 1.018
          },
          "7": {
            "occupancy": 0.959,
            "price": 1.023
          },
          "8": {
            "occupancy": 1.088,
            "price": 0.906
          },
          "9": {
            "occupancy": 1.089,
            "price": 0.925
          }
        }
      },
      "lille": {
        "name": "Lille",
        "price": 87.5,
        "m2": 3777,
        "occupancy": 0.978,
        "occupancyTop": 0.971,
        "listings": 1846,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 81.7,
        "seasonality": {
          "1": {
            "occupancy": 0.888,
            "price": 0.926
          },
          "10": {
            "occupancy": 1.079,
            "price": 0.961
          },
          "11": {
            "occupancy": 1.061,
            "price": 0.954
          },
          "12": {
            "occupancy": 1.096,
            "price": 0.974
          },
          "2": {
            "occupancy": 0.961,
            "price": 0.915
          },
          "3": {
            "occupancy": 1.018,
            "price": 1.083
          },
          "4": {
            "occupancy": 1.008,
            "price": 1.065
          },
          "5": {
            "occupancy": 0.949,
            "price": 1.058
          },
          "6": {
            "occupancy": 0.94,
            "price": 1.078
          },
          "7": {
            "occupancy": 0.96,
            "price": 1.059
          },
          "8": {
            "occupancy": 0.98,
            "price": 0.933
          },
          "9": {
            "occupancy": 1.059,
            "price": 0.993
          }
        }
      },
      "rennes": {
        "name": "Rennes",
        "price": 66.9,
        "m2": 3719,
        "occupancy": 1.067,
        "occupancyTop": 1.0,
        "listings": 1360,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 80.8,
        "seasonality": {
          "1": {
            "occupancy": 0.936,
            "price": 0.938
          },
          "10": {
            "occupancy": 1.206,
            "price": 0.989
          },
          "11": {
            "occupancy": 1.097,
            "price": 0.962
          },
          "12": {
            "occupancy": 1.007,
            "price": 0.964
          },
          "2": {
            "occupancy": 0.964,
            "price": 0.932
          },
          "3": {
            "occupancy": 1.005,
            "price": 1.041
          },
          "4": {
            "occupancy": 0.945,
            "price": 1.049
          },
          "5": {
            "occupancy": 0.858,
            "price": 1.056
          },
          "6": {
            "occupancy": 0.904,
            "price": 1.069
          },
          "7": {
            "occupancy": 0.949,
            "price": 1.049
          },
          "8": {
            "occupancy": 0.994,
            "price": 0.95
          },
          "9": {
            "occupancy": 1.135,
            "price": 1.001
          }
        }
      },
      "reims": {
        "name": "Reims",
        "price": 75.5,
        "m2": 2753,
        "occupancy": 0.822,
        "occupancyTop": 0.824,
        "listings": 1715,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 65.5,
        "seasonality": {
          "1": {
            "occupancy": 0.725,
            "price": 0.909
          },
          "10": {
            "occupancy": 1.099,
            "price": 0.97
          },
          "11": {
            "occupancy": 0.97,
            "price": 0.932
          },
          "12": {
            "occupancy": 1.127,
            "price": 0.958
          },
          "2": {
            "occupancy": 0.813,
            "price": 0.9
          },
          "3": {
            "occupancy": 0.852,
            "price": 0.993
          },
          "4": {
            "occupancy": 1.086,
            "price": 1.082
          },
          "5": {
            "occupancy": 1.036,
            "price": 1.107
          },
          "6": {
            "occupancy": 0.911,
            "price": 1.092
          },
          "7": {
            "occupancy": 1.027,
            "price": 1.118
          },
          "8": {
            "occupancy": 1.143,
            "price": 0.961
          },
          "9": {
            "occupancy": 1.211,
            "price": 0.977
          }
        }
      },
      "toulon": {
        "name": "Toulon",
        "price": 78.9,
        "m2": 2606,
        "occupancy": 0.756,
        "occupancyTop": 0.824,
        "listings": 1833,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 63.0,
        "seasonality": {
          "1": {
            "occupancy": 0.799,
            "price": 0.921
          },
          "10": {
            "occupancy": 1.04,
            "price": 0.941
          },
          "11": {
            "occupancy": 0.93,
            "price": 0.913
          },
          "12": {
            "occupancy": 0.905,
            "price": 0.916
          },
          "2": {
            "occupancy": 0.866,
            "price": 0.921
          },
          "3": {
            "occupancy": 0.809,
            "price": 0.998
          },
          "4": {
            "occupancy": 0.928,
            "price": 1.032
          },
          "5": {
            "occupancy": 0.887,
            "price": 1.063
          },
          "6": {
            "occupancy": 0.828,
            "price": 1.089
          },
          "7": {
            "occupancy": 1.232,
            "price": 1.187
          },
          "8": {
            "occupancy": 1.636,
            "price": 1.059
          },
          "9": {
            "occupancy": 1.14,
            "price": 0.962
          }
        }
      },
      "grenoble": {
        "name": "Grenoble",
        "price": 58.3,
        "m2": 2595,
        "occupancy": 0.911,
        "occupancyTop": 0.926,
        "listings": 1338,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 62.8,
        "seasonality": {
          "1": {
            "occupancy": 0.947,
            "price": 0.966
          },
          "10": {
            "occupancy": 1.105,
            "price": 0.969
          },
          "11": {
            "occupancy": 1.066,
            "price": 0.959
          },
          "12": {
            "occupancy": 1.062,
            "price": 0.982
          },
          "2": {
            "occupancy": 1.072,
            "price": 0.964
          },
          "3": {
            "occupancy": 1.043,
            "price": 1.041
          },
          "4": {
            "occupancy": 0.956,
            "price": 1.035
          },
          "5": {
            "occupancy": 0.849,
            "price": 1.043
          },
          "6": {
            "occupancy": 0.854,
            "price": 1.055
          },
          "7": {
            "occupancy": 0.922,
            "price": 1.079
          },
          "8": {
            "occupancy": 0.991,
            "price": 0.945
          },
          "9": {
            "occupancy": 1.133,
            "price": 0.961
          }
        }
      },
      "dijon": {
        "name": "Dijon",
        "price": 66.9,
        "m2": 2714,
        "occupancy": 0.889,
        "occupancyTop": 0.897,
        "listings": 1698,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 64.8,
        "seasonality": {
          "1": {
            "occupancy": 0.786,
            "price": 0.919
          },
          "10": {
            "occupancy": 1.18,
            "price": 0.97
          },
          "11": {
            "occupancy": 1.042,
            "price": 0.941
          },
          "12": {
            "occupancy": 0.992,
            "price": 0.941
          },
          "2": {
            "occupancy": 0.871,
            "price": 0.911
          },
          "3": {
            "occupancy": 0.89,
            "price": 1.004
          },
          "4": {
            "occupancy": 1.029,
            "price": 1.068
          },
          "5": {
            "occupancy": 0.992,
            "price": 1.088
          },
          "6": {
            "occupancy": 0.934,
            "price": 1.093
          },
          "7": {
            "occupancy": 1.032,
            "price": 1.125
          },
          "8": {
            "occupancy": 1.13,
            "price": 0.975
          },
          "9": {
            "occupancy": 1.121,
            "price": 0.965
          }
        }
      },
      "angers": {
        "name": "Angers",
        "price": 64.3,
        "m2": 3163,
        "occupancy": 1.089,
        "occupancyTop": 1.0,
        "listings": 1157,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 72.1,
        "seasonality": {
          "1": {
            "occupancy": 0.992,
            "price": 0.945
          },
          "10": {
            "occupancy": 1.16,
            "price": 0.969
          },
          "11": {
            "occupancy": 1.076,
            "price": 0.95
          },
          "12": {
            "occupancy": 1.104,
            "price": 0.955
          },
          "2": {
            "occupancy": 0.907,
            "price": 0.925
          },
          "3": {
            "occupancy": 0.935,
            "price": 1.031
          },
          "4": {
            "occupancy": 0.878,
            "price": 1.062
          },
          "5": {
            "occupancy": 0.888,
            "price": 1.081
          },
          "6": {
            "occupancy": 0.967,
            "price": 1.09
          },
          "7": {
            "occupancy": 0.982,
            "price": 1.075
          },
          "8": {
            "occupancy": 0.998,
            "price": 0.959
          },
          "9": {
            "occupancy": 1.11,
            "price": 0.958
          }
        }
      },
      "nimes": {
        "name": "Nîmes",
        "price": 79.8,
        "m2": 2120,
        "occupancy": 0.711,
        "occupancyTop": 0.794,
        "listings": 1143,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 54.5,
        "seasonality": {
          "1": {
            "occupancy": 0.826,
            "price": 0.907
          },
          "10": {
            "occupancy": 1.016,
            "price": 0.919
          },
          "11": {
            "occupancy": 0.915,
            "price": 0.9
          },
          "12": {
            "occupancy": 0.855,
            "price": 0.901
          },
          "2": {
            "occupancy": 0.859,
            "price": 0.906
          },
          "3": {
            "occupancy": 0.86,
            "price": 1.025
          },
          "4": {
            "occupancy": 1.008,
            "price": 1.066
          },
          "5": {
            "occupancy": 0.985,
            "price": 1.153
          },
          "6": {
            "occupancy": 0.941,
            "price": 1.136
          },
          "7": {
            "occupancy": 1.185,
            "price": 1.174
          },
          "8": {
            "occupancy": 1.429,
            "price": 0.965
          },
          "9": {
            "occupancy": 1.121,
            "price": 0.948
          }
        }
      },
      "aix-en-provence": {
        "name": "Aix-en-Provence",
        "price": 99.5,
        "m2": 4797,
        "occupancy": 0.956,
        "occupancyTop": 0.985,
        "listings": 2342,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 96.5,
        "seasonality": {
          "1": {
            "occupancy": 0.737,
            "price": 0.922
          },
          "10": {
            "occupancy": 1.138,
            "price": 0.943
          },
          "11": {
            "occupancy": 0.863,
            "price": 0.924
          },
          "12": {
            "occupancy": 0.829,
            "price": 0.925
          },
          "2": {
            "occupancy": 0.832,
            "price": 0.922
          },
          "3": {
            "occupancy": 0.896,
            "price": 1.035
          },
          "4": {
            "occupancy": 1.03,
            "price": 1.06
          },
          "5": {
            "occupancy": 1.088,
            "price": 1.088
          },
          "6": {
            "occupancy": 1.022,
            "price": 1.109
          },
          "7": {
            "occupancy": 1.106,
            "price": 1.131
          },
          "8": {
            "occupancy": 1.19,
            "price": 0.98
          },
          "9": {
            "occupancy": 1.27,
            "price": 0.959
          }
        }
      },
      "saint-etienne": {
        "name": "Saint-Étienne",
        "price": 51.4,
        "m2": 1219,
        "occupancy": 0.778,
        "occupancyTop": 0.853,
        "listings": 860,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 37.0,
        "seasonality": {
          "1": {
            "occupancy": 0.984,
            "price": 0.943
          },
          "10": {
            "occupancy": 1.121,
            "price": 0.964
          },
          "11": {
            "occupancy": 1.1,
            "price": 0.954
          },
          "12": {
            "occupancy": 1.096,
            "price": 0.953
          },
          "2": {
            "occupancy": 0.988,
            "price": 0.938
          },
          "3": {
            "occupancy": 1.014,
            "price": 1.025
          },
          "4": {
            "occupancy": 0.959,
            "price": 1.064
          },
          "5": {
            "occupancy": 0.864,
            "price": 1.082
          },
          "6": {
            "occupancy": 0.856,
            "price": 1.084
          },
          "7": {
            "occupancy": 0.92,
            "price": 1.091
          },
          "8": {
            "occupancy": 0.984,
            "price": 0.948
          },
          "9": {
            "occupancy": 1.116,
            "price": 0.954
          }
        }
      },
      "clermont-ferrand": {
        "name": "Clermont-Ferrand",
        "price": 61.7,
        "m2": 2143,
        "occupancy": 0.8,
        "occupancyTop": 0.853,
        "listings": 1076,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 54.9,
        "seasonality": {
          "1": {
            "occupancy": 0.83,
            "price": 0.914
          },
          "10": {
            "occupancy": 1.152,
            "price": 0.979
          },
          "11": {
            "occupancy": 1.027,
            "price": 0.923
          },
          "12": {
            "occupancy": 1.018,
            "price": 0.92
          },
          "2": {
            "occupancy": 0.981,
            "price": 0.917
          },
          "3": {
            "occupancy": 0.837,
            "price": 1.008
          },
          "4": {
            "occupancy": 0.917,
            "price": 1.054
          },
          "5": {
            "occupancy": 0.913,
            "price": 1.117
          },
          "6": {
            "occupancy": 0.856,
            "price": 1.082
          },
          "7": {
            "occupancy": 1.077,
            "price": 1.149
          },
          "8": {
            "occupancy": 1.298,
            "price": 0.987
          },
          "9": {
            "occupancy": 1.097,
            "price": 0.949
          }
        }
      },
      "le-havre": {
        "name": "Le Havre",
        "price": 64.3,
        "m2": 2326,
        "occupancy": 0.822,
        "occupancyTop": 0.868,
        "listings": 1110,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 58.2,
        "seasonality": {
          "1": {
            "occupancy": 0.726,
            "price": 0.903
          },
          "10": {
            "occupancy": 1.174,
            "price": 1.008
          },
          "11": {
            "occupancy": 0.922,
            "price": 0.922
          },
          "12": {
            "occupancy": 0.87,
            "price": 0.922
          },
          "2": {
            "occupancy": 0.863,
            "price": 0.894
          },
          "3": {
            "occupancy": 0.945,
            "price": 0.992
          },
          "4": {
            "occupancy": 0.914,
            "price": 1.056
          },
          "5": {
            "occupancy": 0.917,
            "price": 1.106
          },
          "6": {
            "occupancy": 0.853,
            "price": 1.078
          },
          "7": {
            "occupancy": 1.174,
            "price": 1.189
          },
          "8": {
            "occupancy": 1.494,
            "price": 0.996
          },
          "9": {
            "occupancy": 1.147,
            "price": 0.934
          }
        }
      },
      "brest": {
        "name": "Brest",
        "price": 57.5,
        "m2": 2087,
        "occupancy": 0.978,
        "occupancyTop": 0.941,
        "listings": 960,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 53.9,
        "seasonality": {
          "1": {
            "occupancy": 0.865,
            "price": 0.926
          },
          "10": {
            "occupancy": 1.134,
            "price": 0.935
          },
          "11": {
            "occupancy": 1.042,
            "price": 0.925
          },
          "12": {
            "occupancy": 0.968,
            "price": 0.93
          },
          "2": {
            "occupancy": 0.956,
            "price": 0.921
          },
          "3": {
            "occupancy": 0.922,
            "price": 1.068
          },
          "4": {
            "occupancy": 0.912,
            "price": 1.073
          },
          "5": {
            "occupancy": 0.83,
            "price": 1.088
          },
          "6": {
            "occupancy": 0.857,
            "price": 1.087
          },
          "7": {
            "occupancy": 1.102,
            "price": 1.149
          },
          "8": {
            "occupancy": 1.347,
            "price": 0.969
          },
          "9": {
            "occupancy": 1.064,
            "price": 0.928
          }
        }
      },
      "tours": {
        "name": "Tours",
        "price": 65.2,
        "m2": 2892,
        "occupancy": 0.867,
        "occupancyTop": 0.897,
        "listings": 1242,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 67.8,
        "seasonality": {
          "1": {
            "occupancy": 0.796,
            "price": 0.911
          },
          "10": {
            "occupancy": 1.081,
            "price": 0.951
          },
          "11": {
            "occupancy": 0.94,
            "price": 0.925
          },
          "12": {
            "occupancy": 0.996,
            "price": 0.932
          },
          "2": {
            "occupancy": 0.875,
            "price": 0.906
          },
          "3": {
            "occupancy": 0.907,
            "price": 1.007
          },
          "4": {
            "occupancy": 1.006,
            "price": 1.076
          },
          "5": {
            "occupancy": 1.032,
            "price": 1.108
          },
          "6": {
            "occupancy": 0.955,
            "price": 1.126
          },
          "7": {
            "occupancy": 1.073,
            "price": 1.134
          },
          "8": {
            "occupancy": 1.191,
            "price": 0.978
          },
          "9": {
            "occupancy": 1.149,
            "price": 0.946
          }
        }
      },
      "orleans": {
        "name": "Orléans",
        "price": 59.2,
        "m2": 2577,
        "occupancy": 0.889,
        "occupancyTop": 0.897,
        "listings": 955,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 62.5,
        "seasonality": {
          "1": {
            "occupancy": 0.781,
            "price": 0.928
          },
          "10": {
            "occupancy": 1.058,
            "price": 0.963
          },
          "11": {
            "occupancy": 1.009,
            "price": 0.946
          },
          "12": {
            "occupancy": 1.018,
            "price": 0.945
          },
          "2": {
            "occupancy": 0.838,
            "price": 0.92
          },
          "3": {
            "occupancy": 0.912,
            "price": 1.005
          },
          "4": {
            "occupancy": 1.004,
            "price": 1.061
          },
          "5": {
            "occupancy": 0.972,
            "price": 1.085
          },
          "6": {
            "occupancy": 1.028,
            "price": 1.089
          },
          "7": {
            "occupancy": 1.103,
            "price": 1.107
          },
          "8": {
            "occupancy": 1.178,
            "price": 0.984
          },
          "9": {
            "occupancy": 1.099,
            "price": 0.966
          }
        }
      },
      "rouen": {
        "name": "Rouen",
        "price": 64.3,
        "m2": 2821,
        "occupancy": 0.867,
        "occupancyTop": 0.897,
        "listings": 1430,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 66.6,
        "seasonality": {
          "1": {
            "occupancy": 0.833,
            "price": 0.941
          },
          "10": {
            "occupancy": 1.138,
            "price": 0.972
          },
          "11": {
            "occupancy": 1.008,
            "price": 0.954
          },
          "12": {
            "occupancy": 1.05,
            "price": 0.957
          },
          "2": {
            "occupancy": 0.87,
            "price": 0.938
          },
          "3": {
            "occupancy": 0.886,
            "price": 1.018
          },
          "4": {
            "occupancy": 1.032,
            "price": 1.047
          },
          "5": {
            "occupancy": 0.937,
            "price": 1.071
          },
          "6": {
            "occupancy": 0.879,
            "price": 1.058
          },
          "7": {
            "occupancy": 1.041,
            "price": 1.095
          },
          "8": {
            "occupancy": 1.203,
            "price": 0.982
          },
          "9": {
            "occupancy": 1.121,
            "price": 0.968
          }
        }
      },
      "caen": {
        "name": "Caen",
        "price": 70.3,
        "m2": 2848,
        "occupancy": 0.933,
        "occupancyTop": 0.941,
        "listings": 1009,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 67.0,
        "seasonality": {
          "1": {
            "occupancy": 0.812,
            "price": 0.924
          },
          "10": {
            "occupancy": 1.136,
            "price": 0.975
          },
          "11": {
            "occupancy": 0.989,
            "price": 0.944
          },
          "12": {
            "occupancy": 0.974,
            "price": 0.94
          },
          "2": {
            "occupancy": 0.933,
            "price": 0.926
          },
          "3": {
            "occupancy": 0.902,
            "price": 0.974
          },
          "4": {
            "occupancy": 0.941,
            "price": 1.033
          },
          "5": {
            "occupancy": 0.928,
            "price": 1.079
          },
          "6": {
            "occupancy": 0.822,
            "price": 1.083
          },
          "7": {
            "occupancy": 1.069,
            "price": 1.119
          },
          "8": {
            "occupancy": 1.316,
            "price": 1.015
          },
          "9": {
            "occupancy": 1.177,
            "price": 0.986
          }
        }
      },
      "metz": {
        "name": "Metz",
        "price": 75.5,
        "m2": 0,
        "occupancy": 0.889,
        "occupancyTop": 0.897,
        "listings": 728,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": null,
        "seasonality": {
          "1": {
            "occupancy": 0.745,
            "price": 0.936
          },
          "10": {
            "occupancy": 1.132,
            "price": 0.973
          },
          "11": {
            "occupancy": 1.049,
            "price": 0.962
          },
          "12": {
            "occupancy": 1.238,
            "price": 1.024
          },
          "2": {
            "occupancy": 0.884,
            "price": 0.922
          },
          "3": {
            "occupancy": 0.897,
            "price": 0.997
          },
          "4": {
            "occupancy": 1.016,
            "price": 1.037
          },
          "5": {
            "occupancy": 1.009,
            "price": 1.075
          },
          "6": {
            "occupancy": 0.866,
            "price": 1.066
          },
          "7": {
            "occupancy": 0.989,
            "price": 1.083
          },
          "8": {
            "occupancy": 1.113,
            "price": 0.97
          },
          "9": {
            "occupancy": 1.063,
            "price": 0.955
          }
        }
      },
      "nancy": {
        "name": "Nancy",
        "price": 66.0,
        "m2": 2328,
        "occupancy": 0.889,
        "occupancyTop": 0.882,
        "listings": 1012,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 58.2,
        "seasonality": {
          "1": {
            "occupancy": 0.858,
            "price": 0.942
          },
          "10": {
            "occupancy": 1.105,
            "price": 0.98
          },
          "11": {
            "occupancy": 0.992,
            "price": 0.962
          },
          "12": {
            "occupancy": 1.166,
            "price": 0.998
          },
          "2": {
            "occupancy": 0.876,
            "price": 0.926
          },
          "3": {
            "occupancy": 0.916,
            "price": 1.015
          },
          "4": {
            "occupancy": 0.953,
            "price": 1.042
          },
          "5": {
            "occupancy": 0.942,
            "price": 1.066
          },
          "6": {
            "occupancy": 0.932,
            "price": 1.077
          },
          "7": {
            "occupancy": 1.009,
            "price": 1.054
          },
          "8": {
            "occupancy": 1.086,
            "price": 0.965
          },
          "9": {
            "occupancy": 1.166,
            "price": 0.974
          }
        }
      },
      "mulhouse": {
        "name": "Mulhouse",
        "price": 68.6,
        "m2": 0,
        "occupancy": 0.756,
        "occupancyTop": 0.794,
        "listings": 930,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": null,
        "seasonality": {
          "1": {
            "occupancy": 0.694,
            "price": 0.919
          },
          "10": {
            "occupancy": 1.083,
            "price": 0.926
          },
          "11": {
            "occupancy": 0.96,
            "price": 0.971
          },
          "12": {
            "occupancy": 1.506,
            "price": 1.132
          },
          "2": {
            "occupancy": 0.889,
            "price": 0.89
          },
          "3": {
            "occupancy": 0.902,
            "price": 0.971
          },
          "4": {
            "occupancy": 0.9,
            "price": 1.01
          },
          "5": {
            "occupancy": 0.926,
            "price": 1.083
          },
          "6": {
            "occupancy": 0.787,
            "price": 1.072
          },
          "7": {
            "occupancy": 1.026,
            "price": 1.165
          },
          "8": {
            "occupancy": 1.265,
            "price": 0.955
          },
          "9": {
            "occupancy": 1.063,
            "price": 0.907
          }
        }
      },
      "colmar": {
        "name": "Colmar",
        "price": 117.6,
        "m2": 0,
        "occupancy": 0.889,
        "occupancyTop": 0.912,
        "listings": 1318,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": null,
        "seasonality": {
          "1": {
            "occupancy": 0.605,
            "price": 0.924
          },
          "10": {
            "occupancy": 1.114,
            "price": 0.899
          },
          "11": {
            "occupancy": 0.946,
            "price": 1.038
          },
          "12": {
            "occupancy": 1.535,
            "price": 1.478
          },
          "2": {
            "occupancy": 0.698,
            "price": 0.858
          },
          "3": {
            "occupancy": 0.759,
            "price": 0.891
          },
          "4": {
            "occupancy": 0.94,
            "price": 0.958
          },
          "5": {
            "occupancy": 0.991,
            "price": 1.036
          },
          "6": {
            "occupancy": 0.862,
            "price": 1.011
          },
          "7": {
            "occupancy": 1.095,
            "price": 1.086
          },
          "8": {
            "occupancy": 1.327,
            "price": 0.93
          },
          "9": {
            "occupancy": 1.129,
            "price": 0.892
          }
        }
      },
      "amiens": {
        "name": "Amiens",
        "price": 65.2,
        "m2": 2656,
        "occupancy": 0.8,
        "occupancyTop": 0.824,
        "listings": 799,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 63.8,
        "seasonality": {
          "1": {
            "occupancy": 0.84,
            "price": 0.909
          },
          "10": {
            "occupancy": 0.999,
            "price": 0.971
          },
          "11": {
            "occupancy": 0.972,
            "price": 0.94
          },
          "12": {
            "occupancy": 1.217,
            "price": 0.963
          },
          "2": {
            "occupancy": 0.901,
            "price": 0.901
          },
          "3": {
            "occupancy": 0.964,
            "price": 0.994
          },
          "4": {
            "occupancy": 1.0,
            "price": 1.077
          },
          "5": {
            "occupancy": 0.954,
            "price": 1.096
          },
          "6": {
            "occupancy": 0.915,
            "price": 1.085
          },
          "7": {
            "occupancy": 1.046,
            "price": 1.123
          },
          "8": {
            "occupancy": 1.177,
            "price": 0.977
          },
          "9": {
            "occupancy": 1.014,
            "price": 0.964
          }
        }
      },
      "limoges": {
        "name": "Limoges",
        "price": 53.2,
        "m2": 1582,
        "occupancy": 0.844,
        "occupancyTop": 0.868,
        "listings": 659,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 44.4,
        "seasonality": {
          "1": {
            "occupancy": 0.859,
            "price": 0.937
          },
          "10": {
            "occupancy": 1.083,
            "price": 0.947
          },
          "11": {
            "occupancy": 1.026,
            "price": 0.942
          },
          "12": {
            "occupancy": 1.043,
            "price": 0.943
          },
          "2": {
            "occupancy": 1.012,
            "price": 0.933
          },
          "3": {
            "occupancy": 1.03,
            "price": 1.033
          },
          "4": {
            "occupancy": 0.985,
            "price": 1.077
          },
          "5": {
            "occupancy": 0.924,
            "price": 1.086
          },
          "6": {
            "occupancy": 0.871,
            "price": 1.088
          },
          "7": {
            "occupancy": 0.983,
            "price": 1.117
          },
          "8": {
            "occupancy": 1.096,
            "price": 0.954
          },
          "9": {
            "occupancy": 1.089,
            "price": 0.943
          }
        }
      },
      "perpignan": {
        "name": "Perpignan",
        "price": 66.9,
        "m2": 1503,
        "occupancy": 0.689,
        "occupancyTop": 0.765,
        "listings": 1114,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 42.9,
        "seasonality": {
          "1": {
            "occupancy": 0.763,
            "price": 0.926
          },
          "10": {
            "occupancy": 0.998,
            "price": 0.933
          },
          "11": {
            "occupancy": 0.957,
            "price": 0.92
          },
          "12": {
            "occupancy": 1.083,
            "price": 0.931
          },
          "2": {
            "occupancy": 0.856,
            "price": 0.927
          },
          "3": {
            "occupancy": 0.838,
            "price": 1.029
          },
          "4": {
            "occupancy": 0.886,
            "price": 1.046
          },
          "5": {
            "occupancy": 0.837,
            "price": 1.06
          },
          "6": {
            "occupancy": 0.782,
            "price": 1.078
          },
          "7": {
            "occupancy": 1.227,
            "price": 1.169
          },
          "8": {
            "occupancy": 1.671,
            "price": 1.031
          },
          "9": {
            "occupancy": 1.101,
            "price": 0.95
          }
        }
      },
      "besancon": {
        "name": "Besançon",
        "price": 60.9,
        "m2": 2177,
        "occupancy": 0.933,
        "occupancyTop": 0.926,
        "listings": 649,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 55.6,
        "seasonality": {
          "1": {
            "occupancy": 0.905,
            "price": 0.955
          },
          "10": {
            "occupancy": 1.156,
            "price": 0.964
          },
          "11": {
            "occupancy": 1.092,
            "price": 0.967
          },
          "12": {
            "occupancy": 1.044,
            "price": 0.977
          },
          "2": {
            "occupancy": 0.897,
            "price": 0.949
          },
          "3": {
            "occupancy": 0.839,
            "price": 1.017
          },
          "4": {
            "occupancy": 0.852,
            "price": 1.035
          },
          "5": {
            "occupancy": 0.934,
            "price": 1.055
          },
          "6": {
            "occupancy": 0.926,
            "price": 1.054
          },
          "7": {
            "occupancy": 1.038,
            "price": 1.095
          },
          "8": {
            "occupancy": 1.151,
            "price": 0.971
          },
          "9": {
            "occupancy": 1.165,
            "price": 0.962
          }
        }
      },
      "le-mans": {
        "name": "Le Mans",
        "price": 104.7,
        "m2": 1875,
        "occupancy": 0.511,
        "occupancyTop": 0.662,
        "listings": 2116,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 50.0,
        "seasonality": {
          "1": {
            "occupancy": 0.89,
            "price": 0.896
          },
          "10": {
            "occupancy": 0.954,
            "price": 0.921
          },
          "11": {
            "occupancy": 0.994,
            "price": 0.901
          },
          "12": {
            "occupancy": 1.064,
            "price": 0.903
          },
          "2": {
            "occupancy": 0.932,
            "price": 0.888
          },
          "3": {
            "occupancy": 0.931,
            "price": 1.05
          },
          "4": {
            "occupancy": 0.969,
            "price": 1.123
          },
          "5": {
            "occupancy": 0.973,
            "price": 1.142
          },
          "6": {
            "occupancy": 0.925,
            "price": 1.224
          },
          "7": {
            "occupancy": 1.055,
            "price": 1.14
          },
          "8": {
            "occupancy": 1.186,
            "price": 0.902
          },
          "9": {
            "occupancy": 1.127,
            "price": 0.911
          }
        }
      },
      "poitiers": {
        "name": "Poitiers",
        "price": 58.3,
        "m2": 2203,
        "occupancy": 0.889,
        "occupancyTop": 0.912,
        "listings": 694,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 56.0,
        "seasonality": {
          "1": {
            "occupancy": 0.746,
            "price": 0.933
          },
          "10": {
            "occupancy": 1.18,
            "price": 0.955
          },
          "11": {
            "occupancy": 0.973,
            "price": 0.93
          },
          "12": {
            "occupancy": 0.981,
            "price": 0.931
          },
          "2": {
            "occupancy": 0.897,
            "price": 0.936
          },
          "3": {
            "occupancy": 1.01,
            "price": 1.042
          },
          "4": {
            "occupancy": 1.064,
            "price": 1.084
          },
          "5": {
            "occupancy": 0.956,
            "price": 1.081
          },
          "6": {
            "occupancy": 0.862,
            "price": 1.091
          },
          "7": {
            "occupancy": 1.045,
            "price": 1.113
          },
          "8": {
            "occupancy": 1.228,
            "price": 0.966
          },
          "9": {
            "occupancy": 1.056,
            "price": 0.939
          }
        }
      },
      "pau": {
        "name": "Pau",
        "price": 57.5,
        "m2": 2085,
        "occupancy": 0.844,
        "occupancyTop": 0.868,
        "listings": 696,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 53.9,
        "seasonality": {
          "1": {
            "occupancy": 0.831,
            "price": 0.95
          },
          "10": {
            "occupancy": 1.15,
            "price": 0.943
          },
          "11": {
            "occupancy": 1.004,
            "price": 0.919
          },
          "12": {
            "occupancy": 1.109,
            "price": 0.938
          },
          "2": {
            "occupancy": 0.928,
            "price": 0.935
          },
          "3": {
            "occupancy": 0.945,
            "price": 1.034
          },
          "4": {
            "occupancy": 0.978,
            "price": 1.08
          },
          "5": {
            "occupancy": 0.807,
            "price": 1.087
          },
          "6": {
            "occupancy": 0.807,
            "price": 1.094
          },
          "7": {
            "occupancy": 1.034,
            "price": 1.134
          },
          "8": {
            "occupancy": 1.261,
            "price": 0.961
          },
          "9": {
            "occupancy": 1.144,
            "price": 0.926
          }
        }
      },
      "avignon": {
        "name": "Avignon",
        "price": 89.2,
        "m2": 2287,
        "occupancy": 0.711,
        "occupancyTop": 0.824,
        "listings": 2536,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 57.5,
        "seasonality": {
          "1": {
            "occupancy": 0.73,
            "price": 0.905
          },
          "10": {
            "occupancy": 1.153,
            "price": 0.917
          },
          "11": {
            "occupancy": 0.924,
            "price": 0.892
          },
          "12": {
            "occupancy": 0.826,
            "price": 0.909
          },
          "2": {
            "occupancy": 0.907,
            "price": 0.899
          },
          "3": {
            "occupancy": 0.881,
            "price": 0.984
          },
          "4": {
            "occupancy": 1.106,
            "price": 1.033
          },
          "5": {
            "occupancy": 1.068,
            "price": 1.057
          },
          "6": {
            "occupancy": 0.952,
            "price": 1.094
          },
          "7": {
            "occupancy": 1.071,
            "price": 1.404
          },
          "8": {
            "occupancy": 1.189,
            "price": 0.967
          },
          "9": {
            "occupancy": 1.193,
            "price": 0.939
          }
        }
      },
      "annecy": {
        "name": "Annecy",
        "price": 119.3,
        "m2": 5155,
        "occupancy": 1.022,
        "occupancyTop": 1.0,
        "listings": 3177,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 101.5,
        "seasonality": {
          "1": {
            "occupancy": 0.658,
            "price": 0.935
          },
          "10": {
            "occupancy": 1.012,
            "price": 0.843
          },
          "11": {
            "occupancy": 0.833,
            "price": 0.826
          },
          "12": {
            "occupancy": 0.957,
            "price": 0.92
          },
          "2": {
            "occupancy": 0.833,
            "price": 0.91
          },
          "3": {
            "occupancy": 0.858,
            "price": 0.963
          },
          "4": {
            "occupancy": 1.006,
            "price": 1.03
          },
          "5": {
            "occupancy": 1.08,
            "price": 1.082
          },
          "6": {
            "occupancy": 0.969,
            "price": 1.262
          },
          "7": {
            "occupancy": 1.192,
            "price": 1.243
          },
          "8": {
            "occupancy": 1.416,
            "price": 1.108
          },
          "9": {
            "occupancy": 1.185,
            "price": 0.878
          }
        }
      },
      "la-rochelle": {
        "name": "La Rochelle",
        "price": 89.2,
        "m2": 4960,
        "occupancy": 0.867,
        "occupancyTop": 0.897,
        "listings": 2861,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 98.8,
        "seasonality": {
          "1": {
            "occupancy": 0.689,
            "price": 0.923
          },
          "10": {
            "occupancy": 1.052,
            "price": 0.935
          },
          "11": {
            "occupancy": 0.871,
            "price": 0.925
          },
          "12": {
            "occupancy": 0.864,
            "price": 0.923
          },
          "2": {
            "occupancy": 0.827,
            "price": 0.923
          },
          "3": {
            "occupancy": 0.83,
            "price": 1.018
          },
          "4": {
            "occupancy": 1.025,
            "price": 1.057
          },
          "5": {
            "occupancy": 1.007,
            "price": 1.081
          },
          "6": {
            "occupancy": 0.904,
            "price": 1.088
          },
          "7": {
            "occupancy": 1.209,
            "price": 1.172
          },
          "8": {
            "occupancy": 1.513,
            "price": 1.004
          },
          "9": {
            "occupancy": 1.208,
            "price": 0.951
          }
        }
      },
      "saint-malo": {
        "name": "Saint-Malo",
        "price": 106.4,
        "m2": 4547,
        "occupancy": 0.889,
        "occupancyTop": 0.897,
        "listings": 1858,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 93.0,
        "seasonality": {
          "1": {
            "occupancy": 0.602,
            "price": 0.906
          },
          "10": {
            "occupancy": 1.059,
            "price": 0.94
          },
          "11": {
            "occupancy": 0.773,
            "price": 0.909
          },
          "12": {
            "occupancy": 0.774,
            "price": 0.921
          },
          "2": {
            "occupancy": 0.768,
            "price": 0.904
          },
          "3": {
            "occupancy": 0.798,
            "price": 0.978
          },
          "4": {
            "occupancy": 1.034,
            "price": 1.062
          },
          "5": {
            "occupancy": 1.074,
            "price": 1.091
          },
          "6": {
            "occupancy": 0.974,
            "price": 1.087
          },
          "7": {
            "occupancy": 1.316,
            "price": 1.196
          },
          "8": {
            "occupancy": 1.658,
            "price": 1.049
          },
          "9": {
            "occupancy": 1.168,
            "price": 0.956
          }
        }
      },
      "cannes": {
        "name": "Cannes",
        "price": 169.9,
        "m2": 5460,
        "occupancy": 0.578,
        "occupancyTop": 0.662,
        "listings": 8370,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 105.7,
        "seasonality": {
          "1": {
            "occupancy": 0.623,
            "price": 0.845
          },
          "10": {
            "occupancy": 0.896,
            "price": 0.91
          },
          "11": {
            "occupancy": 0.744,
            "price": 0.842
          },
          "12": {
            "occupancy": 0.773,
            "price": 0.859
          },
          "2": {
            "occupancy": 0.785,
            "price": 0.87
          },
          "3": {
            "occupancy": 0.703,
            "price": 1.116
          },
          "4": {
            "occupancy": 0.942,
            "price": 0.975
          },
          "5": {
            "occupancy": 1.1,
            "price": 1.27
          },
          "6": {
            "occupancy": 1.051,
            "price": 1.214
          },
          "7": {
            "occupancy": 1.388,
            "price": 1.147
          },
          "8": {
            "occupancy": 1.726,
            "price": 1.017
          },
          "9": {
            "occupancy": 1.268,
            "price": 0.935
          }
        }
      },
      "antibes": {
        "name": "Antibes",
        "price": 128.7,
        "m2": 4998,
        "occupancy": 0.8,
        "occupancyTop": 0.868,
        "listings": 4196,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 99.3,
        "seasonality": {
          "1": {
            "occupancy": 0.554,
            "price": 0.902
          },
          "10": {
            "occupancy": 1.021,
            "price": 0.927
          },
          "11": {
            "occupancy": 0.754,
            "price": 0.883
          },
          "12": {
            "occupancy": 0.672,
            "price": 0.892
          },
          "2": {
            "occupancy": 0.796,
            "price": 0.908
          },
          "3": {
            "occupancy": 0.75,
            "price": 0.965
          },
          "4": {
            "occupancy": 0.966,
            "price": 1.0
          },
          "5": {
            "occupancy": 1.059,
            "price": 1.066
          },
          "6": {
            "occupancy": 1.13,
            "price": 1.13
          },
          "7": {
            "occupancy": 1.376,
            "price": 1.225
          },
          "8": {
            "occupancy": 1.622,
            "price": 1.109
          },
          "9": {
            "occupancy": 1.3,
            "price": 0.993
          }
        }
      },
      "menton": {
        "name": "Menton",
        "price": 123.6,
        "m2": 4800,
        "occupancy": 0.911,
        "occupancyTop": 0.926,
        "listings": 1458,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 96.6,
        "seasonality": {
          "1": {
            "occupancy": 0.591,
            "price": 0.884
          },
          "10": {
            "occupancy": 1.023,
            "price": 0.899
          },
          "11": {
            "occupancy": 0.753,
            "price": 0.868
          },
          "12": {
            "occupancy": 0.649,
            "price": 0.892
          },
          "2": {
            "occupancy": 0.954,
            "price": 0.937
          },
          "3": {
            "occupancy": 0.714,
            "price": 0.954
          },
          "4": {
            "occupancy": 1.038,
            "price": 1.021
          },
          "5": {
            "occupancy": 1.036,
            "price": 1.07
          },
          "6": {
            "occupancy": 1.043,
            "price": 1.183
          },
          "7": {
            "occupancy": 1.325,
            "price": 1.255
          },
          "8": {
            "occupancy": 1.606,
            "price": 1.072
          },
          "9": {
            "occupancy": 1.267,
            "price": 0.966
          }
        }
      },
      "ajaccio": {
        "name": "Ajaccio",
        "price": 100.4,
        "m2": 3667,
        "occupancy": 0.756,
        "occupancyTop": 0.794,
        "listings": 1381,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 80.0,
        "seasonality": {
          "1": {
            "occupancy": 0.597,
            "price": 0.934
          },
          "10": {
            "occupancy": 1.006,
            "price": 0.926
          },
          "11": {
            "occupancy": 0.746,
            "price": 0.908
          },
          "12": {
            "occupancy": 0.738,
            "price": 0.917
          },
          "2": {
            "occupancy": 0.675,
            "price": 0.939
          },
          "3": {
            "occupancy": 0.684,
            "price": 0.997
          },
          "4": {
            "occupancy": 0.95,
            "price": 1.018
          },
          "5": {
            "occupancy": 1.015,
            "price": 1.049
          },
          "6": {
            "occupancy": 1.122,
            "price": 1.093
          },
          "7": {
            "occupancy": 1.427,
            "price": 1.185
          },
          "8": {
            "occupancy": 1.732,
            "price": 1.069
          },
          "9": {
            "occupancy": 1.307,
            "price": 0.965
          }
        }
      },
      "bastia": {
        "name": "Bastia",
        "price": 89.2,
        "m2": 2852,
        "occupancy": 0.8,
        "occupancyTop": 0.809,
        "listings": 457,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 67.1,
        "seasonality": {
          "1": {
            "occupancy": 0.555,
            "price": 0.912
          },
          "10": {
            "occupancy": 1.089,
            "price": 0.94
          },
          "11": {
            "occupancy": 0.828,
            "price": 0.908
          },
          "12": {
            "occupancy": 0.842,
            "price": 0.906
          },
          "2": {
            "occupancy": 0.683,
            "price": 0.913
          },
          "3": {
            "occupancy": 0.796,
            "price": 0.998
          },
          "4": {
            "occupancy": 0.939,
            "price": 1.022
          },
          "5": {
            "occupancy": 1.027,
            "price": 1.05
          },
          "6": {
            "occupancy": 0.964,
            "price": 1.104
          },
          "7": {
            "occupancy": 1.321,
            "price": 1.212
          },
          "8": {
            "occupancy": 1.677,
            "price": 1.061
          },
          "9": {
            "occupancy": 1.276,
            "price": 0.973
          }
        }
      },
      "arcachon": {
        "name": "Arcachon",
        "price": 126.2,
        "m2": 7734,
        "occupancy": 0.667,
        "occupancyTop": 0.735,
        "listings": 1726,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 134.8,
        "seasonality": {
          "1": {
            "occupancy": 0.506,
            "price": 0.923
          },
          "10": {
            "occupancy": 0.975,
            "price": 0.93
          },
          "11": {
            "occupancy": 0.723,
            "price": 0.897
          },
          "12": {
            "occupancy": 0.691,
            "price": 0.908
          },
          "2": {
            "occupancy": 0.671,
            "price": 0.924
          },
          "3": {
            "occupancy": 0.702,
            "price": 0.97
          },
          "4": {
            "occupancy": 1.07,
            "price": 1.005
          },
          "5": {
            "occupancy": 1.029,
            "price": 1.04
          },
          "6": {
            "occupancy": 0.988,
            "price": 1.077
          },
          "7": {
            "occupancy": 1.488,
            "price": 1.242
          },
          "8": {
            "occupancy": 1.987,
            "price": 1.112
          },
          "9": {
            "occupancy": 1.17,
            "price": 0.972
          }
        }
      },
      "versailles": {
        "name": "Versailles",
        "price": 109.0,
        "m2": 6829,
        "occupancy": 0.868,
        "occupancyTop": 0.883,
        "listings": 495,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 123.5,
        "seasonality": {
          "1": {
            "occupancy": 0.837,
            "price": 0.99
          },
          "10": {
            "occupancy": 1.142,
            "price": 1.015
          },
          "11": {
            "occupancy": 0.927,
            "price": 1.002
          },
          "12": {
            "occupancy": 0.959,
            "price": 1.004
          },
          "2": {
            "occupancy": 0.907,
            "price": 0.986
          },
          "3": {
            "occupancy": 0.892,
            "price": 0.974
          },
          "4": {
            "occupancy": 1.097,
            "price": 0.984
          },
          "5": {
            "occupancy": 1.05,
            "price": 0.998
          },
          "6": {
            "occupancy": 1.063,
            "price": 1.012
          },
          "7": {
            "occupancy": 1.04,
            "price": 1.014
          },
          "8": {
            "occupancy": 1.016,
            "price": 1.008
          },
          "9": {
            "occupancy": 1.07,
            "price": 1.013
          }
        }
      },
      "boulogne-billancourt": {
        "name": "Boulogne-Billancourt",
        "price": 132.2,
        "m2": 8735,
        "occupancy": 0.755,
        "occupancyTop": 0.87,
        "listings": 884,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 146.7,
        "seasonality": {
          "1": {
            "occupancy": 0.834,
            "price": 0.932
          },
          "10": {
            "occupancy": 1.128,
            "price": 0.942
          },
          "11": {
            "occupancy": 1.009,
            "price": 0.938
          },
          "12": {
            "occupancy": 1.032,
            "price": 0.945
          },
          "2": {
            "occupancy": 0.872,
            "price": 0.928
          },
          "3": {
            "occupancy": 0.917,
            "price": 1.045
          },
          "4": {
            "occupancy": 1.042,
            "price": 1.064
          },
          "5": {
            "occupancy": 1.148,
            "price": 1.124
          },
          "6": {
            "occupancy": 1.093,
            "price": 1.128
          },
          "7": {
            "occupancy": 0.976,
            "price": 1.093
          },
          "8": {
            "occupancy": 0.859,
            "price": 0.927
          },
          "9": {
            "occupancy": 1.089,
            "price": 0.934
          }
        }
      },
      "neuilly-sur-seine": {
        "name": "Neuilly-sur-Seine",
        "price": 152.7,
        "m2": 10840,
        "occupancy": 0.887,
        "occupancyTop": 0.922,
        "listings": 412,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 170.7,
        "seasonality": {
          "1": {
            "occupancy": 0.927,
            "price": 0.945
          },
          "10": {
            "occupancy": 1.101,
            "price": 0.958
          },
          "11": {
            "occupancy": 0.96,
            "price": 0.948
          },
          "12": {
            "occupancy": 1.01,
            "price": 0.963
          },
          "2": {
            "occupancy": 0.925,
            "price": 0.944
          },
          "3": {
            "occupancy": 0.949,
            "price": 1.015
          },
          "4": {
            "occupancy": 1.018,
            "price": 1.062
          },
          "5": {
            "occupancy": 1.081,
            "price": 1.072
          },
          "6": {
            "occupancy": 1.061,
            "price": 1.099
          },
          "7": {
            "occupancy": 0.96,
            "price": 1.089
          },
          "8": {
            "occupancy": 0.859,
            "price": 0.948
          },
          "9": {
            "occupancy": 1.15,
            "price": 0.957
          }
        }
      },
      "levallois-perret": {
        "name": "Levallois-Perret",
        "price": 121.0,
        "m2": 9412,
        "occupancy": 0.887,
        "occupancyTop": 0.935,
        "listings": 353,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 154.6,
        "seasonality": {
          "1": {
            "occupancy": 0.813,
            "price": 0.946
          },
          "10": {
            "occupancy": 1.14,
            "price": 0.963
          },
          "11": {
            "occupancy": 0.968,
            "price": 0.949
          },
          "12": {
            "occupancy": 0.974,
            "price": 0.956
          },
          "2": {
            "occupancy": 0.976,
            "price": 0.941
          },
          "3": {
            "occupancy": 0.971,
            "price": 1.043
          },
          "4": {
            "occupancy": 1.062,
            "price": 1.059
          },
          "5": {
            "occupancy": 1.081,
            "price": 1.084
          },
          "6": {
            "occupancy": 1.084,
            "price": 1.097
          },
          "7": {
            "occupancy": 0.972,
            "price": 1.072
          },
          "8": {
            "occupancy": 0.86,
            "price": 0.936
          },
          "9": {
            "occupancy": 1.098,
            "price": 0.954
          }
        }
      },
      "issy-les-moulineaux": {
        "name": "Issy-les-Moulineaux",
        "price": 113.3,
        "m2": 8020,
        "occupancy": 0.887,
        "occupancyTop": 0.935,
        "listings": 401,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 138.2,
        "seasonality": {
          "1": {
            "occupancy": 0.84,
            "price": 0.961
          },
          "10": {
            "occupancy": 1.188,
            "price": 0.954
          },
          "11": {
            "occupancy": 0.962,
            "price": 0.946
          },
          "12": {
            "occupancy": 0.946,
            "price": 0.957
          },
          "2": {
            "occupancy": 0.938,
            "price": 0.961
          },
          "3": {
            "occupancy": 0.903,
            "price": 1.036
          },
          "4": {
            "occupancy": 1.019,
            "price": 1.061
          },
          "5": {
            "occupancy": 1.103,
            "price": 1.08
          },
          "6": {
            "occupancy": 1.086,
            "price": 1.088
          },
          "7": {
            "occupancy": 0.995,
            "price": 1.074
          },
          "8": {
            "occupancy": 0.903,
            "price": 0.934
          },
          "9": {
            "occupancy": 1.117,
            "price": 0.948
          }
        }
      },
      "clichy": {
        "name": "Clichy",
        "price": 104.7,
        "m2": 7340,
        "occupancy": 1.057,
        "occupancyTop": 1.013,
        "listings": 589,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 129.9,
        "seasonality": {
          "1": {
            "occupancy": 0.802,
            "price": 0.939
          },
          "10": {
            "occupancy": 1.178,
            "price": 0.966
          },
          "11": {
            "occupancy": 1.047,
            "price": 0.949
          },
          "12": {
            "occupancy": 1.007,
            "price": 0.955
          },
          "2": {
            "occupancy": 0.866,
            "price": 0.935
          },
          "3": {
            "occupancy": 0.955,
            "price": 1.034
          },
          "4": {
            "occupancy": 1.03,
            "price": 1.063
          },
          "5": {
            "occupancy": 1.053,
            "price": 1.077
          },
          "6": {
            "occupancy": 1.072,
            "price": 1.099
          },
          "7": {
            "occupancy": 0.973,
            "price": 1.083
          },
          "8": {
            "occupancy": 0.874,
            "price": 0.941
          },
          "9": {
            "occupancy": 1.142,
            "price": 0.958
          }
        }
      },
      "courbevoie": {
        "name": "Courbevoie",
        "price": 104.7,
        "m2": 7031,
        "occupancy": 0.849,
        "occupancyTop": 0.922,
        "listings": 477,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 126.1,
        "seasonality": {
          "1": {
            "occupancy": 0.836,
            "price": 0.95
          },
          "10": {
            "occupancy": 1.09,
            "price": 0.976
          },
          "11": {
            "occupancy": 1.006,
            "price": 0.964
          },
          "12": {
            "occupancy": 1.061,
            "price": 0.972
          },
          "2": {
            "occupancy": 0.911,
            "price": 0.941
          },
          "3": {
            "occupancy": 0.929,
            "price": 1.001
          },
          "4": {
            "occupancy": 1.052,
            "price": 1.045
          },
          "5": {
            "occupancy": 0.994,
            "price": 1.062
          },
          "6": {
            "occupancy": 1.092,
            "price": 1.08
          },
          "7": {
            "occupancy": 1.006,
            "price": 1.07
          },
          "8": {
            "occupancy": 0.919,
            "price": 0.961
          },
          "9": {
            "occupancy": 1.106,
            "price": 0.977
          }
        }
      },
      "puteaux": {
        "name": "Puteaux",
        "price": 120.2,
        "m2": 7416,
        "occupancy": 0.887,
        "occupancyTop": 0.948,
        "listings": 318,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 130.9,
        "seasonality": {
          "1": {
            "occupancy": 0.863,
            "price": 0.937
          },
          "10": {
            "occupancy": 1.155,
            "price": 0.978
          },
          "11": {
            "occupancy": 1.005,
            "price": 0.953
          },
          "12": {
            "occupancy": 1.074,
            "price": 0.963
          },
          "2": {
            "occupancy": 0.967,
            "price": 0.939
          },
          "3": {
            "occupancy": 0.883,
            "price": 1.012
          },
          "4": {
            "occupancy": 0.965,
            "price": 1.038
          },
          "5": {
            "occupancy": 1.093,
            "price": 1.067
          },
          "6": {
            "occupancy": 1.093,
            "price": 1.098
          },
          "7": {
            "occupancy": 0.989,
            "price": 1.085
          },
          "8": {
            "occupancy": 0.885,
            "price": 0.954
          },
          "9": {
            "occupancy": 1.027,
            "price": 0.976
          }
        }
      },
      "montrouge": {
        "name": "Montrouge",
        "price": 108.1,
        "m2": 7586,
        "occupancy": 1.075,
        "occupancyTop": 1.0,
        "listings": 307,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 133.0,
        "seasonality": {
          "1": {
            "occupancy": 0.797,
            "price": 0.95
          },
          "10": {
            "occupancy": 1.142,
            "price": 0.972
          },
          "11": {
            "occupancy": 1.01,
            "price": 0.959
          },
          "12": {
            "occupancy": 0.996,
            "price": 0.968
          },
          "2": {
            "occupancy": 0.918,
            "price": 0.948
          },
          "3": {
            "occupancy": 0.973,
            "price": 1.023
          },
          "4": {
            "occupancy": 1.059,
            "price": 1.055
          },
          "5": {
            "occupancy": 1.063,
            "price": 1.065
          },
          "6": {
            "occupancy": 1.088,
            "price": 1.075
          },
          "7": {
            "occupancy": 0.974,
            "price": 1.074
          },
          "8": {
            "occupancy": 0.86,
            "price": 0.947
          },
          "9": {
            "occupancy": 1.119,
            "price": 0.964
          }
        }
      },
      "montreuil": {
        "name": "Montreuil",
        "price": 87.5,
        "m2": 6316,
        "occupancy": 0.868,
        "occupancyTop": 0.948,
        "listings": 770,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 117.0,
        "seasonality": {
          "1": {
            "occupancy": 0.825,
            "price": 0.946
          },
          "10": {
            "occupancy": 1.128,
            "price": 0.964
          },
          "11": {
            "occupancy": 1.02,
            "price": 0.951
          },
          "12": {
            "occupancy": 1.037,
            "price": 0.958
          },
          "2": {
            "occupancy": 0.846,
            "price": 0.941
          },
          "3": {
            "occupancy": 0.927,
            "price": 1.039
          },
          "4": {
            "occupancy": 1.082,
            "price": 1.054
          },
          "5": {
            "occupancy": 1.056,
            "price": 1.065
          },
          "6": {
            "occupancy": 1.076,
            "price": 1.088
          },
          "7": {
            "occupancy": 0.989,
            "price": 1.083
          },
          "8": {
            "occupancy": 0.902,
            "price": 0.947
          },
          "9": {
            "occupancy": 1.113,
            "price": 0.964
          }
        }
      },
      "saint-denis": {
        "name": "Saint-Denis",
        "price": 104.7,
        "m2": 3942,
        "occupancy": 0.755,
        "occupancyTop": 0.857,
        "listings": 987,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 84.1,
        "seasonality": {
          "1": {
            "occupancy": 0.871,
            "price": 0.938
          },
          "10": {
            "occupancy": 1.231,
            "price": 0.956
          },
          "11": {
            "occupancy": 0.953,
            "price": 0.947
          },
          "12": {
            "occupancy": 1.04,
            "price": 0.953
          },
          "2": {
            "occupancy": 0.903,
            "price": 0.928
          },
          "3": {
            "occupancy": 0.864,
            "price": 1.021
          },
          "4": {
            "occupancy": 1.066,
            "price": 1.039
          },
          "5": {
            "occupancy": 0.956,
            "price": 1.085
          },
          "6": {
            "occupancy": 0.996,
            "price": 1.111
          },
          "7": {
            "occupancy": 0.979,
            "price": 1.114
          },
          "8": {
            "occupancy": 0.963,
            "price": 0.956
          },
          "9": {
            "occupancy": 1.177,
            "price": 0.95
          }
        }
      },
      "saint-ouen-sur-seine": {
        "name": "Saint-Ouen-sur-Seine",
        "price": 102.1,
        "m2": 6636,
        "occupancy": 1.075,
        "occupancyTop": 0.987,
        "listings": 637,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 121.1,
        "seasonality": {
          "1": {
            "occupancy": 0.84,
            "price": 0.94
          },
          "10": {
            "occupancy": 1.179,
            "price": 0.964
          },
          "11": {
            "occupancy": 1.006,
            "price": 0.945
          },
          "12": {
            "occupancy": 0.982,
            "price": 0.957
          },
          "2": {
            "occupancy": 0.93,
            "price": 0.937
          },
          "3": {
            "occupancy": 0.929,
            "price": 1.02
          },
          "4": {
            "occupancy": 1.131,
            "price": 1.064
          },
          "5": {
            "occupancy": 1.047,
            "price": 1.079
          },
          "6": {
            "occupancy": 1.027,
            "price": 1.1
          },
          "7": {
            "occupancy": 0.952,
            "price": 1.093
          },
          "8": {
            "occupancy": 0.877,
            "price": 0.945
          },
          "9": {
            "occupancy": 1.1,
            "price": 0.957
          }
        }
      },
      "pantin": {
        "name": "Pantin",
        "price": 90.1,
        "m2": 6149,
        "occupancy": 0.943,
        "occupancyTop": 0.987,
        "listings": 409,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 114.8,
        "seasonality": {
          "1": {
            "occupancy": 0.865,
            "price": 0.944
          },
          "10": {
            "occupancy": 1.156,
            "price": 0.956
          },
          "11": {
            "occupancy": 1.017,
            "price": 0.949
          },
          "12": {
            "occupancy": 1.013,
            "price": 0.951
          },
          "2": {
            "occupancy": 0.878,
            "price": 0.941
          },
          "3": {
            "occupancy": 0.943,
            "price": 1.049
          },
          "4": {
            "occupancy": 1.09,
            "price": 1.062
          },
          "5": {
            "occupancy": 1.068,
            "price": 1.076
          },
          "6": {
            "occupancy": 1.054,
            "price": 1.087
          },
          "7": {
            "occupancy": 0.952,
            "price": 1.088
          },
          "8": {
            "occupancy": 0.851,
            "price": 0.947
          },
          "9": {
            "occupancy": 1.113,
            "price": 0.949
          }
        }
      },
      "vincennes": {
        "name": "Vincennes",
        "price": 104.7,
        "m2": 8918,
        "occupancy": 1.0,
        "occupancyTop": 0.987,
        "listings": 330,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 148.9,
        "seasonality": {
          "1": {
            "occupancy": 0.85,
            "price": 0.937
          },
          "10": {
            "occupancy": 1.079,
            "price": 0.973
          },
          "11": {
            "occupancy": 1.003,
            "price": 0.956
          },
          "12": {
            "occupancy": 0.977,
            "price": 0.966
          },
          "2": {
            "occupancy": 0.846,
            "price": 0.928
          },
          "3": {
            "occupancy": 0.934,
            "price": 1.025
          },
          "4": {
            "occupancy": 1.118,
            "price": 1.059
          },
          "5": {
            "occupancy": 1.084,
            "price": 1.065
          },
          "6": {
            "occupancy": 1.11,
            "price": 1.101
          },
          "7": {
            "occupancy": 1.002,
            "price": 1.087
          },
          "8": {
            "occupancy": 0.894,
            "price": 0.942
          },
          "9": {
            "occupancy": 1.104,
            "price": 0.961
          }
        }
      },
      "ivry-sur-seine": {
        "name": "Ivry-sur-Seine",
        "price": 87.5,
        "m2": 5134,
        "occupancy": 0.925,
        "occupancyTop": 0.961,
        "listings": 485,
        "period": [
          "2025-08",
          "2026-07"
        ],
        "modelPrice": 101.2,
        "seasonality": {
          "1": {
            "occupancy": 0.843,
            "price": 0.954
          },
          "10": {
            "occupancy": 1.116,
            "price": 0.982
          },
          "11": {
            "occupancy": 1.039,
            "price": 0.971
          },
          "12": {
            "occupancy": 1.027,
            "price": 0.976
          },
          "2": {
            "occupancy": 0.946,
            "price": 0.942
          },
          "3": {
            "occupancy": 0.974,
            "price": 1.008
          },
          "4": {
            "occupancy": 1.014,
            "price": 1.032
          },
          "5": {
            "occupancy": 0.99,
            "price": 1.053
          },
          "6": {
            "occupancy": 0.994,
            "price": 1.083
          },
          "7": {
            "occupancy": 0.989,
            "price": 1.051
          },
          "8": {
            "occupancy": 0.984,
            "price": 0.97
          },
          "9": {
            "occupancy": 1.084,
            "price": 0.977
          }
        }
      }
    },
    "anchorError": 0.149,
    "communes": 3263
  },
  "priceCorrection": {
    "paris": {
      "factor": 0.816,
      "listed": 200,
      "billed": 163.2,
      "source": "airroi"
    },
    "lyon": {
      "factor": 0.835,
      "listed": 110,
      "billed": 91.9,
      "source": "airroi"
    },
    "bordeaux": {
      "factor": 0.931,
      "listed": 107,
      "billed": 99.6,
      "source": "airroi"
    },
    "pays-basque": {
      "factor": 0.835,
      "source": "median"
    }
  }
} as const;
