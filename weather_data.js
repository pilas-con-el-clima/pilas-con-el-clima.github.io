const weatherData = [
  {
    "YEAR": 2021,
    "DOY": 335,
    "T2M": 19.46,
    "TS": 19.97,
    "PRECTOTCORR": 1.01,
    "WS2M": 1.07
  },
  {
    "YEAR": 2021,
    "DOY": 336,
    "T2M": 19.62,
    "TS": 20.02,
    "PRECTOTCORR": 8.05,
    "WS2M": 1.08
  },
  {
    "YEAR": 2021,
    "DOY": 337,
    "T2M": 19.62,
    "TS": 19.93,
    "PRECTOTCORR": 1.51,
    "WS2M": 0.99
  },
  {
    "YEAR": 2021,
    "DOY": 338,
    "T2M": 20.31,
    "TS": 20.58,
    "PRECTOTCORR": 0.5,
    "WS2M": 0.98
  },
  {
    "YEAR": 2021,
    "DOY": 339,
    "T2M": 20.75,
    "TS": 21.26,
    "PRECTOTCORR": 0.84,
    "WS2M": 0.79
  },
  {
    "YEAR": 2021,
    "DOY": 340,
    "T2M": 20.8,
    "TS": 21.34,
    "PRECTOTCORR": 1.23,
    "WS2M": 0.64
  },
  {
    "YEAR": 2021,
    "DOY": 341,
    "T2M": 20.98,
    "TS": 21.61,
    "PRECTOTCORR": 0.85,
    "WS2M": 1.12
  },
  {
    "YEAR": 2021,
    "DOY": 342,
    "T2M": 20.96,
    "TS": 21.66,
    "PRECTOTCORR": 0.58,
    "WS2M": 0.63
  },
  {
    "YEAR": 2021,
    "DOY": 343,
    "T2M": 19.86,
    "TS": 20.35,
    "PRECTOTCORR": 1.05,
    "WS2M": 1.01
  },
  {
    "YEAR": 2021,
    "DOY": 344,
    "T2M": 19.5,
    "TS": 19.49,
    "PRECTOTCORR": 8.78,
    "WS2M": 0.97
  },
  {
    "YEAR": 2021,
    "DOY": 345,
    "T2M": 19.22,
    "TS": 19.68,
    "PRECTOTCORR": 1.53,
    "WS2M": 0.86
  },
  {
    "YEAR": 2021,
    "DOY": 346,
    "T2M": 19.01,
    "TS": 19.61,
    "PRECTOTCORR": 2.12,
    "WS2M": 1.44
  },
  {
    "YEAR": 2021,
    "DOY": 347,
    "T2M": 18.93,
    "TS": 19.78,
    "PRECTOTCORR": 0.73,
    "WS2M": 1.13
  },
  {
    "YEAR": 2021,
    "DOY": 348,
    "T2M": 19.81,
    "TS": 20.62,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.2
  },
  {
    "YEAR": 2021,
    "DOY": 349,
    "T2M": 19.66,
    "TS": 20.11,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.02
  },
  {
    "YEAR": 2021,
    "DOY": 350,
    "T2M": 20.13,
    "TS": 20.7,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.39
  },
  {
    "YEAR": 2021,
    "DOY": 351,
    "T2M": 19.58,
    "TS": 19.88,
    "PRECTOTCORR": 3.34,
    "WS2M": 1.25
  },
  {
    "YEAR": 2021,
    "DOY": 352,
    "T2M": 19.11,
    "TS": 19.52,
    "PRECTOTCORR": 3.8,
    "WS2M": 0.96
  },
  {
    "YEAR": 2021,
    "DOY": 353,
    "T2M": 19.72,
    "TS": 20.49,
    "PRECTOTCORR": 0.22,
    "WS2M": 1.41
  },
  {
    "YEAR": 2021,
    "DOY": 354,
    "T2M": 19.79,
    "TS": 20.66,
    "PRECTOTCORR": 0.61,
    "WS2M": 1.16
  },
  {
    "YEAR": 2021,
    "DOY": 355,
    "T2M": 19.62,
    "TS": 20.31,
    "PRECTOTCORR": 1.4,
    "WS2M": 1.35
  },
  {
    "YEAR": 2021,
    "DOY": 356,
    "T2M": 19.11,
    "TS": 19.86,
    "PRECTOTCORR": 1.27,
    "WS2M": 1.59
  },
  {
    "YEAR": 2021,
    "DOY": 357,
    "T2M": 19.48,
    "TS": 20.24,
    "PRECTOTCORR": 0.73,
    "WS2M": 1.22
  },
  {
    "YEAR": 2021,
    "DOY": 358,
    "T2M": 18.66,
    "TS": 18.48,
    "PRECTOTCORR": 1.27,
    "WS2M": 0.79
  },
  {
    "YEAR": 2021,
    "DOY": 359,
    "T2M": 19.82,
    "TS": 20.19,
    "PRECTOTCORR": 0.18,
    "WS2M": 0.73
  },
  {
    "YEAR": 2021,
    "DOY": 360,
    "T2M": 20.25,
    "TS": 20.92,
    "PRECTOTCORR": 1.67,
    "WS2M": 0.96
  },
  {
    "YEAR": 2021,
    "DOY": 361,
    "T2M": 19.02,
    "TS": 19.57,
    "PRECTOTCORR": 6.58,
    "WS2M": 0.7
  },
  {
    "YEAR": 2021,
    "DOY": 362,
    "T2M": 19.58,
    "TS": 20.08,
    "PRECTOTCORR": 7.19,
    "WS2M": 0.82
  },
  {
    "YEAR": 2021,
    "DOY": 363,
    "T2M": 19.68,
    "TS": 20.11,
    "PRECTOTCORR": 5.45,
    "WS2M": 0.84
  },
  {
    "YEAR": 2021,
    "DOY": 364,
    "T2M": 19.59,
    "TS": 19.95,
    "PRECTOTCORR": 1.75,
    "WS2M": 1.16
  },
  {
    "YEAR": 2021,
    "DOY": 365,
    "T2M": 20.28,
    "TS": 20.93,
    "PRECTOTCORR": 1.24,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 1,
    "T2M": 19.16,
    "TS": 19.29,
    "PRECTOTCORR": 2.78,
    "WS2M": 1.07
  },
  {
    "YEAR": 2022,
    "DOY": 2,
    "T2M": 18.88,
    "TS": 19.03,
    "PRECTOTCORR": 4.44,
    "WS2M": 1.24
  },
  {
    "YEAR": 2022,
    "DOY": 3,
    "T2M": 18.82,
    "TS": 19.45,
    "PRECTOTCORR": 1.76,
    "WS2M": 1.29
  },
  {
    "YEAR": 2022,
    "DOY": 4,
    "T2M": 18.99,
    "TS": 19.57,
    "PRECTOTCORR": 0.98,
    "WS2M": 1.26
  },
  {
    "YEAR": 2022,
    "DOY": 5,
    "T2M": 18.49,
    "TS": 18.96,
    "PRECTOTCORR": 3.27,
    "WS2M": 1.24
  },
  {
    "YEAR": 2022,
    "DOY": 6,
    "T2M": 18.57,
    "TS": 18.97,
    "PRECTOTCORR": 2.7,
    "WS2M": 1.21
  },
  {
    "YEAR": 2022,
    "DOY": 7,
    "T2M": 19.04,
    "TS": 19.57,
    "PRECTOTCORR": 0.79,
    "WS2M": 0.78
  },
  {
    "YEAR": 2022,
    "DOY": 8,
    "T2M": 19.29,
    "TS": 20.12,
    "PRECTOTCORR": 0.4,
    "WS2M": 1.12
  },
  {
    "YEAR": 2022,
    "DOY": 9,
    "T2M": 18.83,
    "TS": 19.71,
    "PRECTOTCORR": 1.11,
    "WS2M": 1.27
  },
  {
    "YEAR": 2022,
    "DOY": 10,
    "T2M": 18.83,
    "TS": 19.68,
    "PRECTOTCORR": 1.43,
    "WS2M": 1.13
  },
  {
    "YEAR": 2022,
    "DOY": 11,
    "T2M": 18.75,
    "TS": 19.79,
    "PRECTOTCORR": 0.19,
    "WS2M": 1.42
  },
  {
    "YEAR": 2022,
    "DOY": 12,
    "T2M": 19.23,
    "TS": 20.25,
    "PRECTOTCORR": 0.83,
    "WS2M": 1.07
  },
  {
    "YEAR": 2022,
    "DOY": 13,
    "T2M": 18.06,
    "TS": 18.89,
    "PRECTOTCORR": 2.82,
    "WS2M": 0.91
  },
  {
    "YEAR": 2022,
    "DOY": 14,
    "T2M": 18.56,
    "TS": 19.04,
    "PRECTOTCORR": 0.92,
    "WS2M": 0.88
  },
  {
    "YEAR": 2022,
    "DOY": 15,
    "T2M": 20.09,
    "TS": 20.82,
    "PRECTOTCORR": 0.05,
    "WS2M": 1.48
  },
  {
    "YEAR": 2022,
    "DOY": 16,
    "T2M": 20.19,
    "TS": 20.64,
    "PRECTOTCORR": 4.53,
    "WS2M": 1.13
  },
  {
    "YEAR": 2022,
    "DOY": 17,
    "T2M": 19.8,
    "TS": 20.42,
    "PRECTOTCORR": 1.05,
    "WS2M": 0.66
  },
  {
    "YEAR": 2022,
    "DOY": 18,
    "T2M": 19.82,
    "TS": 20.38,
    "PRECTOTCORR": 5.24,
    "WS2M": 0.77
  },
  {
    "YEAR": 2022,
    "DOY": 19,
    "T2M": 20.07,
    "TS": 20.75,
    "PRECTOTCORR": 0.29,
    "WS2M": 2.08
  },
  {
    "YEAR": 2022,
    "DOY": 20,
    "T2M": 20.22,
    "TS": 21.03,
    "PRECTOTCORR": 0.0,
    "WS2M": 2.1
  },
  {
    "YEAR": 2022,
    "DOY": 21,
    "T2M": 20.83,
    "TS": 21.83,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.45
  },
  {
    "YEAR": 2022,
    "DOY": 22,
    "T2M": 20.94,
    "TS": 21.97,
    "PRECTOTCORR": 1.6,
    "WS2M": 0.67
  },
  {
    "YEAR": 2022,
    "DOY": 23,
    "T2M": 20.59,
    "TS": 21.5,
    "PRECTOTCORR": 2.59,
    "WS2M": 0.94
  },
  {
    "YEAR": 2022,
    "DOY": 24,
    "T2M": 20.89,
    "TS": 21.9,
    "PRECTOTCORR": 3.11,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 25,
    "T2M": 18.88,
    "TS": 19.24,
    "PRECTOTCORR": 8.12,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 26,
    "T2M": 19.62,
    "TS": 20.39,
    "PRECTOTCORR": 1.21,
    "WS2M": 0.63
  },
  {
    "YEAR": 2022,
    "DOY": 27,
    "T2M": 19.49,
    "TS": 20.05,
    "PRECTOTCORR": 2.55,
    "WS2M": 0.98
  },
  {
    "YEAR": 2022,
    "DOY": 28,
    "T2M": 19.86,
    "TS": 20.77,
    "PRECTOTCORR": 2.1,
    "WS2M": 1.38
  },
  {
    "YEAR": 2022,
    "DOY": 29,
    "T2M": 19.62,
    "TS": 20.62,
    "PRECTOTCORR": 0.36,
    "WS2M": 1.8
  },
  {
    "YEAR": 2022,
    "DOY": 30,
    "T2M": 19.11,
    "TS": 19.6,
    "PRECTOTCORR": 0.22,
    "WS2M": 1.55
  },
  {
    "YEAR": 2022,
    "DOY": 31,
    "T2M": 19.39,
    "TS": 20.33,
    "PRECTOTCORR": 0.03,
    "WS2M": 1.32
  },
  {
    "YEAR": 2022,
    "DOY": 32,
    "T2M": 19.76,
    "TS": 20.57,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.22
  },
  {
    "YEAR": 2022,
    "DOY": 33,
    "T2M": 19.94,
    "TS": 21.21,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.05
  },
  {
    "YEAR": 2022,
    "DOY": 34,
    "T2M": 21.31,
    "TS": 22.68,
    "PRECTOTCORR": 0.03,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 35,
    "T2M": 19.6,
    "TS": 20.31,
    "PRECTOTCORR": 4.32,
    "WS2M": 1.11
  },
  {
    "YEAR": 2022,
    "DOY": 36,
    "T2M": 18.09,
    "TS": 18.47,
    "PRECTOTCORR": 4.91,
    "WS2M": 1.05
  },
  {
    "YEAR": 2022,
    "DOY": 37,
    "T2M": 18.67,
    "TS": 19.15,
    "PRECTOTCORR": 4.41,
    "WS2M": 0.82
  },
  {
    "YEAR": 2022,
    "DOY": 38,
    "T2M": 19.1,
    "TS": 19.71,
    "PRECTOTCORR": 9.93,
    "WS2M": 0.79
  },
  {
    "YEAR": 2022,
    "DOY": 39,
    "T2M": 18.27,
    "TS": 18.49,
    "PRECTOTCORR": 14.87,
    "WS2M": 0.7
  },
  {
    "YEAR": 2022,
    "DOY": 40,
    "T2M": 18.02,
    "TS": 18.43,
    "PRECTOTCORR": 7.52,
    "WS2M": 0.59
  },
  {
    "YEAR": 2022,
    "DOY": 41,
    "T2M": 19.22,
    "TS": 19.63,
    "PRECTOTCORR": 3.93,
    "WS2M": 0.73
  },
  {
    "YEAR": 2022,
    "DOY": 42,
    "T2M": 19.19,
    "TS": 19.58,
    "PRECTOTCORR": 2.72,
    "WS2M": 0.94
  },
  {
    "YEAR": 2022,
    "DOY": 43,
    "T2M": 19.5,
    "TS": 20.22,
    "PRECTOTCORR": 1.12,
    "WS2M": 0.87
  },
  {
    "YEAR": 2022,
    "DOY": 44,
    "T2M": 20.27,
    "TS": 21.11,
    "PRECTOTCORR": 0.46,
    "WS2M": 0.83
  },
  {
    "YEAR": 2022,
    "DOY": 45,
    "T2M": 19.02,
    "TS": 19.61,
    "PRECTOTCORR": 4.11,
    "WS2M": 1.12
  },
  {
    "YEAR": 2022,
    "DOY": 46,
    "T2M": 19.46,
    "TS": 19.91,
    "PRECTOTCORR": 1.43,
    "WS2M": 0.83
  },
  {
    "YEAR": 2022,
    "DOY": 47,
    "T2M": 19.63,
    "TS": 20.12,
    "PRECTOTCORR": 4.37,
    "WS2M": 0.99
  },
  {
    "YEAR": 2022,
    "DOY": 48,
    "T2M": 20.42,
    "TS": 21.4,
    "PRECTOTCORR": 1.12,
    "WS2M": 0.88
  },
  {
    "YEAR": 2022,
    "DOY": 49,
    "T2M": 19.83,
    "TS": 20.58,
    "PRECTOTCORR": 3.54,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 50,
    "T2M": 18.38,
    "TS": 18.87,
    "PRECTOTCORR": 0.97,
    "WS2M": 0.98
  },
  {
    "YEAR": 2022,
    "DOY": 51,
    "T2M": 17.87,
    "TS": 18.45,
    "PRECTOTCORR": 3.95,
    "WS2M": 1.23
  },
  {
    "YEAR": 2022,
    "DOY": 52,
    "T2M": 18.86,
    "TS": 19.6,
    "PRECTOTCORR": 2.06,
    "WS2M": 1.09
  },
  {
    "YEAR": 2022,
    "DOY": 53,
    "T2M": 19.83,
    "TS": 20.83,
    "PRECTOTCORR": 0.35,
    "WS2M": 0.96
  },
  {
    "YEAR": 2022,
    "DOY": 54,
    "T2M": 20.5,
    "TS": 21.57,
    "PRECTOTCORR": 0.05,
    "WS2M": 0.99
  },
  {
    "YEAR": 2022,
    "DOY": 55,
    "T2M": 19.67,
    "TS": 20.33,
    "PRECTOTCORR": 1.6,
    "WS2M": 0.83
  },
  {
    "YEAR": 2022,
    "DOY": 56,
    "T2M": 19.9,
    "TS": 20.72,
    "PRECTOTCORR": 9.18,
    "WS2M": 0.74
  },
  {
    "YEAR": 2022,
    "DOY": 57,
    "T2M": 19.0,
    "TS": 19.55,
    "PRECTOTCORR": 9.95,
    "WS2M": 0.55
  },
  {
    "YEAR": 2022,
    "DOY": 58,
    "T2M": 18.78,
    "TS": 19.32,
    "PRECTOTCORR": 22.83,
    "WS2M": 0.72
  },
  {
    "YEAR": 2022,
    "DOY": 59,
    "T2M": 18.05,
    "TS": 18.13,
    "PRECTOTCORR": 11.96,
    "WS2M": 0.65
  },
  {
    "YEAR": 2022,
    "DOY": 60,
    "T2M": 19.04,
    "TS": 19.68,
    "PRECTOTCORR": 5.89,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 61,
    "T2M": 18.85,
    "TS": 19.16,
    "PRECTOTCORR": 7.42,
    "WS2M": 0.93
  },
  {
    "YEAR": 2022,
    "DOY": 62,
    "T2M": 17.91,
    "TS": 17.92,
    "PRECTOTCORR": 7.03,
    "WS2M": 0.44
  },
  {
    "YEAR": 2022,
    "DOY": 63,
    "T2M": 18.32,
    "TS": 18.71,
    "PRECTOTCORR": 6.47,
    "WS2M": 0.81
  },
  {
    "YEAR": 2022,
    "DOY": 64,
    "T2M": 18.81,
    "TS": 19.37,
    "PRECTOTCORR": 6.28,
    "WS2M": 0.7
  },
  {
    "YEAR": 2022,
    "DOY": 65,
    "T2M": 17.75,
    "TS": 18.02,
    "PRECTOTCORR": 19.01,
    "WS2M": 0.91
  },
  {
    "YEAR": 2022,
    "DOY": 66,
    "T2M": 17.62,
    "TS": 17.99,
    "PRECTOTCORR": 7.2,
    "WS2M": 1.27
  },
  {
    "YEAR": 2022,
    "DOY": 67,
    "T2M": 18.85,
    "TS": 19.59,
    "PRECTOTCORR": 1.09,
    "WS2M": 1.06
  },
  {
    "YEAR": 2022,
    "DOY": 68,
    "T2M": 19.07,
    "TS": 19.54,
    "PRECTOTCORR": 0.06,
    "WS2M": 1.0
  },
  {
    "YEAR": 2022,
    "DOY": 69,
    "T2M": 19.05,
    "TS": 19.68,
    "PRECTOTCORR": 0.46,
    "WS2M": 1.11
  },
  {
    "YEAR": 2022,
    "DOY": 70,
    "T2M": 17.45,
    "TS": 17.83,
    "PRECTOTCORR": 7.26,
    "WS2M": 1.12
  },
  {
    "YEAR": 2022,
    "DOY": 71,
    "T2M": 17.94,
    "TS": 18.24,
    "PRECTOTCORR": 3.58,
    "WS2M": 1.1
  },
  {
    "YEAR": 2022,
    "DOY": 72,
    "T2M": 18.12,
    "TS": 18.01,
    "PRECTOTCORR": 10.39,
    "WS2M": 1.43
  },
  {
    "YEAR": 2022,
    "DOY": 73,
    "T2M": 17.83,
    "TS": 17.58,
    "PRECTOTCORR": 14.19,
    "WS2M": 1.0
  },
  {
    "YEAR": 2022,
    "DOY": 74,
    "T2M": 18.81,
    "TS": 19.29,
    "PRECTOTCORR": 6.11,
    "WS2M": 0.85
  },
  {
    "YEAR": 2022,
    "DOY": 75,
    "T2M": 18.67,
    "TS": 19.11,
    "PRECTOTCORR": 7.07,
    "WS2M": 0.64
  },
  {
    "YEAR": 2022,
    "DOY": 76,
    "T2M": 19.53,
    "TS": 20.25,
    "PRECTOTCORR": 1.72,
    "WS2M": 0.95
  },
  {
    "YEAR": 2022,
    "DOY": 77,
    "T2M": 19.81,
    "TS": 20.47,
    "PRECTOTCORR": 3.18,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 78,
    "T2M": 19.61,
    "TS": 20.12,
    "PRECTOTCORR": 2.04,
    "WS2M": 0.74
  },
  {
    "YEAR": 2022,
    "DOY": 79,
    "T2M": 19.96,
    "TS": 20.68,
    "PRECTOTCORR": 10.25,
    "WS2M": 0.75
  },
  {
    "YEAR": 2022,
    "DOY": 80,
    "T2M": 19.21,
    "TS": 19.86,
    "PRECTOTCORR": 12.95,
    "WS2M": 0.77
  },
  {
    "YEAR": 2022,
    "DOY": 81,
    "T2M": 20.02,
    "TS": 20.67,
    "PRECTOTCORR": 2.84,
    "WS2M": 0.79
  },
  {
    "YEAR": 2022,
    "DOY": 82,
    "T2M": 19.65,
    "TS": 20.17,
    "PRECTOTCORR": 1.98,
    "WS2M": 0.91
  },
  {
    "YEAR": 2022,
    "DOY": 83,
    "T2M": 19.91,
    "TS": 20.39,
    "PRECTOTCORR": 5.25,
    "WS2M": 1.21
  },
  {
    "YEAR": 2022,
    "DOY": 84,
    "T2M": 19.7,
    "TS": 20.27,
    "PRECTOTCORR": 7.17,
    "WS2M": 0.88
  },
  {
    "YEAR": 2022,
    "DOY": 85,
    "T2M": 19.48,
    "TS": 19.95,
    "PRECTOTCORR": 10.58,
    "WS2M": 0.66
  },
  {
    "YEAR": 2022,
    "DOY": 86,
    "T2M": 18.84,
    "TS": 19.12,
    "PRECTOTCORR": 7.77,
    "WS2M": 0.62
  },
  {
    "YEAR": 2022,
    "DOY": 87,
    "T2M": 18.45,
    "TS": 18.89,
    "PRECTOTCORR": 13.0,
    "WS2M": 0.76
  },
  {
    "YEAR": 2022,
    "DOY": 88,
    "T2M": 18.14,
    "TS": 18.54,
    "PRECTOTCORR": 5.36,
    "WS2M": 0.65
  },
  {
    "YEAR": 2022,
    "DOY": 89,
    "T2M": 18.95,
    "TS": 19.49,
    "PRECTOTCORR": 1.51,
    "WS2M": 0.74
  },
  {
    "YEAR": 2022,
    "DOY": 90,
    "T2M": 19.46,
    "TS": 19.91,
    "PRECTOTCORR": 4.77,
    "WS2M": 0.96
  },
  {
    "YEAR": 2022,
    "DOY": 91,
    "T2M": 19.56,
    "TS": 20.06,
    "PRECTOTCORR": 6.62,
    "WS2M": 0.73
  },
  {
    "YEAR": 2022,
    "DOY": 92,
    "T2M": 19.73,
    "TS": 20.16,
    "PRECTOTCORR": 2.22,
    "WS2M": 0.68
  },
  {
    "YEAR": 2022,
    "DOY": 93,
    "T2M": 19.5,
    "TS": 19.85,
    "PRECTOTCORR": 9.96,
    "WS2M": 0.74
  },
  {
    "YEAR": 2022,
    "DOY": 94,
    "T2M": 19.43,
    "TS": 19.95,
    "PRECTOTCORR": 7.55,
    "WS2M": 0.67
  },
  {
    "YEAR": 2022,
    "DOY": 95,
    "T2M": 18.92,
    "TS": 19.37,
    "PRECTOTCORR": 33.89,
    "WS2M": 0.76
  },
  {
    "YEAR": 2022,
    "DOY": 96,
    "T2M": 19.09,
    "TS": 19.34,
    "PRECTOTCORR": 8.3,
    "WS2M": 0.86
  },
  {
    "YEAR": 2022,
    "DOY": 97,
    "T2M": 19.21,
    "TS": 19.51,
    "PRECTOTCORR": 6.37,
    "WS2M": 0.89
  },
  {
    "YEAR": 2022,
    "DOY": 98,
    "T2M": 19.29,
    "TS": 19.6,
    "PRECTOTCORR": 1.21,
    "WS2M": 0.73
  },
  {
    "YEAR": 2022,
    "DOY": 99,
    "T2M": 19.28,
    "TS": 19.45,
    "PRECTOTCORR": 17.92,
    "WS2M": 0.67
  },
  {
    "YEAR": 2022,
    "DOY": 100,
    "T2M": 19.33,
    "TS": 20.02,
    "PRECTOTCORR": 3.19,
    "WS2M": 0.88
  },
  {
    "YEAR": 2022,
    "DOY": 101,
    "T2M": 19.43,
    "TS": 19.82,
    "PRECTOTCORR": 5.85,
    "WS2M": 0.85
  },
  {
    "YEAR": 2022,
    "DOY": 102,
    "T2M": 19.76,
    "TS": 19.93,
    "PRECTOTCORR": 2.03,
    "WS2M": 2.05
  },
  {
    "YEAR": 2022,
    "DOY": 103,
    "T2M": 20.27,
    "TS": 20.47,
    "PRECTOTCORR": 1.02,
    "WS2M": 1.16
  },
  {
    "YEAR": 2022,
    "DOY": 104,
    "T2M": 20.28,
    "TS": 20.7,
    "PRECTOTCORR": 0.23,
    "WS2M": 1.04
  },
  {
    "YEAR": 2022,
    "DOY": 105,
    "T2M": 19.52,
    "TS": 20.16,
    "PRECTOTCORR": 1.56,
    "WS2M": 1.09
  },
  {
    "YEAR": 2022,
    "DOY": 106,
    "T2M": 19.45,
    "TS": 19.78,
    "PRECTOTCORR": 5.59,
    "WS2M": 0.92
  },
  {
    "YEAR": 2022,
    "DOY": 107,
    "T2M": 18.69,
    "TS": 19.22,
    "PRECTOTCORR": 4.18,
    "WS2M": 0.96
  },
  {
    "YEAR": 2022,
    "DOY": 108,
    "T2M": 18.82,
    "TS": 19.27,
    "PRECTOTCORR": 11.23,
    "WS2M": 0.93
  },
  {
    "YEAR": 2022,
    "DOY": 109,
    "T2M": 17.82,
    "TS": 18.43,
    "PRECTOTCORR": 25.47,
    "WS2M": 0.99
  },
  {
    "YEAR": 2022,
    "DOY": 110,
    "T2M": 17.71,
    "TS": 18.11,
    "PRECTOTCORR": 8.69,
    "WS2M": 0.56
  },
  {
    "YEAR": 2022,
    "DOY": 111,
    "T2M": 17.14,
    "TS": 17.75,
    "PRECTOTCORR": 3.05,
    "WS2M": 1.45
  },
  {
    "YEAR": 2022,
    "DOY": 112,
    "T2M": 17.55,
    "TS": 18.39,
    "PRECTOTCORR": 1.82,
    "WS2M": 1.58
  },
  {
    "YEAR": 2022,
    "DOY": 113,
    "T2M": 17.53,
    "TS": 18.23,
    "PRECTOTCORR": 3.96,
    "WS2M": 1.66
  },
  {
    "YEAR": 2022,
    "DOY": 114,
    "T2M": 17.79,
    "TS": 17.92,
    "PRECTOTCORR": 11.57,
    "WS2M": 0.68
  },
  {
    "YEAR": 2022,
    "DOY": 115,
    "T2M": 18.12,
    "TS": 18.31,
    "PRECTOTCORR": 10.59,
    "WS2M": 0.76
  },
  {
    "YEAR": 2022,
    "DOY": 116,
    "T2M": 18.72,
    "TS": 19.19,
    "PRECTOTCORR": 14.14,
    "WS2M": 0.84
  },
  {
    "YEAR": 2022,
    "DOY": 117,
    "T2M": 18.81,
    "TS": 19.19,
    "PRECTOTCORR": 9.71,
    "WS2M": 0.83
  },
  {
    "YEAR": 2022,
    "DOY": 118,
    "T2M": 18.29,
    "TS": 18.51,
    "PRECTOTCORR": 23.69,
    "WS2M": 0.75
  },
  {
    "YEAR": 2022,
    "DOY": 119,
    "T2M": 19.1,
    "TS": 19.53,
    "PRECTOTCORR": 9.44,
    "WS2M": 1.23
  },
  {
    "YEAR": 2022,
    "DOY": 120,
    "T2M": 18.26,
    "TS": 18.34,
    "PRECTOTCORR": 9.07,
    "WS2M": 1.91
  },
  {
    "YEAR": 2022,
    "DOY": 121,
    "T2M": 18.2,
    "TS": 18.35,
    "PRECTOTCORR": 5.19,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 122,
    "T2M": 19.08,
    "TS": 19.36,
    "PRECTOTCORR": 1.56,
    "WS2M": 0.83
  },
  {
    "YEAR": 2022,
    "DOY": 123,
    "T2M": 19.94,
    "TS": 20.03,
    "PRECTOTCORR": 0.18,
    "WS2M": 1.16
  },
  {
    "YEAR": 2022,
    "DOY": 124,
    "T2M": 19.45,
    "TS": 19.63,
    "PRECTOTCORR": 2.06,
    "WS2M": 1.19
  },
  {
    "YEAR": 2022,
    "DOY": 125,
    "T2M": 18.88,
    "TS": 18.84,
    "PRECTOTCORR": 19.16,
    "WS2M": 0.83
  },
  {
    "YEAR": 2022,
    "DOY": 126,
    "T2M": 18.74,
    "TS": 19.07,
    "PRECTOTCORR": 8.06,
    "WS2M": 0.66
  },
  {
    "YEAR": 2022,
    "DOY": 127,
    "T2M": 18.64,
    "TS": 19.05,
    "PRECTOTCORR": 17.35,
    "WS2M": 1.11
  },
  {
    "YEAR": 2022,
    "DOY": 128,
    "T2M": 18.83,
    "TS": 19.21,
    "PRECTOTCORR": 2.12,
    "WS2M": 1.04
  },
  {
    "YEAR": 2022,
    "DOY": 129,
    "T2M": 19.1,
    "TS": 19.22,
    "PRECTOTCORR": 7.47,
    "WS2M": 1.04
  },
  {
    "YEAR": 2022,
    "DOY": 130,
    "T2M": 19.02,
    "TS": 19.31,
    "PRECTOTCORR": 24.54,
    "WS2M": 1.01
  },
  {
    "YEAR": 2022,
    "DOY": 131,
    "T2M": 18.72,
    "TS": 18.97,
    "PRECTOTCORR": 10.87,
    "WS2M": 0.79
  },
  {
    "YEAR": 2022,
    "DOY": 132,
    "T2M": 18.61,
    "TS": 18.98,
    "PRECTOTCORR": 21.24,
    "WS2M": 0.64
  },
  {
    "YEAR": 2022,
    "DOY": 133,
    "T2M": 19.0,
    "TS": 19.06,
    "PRECTOTCORR": 9.26,
    "WS2M": 0.92
  },
  {
    "YEAR": 2022,
    "DOY": 134,
    "T2M": 18.59,
    "TS": 18.66,
    "PRECTOTCORR": 8.91,
    "WS2M": 0.89
  },
  {
    "YEAR": 2022,
    "DOY": 135,
    "T2M": 19.32,
    "TS": 19.36,
    "PRECTOTCORR": 24.71,
    "WS2M": 0.81
  },
  {
    "YEAR": 2022,
    "DOY": 136,
    "T2M": 18.72,
    "TS": 18.69,
    "PRECTOTCORR": 31.35,
    "WS2M": 1.2
  },
  {
    "YEAR": 2022,
    "DOY": 137,
    "T2M": 18.7,
    "TS": 18.73,
    "PRECTOTCORR": 6.73,
    "WS2M": 0.91
  },
  {
    "YEAR": 2022,
    "DOY": 138,
    "T2M": 18.86,
    "TS": 18.88,
    "PRECTOTCORR": 28.94,
    "WS2M": 0.63
  },
  {
    "YEAR": 2022,
    "DOY": 139,
    "T2M": 18.1,
    "TS": 18.18,
    "PRECTOTCORR": 11.19,
    "WS2M": 0.96
  },
  {
    "YEAR": 2022,
    "DOY": 140,
    "T2M": 18.51,
    "TS": 18.75,
    "PRECTOTCORR": 0.29,
    "WS2M": 0.68
  },
  {
    "YEAR": 2022,
    "DOY": 141,
    "T2M": 18.91,
    "TS": 19.01,
    "PRECTOTCORR": 2.58,
    "WS2M": 0.78
  },
  {
    "YEAR": 2022,
    "DOY": 142,
    "T2M": 19.36,
    "TS": 19.16,
    "PRECTOTCORR": 11.61,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 143,
    "T2M": 19.08,
    "TS": 19.13,
    "PRECTOTCORR": 12.75,
    "WS2M": 0.7
  },
  {
    "YEAR": 2022,
    "DOY": 144,
    "T2M": 18.86,
    "TS": 18.9,
    "PRECTOTCORR": 7.98,
    "WS2M": 0.84
  },
  {
    "YEAR": 2022,
    "DOY": 145,
    "T2M": 18.72,
    "TS": 18.55,
    "PRECTOTCORR": 5.72,
    "WS2M": 1.63
  },
  {
    "YEAR": 2022,
    "DOY": 146,
    "T2M": 18.13,
    "TS": 18.1,
    "PRECTOTCORR": 5.1,
    "WS2M": 1.44
  },
  {
    "YEAR": 2022,
    "DOY": 147,
    "T2M": 17.46,
    "TS": 17.47,
    "PRECTOTCORR": 3.41,
    "WS2M": 1.99
  },
  {
    "YEAR": 2022,
    "DOY": 148,
    "T2M": 17.72,
    "TS": 17.73,
    "PRECTOTCORR": 10.48,
    "WS2M": 1.42
  },
  {
    "YEAR": 2022,
    "DOY": 149,
    "T2M": 18.11,
    "TS": 18.11,
    "PRECTOTCORR": 8.52,
    "WS2M": 0.92
  },
  {
    "YEAR": 2022,
    "DOY": 150,
    "T2M": 18.64,
    "TS": 18.64,
    "PRECTOTCORR": 5.43,
    "WS2M": 0.85
  },
  {
    "YEAR": 2022,
    "DOY": 151,
    "T2M": 18.24,
    "TS": 18.17,
    "PRECTOTCORR": 4.24,
    "WS2M": 0.68
  },
  {
    "YEAR": 2022,
    "DOY": 152,
    "T2M": 18.35,
    "TS": 18.47,
    "PRECTOTCORR": 2.4,
    "WS2M": 0.63
  },
  {
    "YEAR": 2022,
    "DOY": 153,
    "T2M": 18.68,
    "TS": 19.13,
    "PRECTOTCORR": 7.01,
    "WS2M": 0.48
  },
  {
    "YEAR": 2022,
    "DOY": 154,
    "T2M": 17.39,
    "TS": 17.58,
    "PRECTOTCORR": 19.58,
    "WS2M": 0.71
  },
  {
    "YEAR": 2022,
    "DOY": 155,
    "T2M": 17.63,
    "TS": 17.77,
    "PRECTOTCORR": 12.56,
    "WS2M": 0.54
  },
  {
    "YEAR": 2022,
    "DOY": 156,
    "T2M": 17.8,
    "TS": 18.08,
    "PRECTOTCORR": 8.82,
    "WS2M": 0.79
  },
  {
    "YEAR": 2022,
    "DOY": 157,
    "T2M": 18.61,
    "TS": 18.92,
    "PRECTOTCORR": 23.58,
    "WS2M": 0.85
  },
  {
    "YEAR": 2022,
    "DOY": 158,
    "T2M": 17.88,
    "TS": 18.17,
    "PRECTOTCORR": 10.16,
    "WS2M": 0.95
  },
  {
    "YEAR": 2022,
    "DOY": 159,
    "T2M": 18.3,
    "TS": 18.54,
    "PRECTOTCORR": 0.56,
    "WS2M": 0.89
  },
  {
    "YEAR": 2022,
    "DOY": 160,
    "T2M": 18.15,
    "TS": 18.41,
    "PRECTOTCORR": 0.33,
    "WS2M": 0.95
  },
  {
    "YEAR": 2022,
    "DOY": 161,
    "T2M": 18.53,
    "TS": 18.7,
    "PRECTOTCORR": 10.84,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 162,
    "T2M": 17.76,
    "TS": 17.78,
    "PRECTOTCORR": 7.75,
    "WS2M": 0.97
  },
  {
    "YEAR": 2022,
    "DOY": 163,
    "T2M": 17.67,
    "TS": 17.64,
    "PRECTOTCORR": 8.31,
    "WS2M": 1.39
  },
  {
    "YEAR": 2022,
    "DOY": 164,
    "T2M": 17.72,
    "TS": 17.64,
    "PRECTOTCORR": 6.7,
    "WS2M": 1.2
  },
  {
    "YEAR": 2022,
    "DOY": 165,
    "T2M": 17.35,
    "TS": 17.4,
    "PRECTOTCORR": 2.46,
    "WS2M": 1.15
  },
  {
    "YEAR": 2022,
    "DOY": 166,
    "T2M": 17.95,
    "TS": 17.72,
    "PRECTOTCORR": 1.73,
    "WS2M": 0.87
  },
  {
    "YEAR": 2022,
    "DOY": 167,
    "T2M": 17.87,
    "TS": 17.87,
    "PRECTOTCORR": 2.83,
    "WS2M": 0.78
  },
  {
    "YEAR": 2022,
    "DOY": 168,
    "T2M": 18.31,
    "TS": 18.44,
    "PRECTOTCORR": 4.07,
    "WS2M": 0.64
  },
  {
    "YEAR": 2022,
    "DOY": 169,
    "T2M": 18.02,
    "TS": 17.98,
    "PRECTOTCORR": 10.25,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 170,
    "T2M": 17.87,
    "TS": 17.83,
    "PRECTOTCORR": 5.8,
    "WS2M": 1.06
  },
  {
    "YEAR": 2022,
    "DOY": 171,
    "T2M": 17.4,
    "TS": 17.37,
    "PRECTOTCORR": 7.84,
    "WS2M": 1.14
  },
  {
    "YEAR": 2022,
    "DOY": 172,
    "T2M": 17.65,
    "TS": 17.76,
    "PRECTOTCORR": 10.71,
    "WS2M": 1.02
  },
  {
    "YEAR": 2022,
    "DOY": 173,
    "T2M": 18.3,
    "TS": 18.3,
    "PRECTOTCORR": 8.78,
    "WS2M": 1.22
  },
  {
    "YEAR": 2022,
    "DOY": 174,
    "T2M": 18.29,
    "TS": 18.11,
    "PRECTOTCORR": 3.48,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 175,
    "T2M": 18.14,
    "TS": 18.06,
    "PRECTOTCORR": 3.83,
    "WS2M": 1.24
  },
  {
    "YEAR": 2022,
    "DOY": 176,
    "T2M": 17.4,
    "TS": 17.57,
    "PRECTOTCORR": 1.45,
    "WS2M": 1.18
  },
  {
    "YEAR": 2022,
    "DOY": 177,
    "T2M": 16.61,
    "TS": 16.45,
    "PRECTOTCORR": 5.24,
    "WS2M": 1.25
  },
  {
    "YEAR": 2022,
    "DOY": 178,
    "T2M": 17.48,
    "TS": 17.84,
    "PRECTOTCORR": 3.49,
    "WS2M": 0.62
  },
  {
    "YEAR": 2022,
    "DOY": 179,
    "T2M": 18.37,
    "TS": 18.71,
    "PRECTOTCORR": 8.14,
    "WS2M": 0.48
  },
  {
    "YEAR": 2022,
    "DOY": 180,
    "T2M": 18.3,
    "TS": 18.43,
    "PRECTOTCORR": 7.22,
    "WS2M": 0.59
  },
  {
    "YEAR": 2022,
    "DOY": 181,
    "T2M": 18.41,
    "TS": 18.4,
    "PRECTOTCORR": 1.37,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 182,
    "T2M": 17.98,
    "TS": 17.77,
    "PRECTOTCORR": 6.3,
    "WS2M": 0.74
  },
  {
    "YEAR": 2022,
    "DOY": 183,
    "T2M": 18.25,
    "TS": 18.33,
    "PRECTOTCORR": 6.03,
    "WS2M": 0.97
  },
  {
    "YEAR": 2022,
    "DOY": 184,
    "T2M": 18.56,
    "TS": 18.39,
    "PRECTOTCORR": 3.82,
    "WS2M": 2.13
  },
  {
    "YEAR": 2022,
    "DOY": 185,
    "T2M": 18.49,
    "TS": 18.4,
    "PRECTOTCORR": 2.74,
    "WS2M": 1.68
  },
  {
    "YEAR": 2022,
    "DOY": 186,
    "T2M": 17.85,
    "TS": 17.66,
    "PRECTOTCORR": 0.45,
    "WS2M": 1.08
  },
  {
    "YEAR": 2022,
    "DOY": 187,
    "T2M": 17.79,
    "TS": 17.78,
    "PRECTOTCORR": 0.09,
    "WS2M": 1.3
  },
  {
    "YEAR": 2022,
    "DOY": 188,
    "T2M": 18.24,
    "TS": 18.2,
    "PRECTOTCORR": 7.9,
    "WS2M": 1.38
  },
  {
    "YEAR": 2022,
    "DOY": 189,
    "T2M": 18.2,
    "TS": 18.06,
    "PRECTOTCORR": 21.57,
    "WS2M": 1.62
  },
  {
    "YEAR": 2022,
    "DOY": 190,
    "T2M": 18.55,
    "TS": 18.53,
    "PRECTOTCORR": 12.03,
    "WS2M": 1.51
  },
  {
    "YEAR": 2022,
    "DOY": 191,
    "T2M": 18.45,
    "TS": 18.29,
    "PRECTOTCORR": 12.76,
    "WS2M": 0.82
  },
  {
    "YEAR": 2022,
    "DOY": 192,
    "T2M": 18.26,
    "TS": 18.26,
    "PRECTOTCORR": 4.79,
    "WS2M": 0.64
  },
  {
    "YEAR": 2022,
    "DOY": 193,
    "T2M": 18.18,
    "TS": 18.38,
    "PRECTOTCORR": 8.68,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 194,
    "T2M": 18.36,
    "TS": 18.44,
    "PRECTOTCORR": 3.82,
    "WS2M": 1.09
  },
  {
    "YEAR": 2022,
    "DOY": 195,
    "T2M": 18.6,
    "TS": 18.59,
    "PRECTOTCORR": 3.03,
    "WS2M": 0.88
  },
  {
    "YEAR": 2022,
    "DOY": 196,
    "T2M": 19.26,
    "TS": 19.58,
    "PRECTOTCORR": 4.73,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 197,
    "T2M": 18.87,
    "TS": 18.92,
    "PRECTOTCORR": 2.35,
    "WS2M": 0.75
  },
  {
    "YEAR": 2022,
    "DOY": 198,
    "T2M": 17.93,
    "TS": 17.82,
    "PRECTOTCORR": 4.14,
    "WS2M": 1.83
  },
  {
    "YEAR": 2022,
    "DOY": 199,
    "T2M": 16.96,
    "TS": 16.86,
    "PRECTOTCORR": 1.38,
    "WS2M": 1.87
  },
  {
    "YEAR": 2022,
    "DOY": 200,
    "T2M": 17.45,
    "TS": 17.39,
    "PRECTOTCORR": 10.62,
    "WS2M": 1.58
  },
  {
    "YEAR": 2022,
    "DOY": 201,
    "T2M": 17.45,
    "TS": 17.54,
    "PRECTOTCORR": 4.78,
    "WS2M": 1.37
  },
  {
    "YEAR": 2022,
    "DOY": 202,
    "T2M": 17.96,
    "TS": 18.04,
    "PRECTOTCORR": 0.71,
    "WS2M": 1.39
  },
  {
    "YEAR": 2022,
    "DOY": 203,
    "T2M": 18.51,
    "TS": 18.75,
    "PRECTOTCORR": 3.44,
    "WS2M": 0.57
  },
  {
    "YEAR": 2022,
    "DOY": 204,
    "T2M": 18.73,
    "TS": 19.01,
    "PRECTOTCORR": 4.81,
    "WS2M": 1.04
  },
  {
    "YEAR": 2022,
    "DOY": 205,
    "T2M": 18.68,
    "TS": 18.86,
    "PRECTOTCORR": 12.4,
    "WS2M": 0.94
  },
  {
    "YEAR": 2022,
    "DOY": 206,
    "T2M": 18.08,
    "TS": 18.05,
    "PRECTOTCORR": 4.96,
    "WS2M": 0.95
  },
  {
    "YEAR": 2022,
    "DOY": 207,
    "T2M": 18.02,
    "TS": 18.29,
    "PRECTOTCORR": 8.95,
    "WS2M": 0.57
  },
  {
    "YEAR": 2022,
    "DOY": 208,
    "T2M": 17.91,
    "TS": 17.88,
    "PRECTOTCORR": 33.91,
    "WS2M": 0.73
  },
  {
    "YEAR": 2022,
    "DOY": 209,
    "T2M": 17.62,
    "TS": 17.72,
    "PRECTOTCORR": 6.97,
    "WS2M": 0.95
  },
  {
    "YEAR": 2022,
    "DOY": 210,
    "T2M": 18.04,
    "TS": 18.1,
    "PRECTOTCORR": 2.94,
    "WS2M": 1.0
  },
  {
    "YEAR": 2022,
    "DOY": 211,
    "T2M": 18.2,
    "TS": 18.33,
    "PRECTOTCORR": 13.03,
    "WS2M": 0.96
  },
  {
    "YEAR": 2022,
    "DOY": 212,
    "T2M": 18.61,
    "TS": 18.88,
    "PRECTOTCORR": 14.18,
    "WS2M": 1.02
  },
  {
    "YEAR": 2022,
    "DOY": 213,
    "T2M": 18.57,
    "TS": 18.8,
    "PRECTOTCORR": 7.18,
    "WS2M": 0.66
  },
  {
    "YEAR": 2022,
    "DOY": 214,
    "T2M": 18.23,
    "TS": 18.41,
    "PRECTOTCORR": 15.36,
    "WS2M": 1.13
  },
  {
    "YEAR": 2022,
    "DOY": 215,
    "T2M": 18.32,
    "TS": 18.36,
    "PRECTOTCORR": 2.75,
    "WS2M": 1.19
  },
  {
    "YEAR": 2022,
    "DOY": 216,
    "T2M": 18.35,
    "TS": 18.47,
    "PRECTOTCORR": 1.31,
    "WS2M": 1.02
  },
  {
    "YEAR": 2022,
    "DOY": 217,
    "T2M": 18.11,
    "TS": 18.2,
    "PRECTOTCORR": 28.05,
    "WS2M": 1.11
  },
  {
    "YEAR": 2022,
    "DOY": 218,
    "T2M": 17.78,
    "TS": 17.85,
    "PRECTOTCORR": 1.36,
    "WS2M": 1.41
  },
  {
    "YEAR": 2022,
    "DOY": 219,
    "T2M": 18.27,
    "TS": 18.34,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.24
  },
  {
    "YEAR": 2022,
    "DOY": 220,
    "T2M": 18.39,
    "TS": 18.4,
    "PRECTOTCORR": 4.15,
    "WS2M": 1.51
  },
  {
    "YEAR": 2022,
    "DOY": 221,
    "T2M": 18.58,
    "TS": 18.43,
    "PRECTOTCORR": 1.71,
    "WS2M": 1.19
  },
  {
    "YEAR": 2022,
    "DOY": 222,
    "T2M": 17.47,
    "TS": 17.13,
    "PRECTOTCORR": 0.38,
    "WS2M": 1.53
  },
  {
    "YEAR": 2022,
    "DOY": 223,
    "T2M": 17.9,
    "TS": 17.83,
    "PRECTOTCORR": 0.05,
    "WS2M": 1.39
  },
  {
    "YEAR": 2022,
    "DOY": 224,
    "T2M": 18.39,
    "TS": 18.43,
    "PRECTOTCORR": 23.79,
    "WS2M": 0.77
  },
  {
    "YEAR": 2022,
    "DOY": 225,
    "T2M": 18.06,
    "TS": 18.49,
    "PRECTOTCORR": 18.07,
    "WS2M": 0.72
  },
  {
    "YEAR": 2022,
    "DOY": 226,
    "T2M": 18.28,
    "TS": 18.34,
    "PRECTOTCORR": 14.27,
    "WS2M": 1.12
  },
  {
    "YEAR": 2022,
    "DOY": 227,
    "T2M": 18.11,
    "TS": 18.26,
    "PRECTOTCORR": 2.22,
    "WS2M": 1.18
  },
  {
    "YEAR": 2022,
    "DOY": 228,
    "T2M": 18.42,
    "TS": 18.61,
    "PRECTOTCORR": 3.6,
    "WS2M": 0.79
  },
  {
    "YEAR": 2022,
    "DOY": 229,
    "T2M": 19.09,
    "TS": 19.15,
    "PRECTOTCORR": 0.19,
    "WS2M": 0.97
  },
  {
    "YEAR": 2022,
    "DOY": 230,
    "T2M": 19.13,
    "TS": 18.84,
    "PRECTOTCORR": 0.28,
    "WS2M": 1.02
  },
  {
    "YEAR": 2022,
    "DOY": 231,
    "T2M": 18.72,
    "TS": 18.78,
    "PRECTOTCORR": 10.17,
    "WS2M": 1.32
  },
  {
    "YEAR": 2022,
    "DOY": 232,
    "T2M": 17.95,
    "TS": 17.96,
    "PRECTOTCORR": 9.64,
    "WS2M": 1.76
  },
  {
    "YEAR": 2022,
    "DOY": 233,
    "T2M": 17.65,
    "TS": 17.93,
    "PRECTOTCORR": 0.71,
    "WS2M": 1.34
  },
  {
    "YEAR": 2022,
    "DOY": 234,
    "T2M": 17.51,
    "TS": 17.74,
    "PRECTOTCORR": 0.12,
    "WS2M": 1.62
  },
  {
    "YEAR": 2022,
    "DOY": 235,
    "T2M": 17.44,
    "TS": 17.6,
    "PRECTOTCORR": 0.06,
    "WS2M": 1.54
  },
  {
    "YEAR": 2022,
    "DOY": 236,
    "T2M": 17.42,
    "TS": 17.49,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.63
  },
  {
    "YEAR": 2022,
    "DOY": 237,
    "T2M": 18.08,
    "TS": 18.04,
    "PRECTOTCORR": 0.45,
    "WS2M": 1.1
  },
  {
    "YEAR": 2022,
    "DOY": 238,
    "T2M": 18.09,
    "TS": 18.08,
    "PRECTOTCORR": 1.24,
    "WS2M": 0.94
  },
  {
    "YEAR": 2022,
    "DOY": 239,
    "T2M": 18.34,
    "TS": 18.4,
    "PRECTOTCORR": 0.71,
    "WS2M": 1.05
  },
  {
    "YEAR": 2022,
    "DOY": 240,
    "T2M": 17.14,
    "TS": 16.96,
    "PRECTOTCORR": 2.47,
    "WS2M": 1.63
  },
  {
    "YEAR": 2022,
    "DOY": 241,
    "T2M": 16.9,
    "TS": 16.88,
    "PRECTOTCORR": 8.14,
    "WS2M": 1.75
  },
  {
    "YEAR": 2022,
    "DOY": 242,
    "T2M": 18.04,
    "TS": 18.3,
    "PRECTOTCORR": 2.04,
    "WS2M": 1.32
  },
  {
    "YEAR": 2022,
    "DOY": 243,
    "T2M": 18.89,
    "TS": 18.76,
    "PRECTOTCORR": 2.08,
    "WS2M": 0.74
  },
  {
    "YEAR": 2022,
    "DOY": 244,
    "T2M": 18.37,
    "TS": 18.49,
    "PRECTOTCORR": 4.42,
    "WS2M": 0.7
  },
  {
    "YEAR": 2022,
    "DOY": 245,
    "T2M": 19.16,
    "TS": 19.43,
    "PRECTOTCORR": 6.33,
    "WS2M": 0.75
  },
  {
    "YEAR": 2022,
    "DOY": 246,
    "T2M": 18.4,
    "TS": 18.05,
    "PRECTOTCORR": 10.65,
    "WS2M": 1.64
  },
  {
    "YEAR": 2022,
    "DOY": 247,
    "T2M": 18.09,
    "TS": 18.27,
    "PRECTOTCORR": 1.7,
    "WS2M": 1.81
  },
  {
    "YEAR": 2022,
    "DOY": 248,
    "T2M": 18.09,
    "TS": 18.11,
    "PRECTOTCORR": 0.17,
    "WS2M": 1.63
  },
  {
    "YEAR": 2022,
    "DOY": 249,
    "T2M": 18.08,
    "TS": 18.1,
    "PRECTOTCORR": 0.33,
    "WS2M": 1.18
  },
  {
    "YEAR": 2022,
    "DOY": 250,
    "T2M": 18.75,
    "TS": 18.73,
    "PRECTOTCORR": 0.05,
    "WS2M": 1.08
  },
  {
    "YEAR": 2022,
    "DOY": 251,
    "T2M": 18.39,
    "TS": 18.53,
    "PRECTOTCORR": 2.48,
    "WS2M": 0.75
  },
  {
    "YEAR": 2022,
    "DOY": 252,
    "T2M": 19.34,
    "TS": 19.43,
    "PRECTOTCORR": 1.47,
    "WS2M": 1.02
  },
  {
    "YEAR": 2022,
    "DOY": 253,
    "T2M": 19.38,
    "TS": 19.33,
    "PRECTOTCORR": 1.59,
    "WS2M": 1.82
  },
  {
    "YEAR": 2022,
    "DOY": 254,
    "T2M": 18.75,
    "TS": 18.98,
    "PRECTOTCORR": 0.12,
    "WS2M": 1.23
  },
  {
    "YEAR": 2022,
    "DOY": 255,
    "T2M": 18.79,
    "TS": 19.22,
    "PRECTOTCORR": 1.28,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 256,
    "T2M": 18.8,
    "TS": 19.2,
    "PRECTOTCORR": 5.81,
    "WS2M": 1.22
  },
  {
    "YEAR": 2022,
    "DOY": 257,
    "T2M": 18.91,
    "TS": 19.15,
    "PRECTOTCORR": 3.45,
    "WS2M": 0.95
  },
  {
    "YEAR": 2022,
    "DOY": 258,
    "T2M": 19.08,
    "TS": 19.33,
    "PRECTOTCORR": 7.71,
    "WS2M": 0.85
  },
  {
    "YEAR": 2022,
    "DOY": 259,
    "T2M": 18.93,
    "TS": 19.14,
    "PRECTOTCORR": 9.33,
    "WS2M": 1.08
  },
  {
    "YEAR": 2022,
    "DOY": 260,
    "T2M": 18.7,
    "TS": 18.77,
    "PRECTOTCORR": 1.03,
    "WS2M": 1.09
  },
  {
    "YEAR": 2022,
    "DOY": 261,
    "T2M": 19.03,
    "TS": 19.09,
    "PRECTOTCORR": 1.01,
    "WS2M": 0.64
  },
  {
    "YEAR": 2022,
    "DOY": 262,
    "T2M": 18.18,
    "TS": 18.54,
    "PRECTOTCORR": 9.73,
    "WS2M": 0.62
  },
  {
    "YEAR": 2022,
    "DOY": 263,
    "T2M": 18.45,
    "TS": 18.94,
    "PRECTOTCORR": 8.2,
    "WS2M": 0.5
  },
  {
    "YEAR": 2022,
    "DOY": 264,
    "T2M": 18.02,
    "TS": 18.19,
    "PRECTOTCORR": 6.63,
    "WS2M": 0.52
  },
  {
    "YEAR": 2022,
    "DOY": 265,
    "T2M": 17.67,
    "TS": 17.95,
    "PRECTOTCORR": 3.97,
    "WS2M": 0.7
  },
  {
    "YEAR": 2022,
    "DOY": 266,
    "T2M": 18.82,
    "TS": 19.23,
    "PRECTOTCORR": 8.9,
    "WS2M": 0.67
  },
  {
    "YEAR": 2022,
    "DOY": 267,
    "T2M": 18.53,
    "TS": 18.66,
    "PRECTOTCORR": 13.12,
    "WS2M": 1.25
  },
  {
    "YEAR": 2022,
    "DOY": 268,
    "T2M": 18.65,
    "TS": 18.68,
    "PRECTOTCORR": 0.19,
    "WS2M": 0.78
  },
  {
    "YEAR": 2022,
    "DOY": 269,
    "T2M": 19.13,
    "TS": 19.03,
    "PRECTOTCORR": 0.03,
    "WS2M": 1.04
  },
  {
    "YEAR": 2022,
    "DOY": 270,
    "T2M": 18.86,
    "TS": 19.13,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.01
  },
  {
    "YEAR": 2022,
    "DOY": 271,
    "T2M": 18.81,
    "TS": 18.92,
    "PRECTOTCORR": 2.75,
    "WS2M": 0.77
  },
  {
    "YEAR": 2022,
    "DOY": 272,
    "T2M": 19.13,
    "TS": 19.44,
    "PRECTOTCORR": 1.56,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 273,
    "T2M": 18.69,
    "TS": 18.83,
    "PRECTOTCORR": 21.06,
    "WS2M": 1.17
  },
  {
    "YEAR": 2022,
    "DOY": 274,
    "T2M": 17.49,
    "TS": 17.58,
    "PRECTOTCORR": 7.68,
    "WS2M": 1.68
  },
  {
    "YEAR": 2022,
    "DOY": 275,
    "T2M": 17.61,
    "TS": 17.53,
    "PRECTOTCORR": 0.37,
    "WS2M": 1.84
  },
  {
    "YEAR": 2022,
    "DOY": 276,
    "T2M": 18.21,
    "TS": 18.14,
    "PRECTOTCORR": 3.08,
    "WS2M": 1.05
  },
  {
    "YEAR": 2022,
    "DOY": 277,
    "T2M": 18.93,
    "TS": 18.98,
    "PRECTOTCORR": 2.16,
    "WS2M": 0.66
  },
  {
    "YEAR": 2022,
    "DOY": 278,
    "T2M": 18.13,
    "TS": 18.4,
    "PRECTOTCORR": 12.9,
    "WS2M": 0.84
  },
  {
    "YEAR": 2022,
    "DOY": 279,
    "T2M": 18.43,
    "TS": 18.97,
    "PRECTOTCORR": 11.44,
    "WS2M": 0.83
  },
  {
    "YEAR": 2022,
    "DOY": 280,
    "T2M": 18.16,
    "TS": 18.17,
    "PRECTOTCORR": 16.35,
    "WS2M": 1.1
  },
  {
    "YEAR": 2022,
    "DOY": 281,
    "T2M": 18.2,
    "TS": 18.22,
    "PRECTOTCORR": 11.09,
    "WS2M": 1.18
  },
  {
    "YEAR": 2022,
    "DOY": 282,
    "T2M": 18.37,
    "TS": 18.65,
    "PRECTOTCORR": 0.67,
    "WS2M": 0.57
  },
  {
    "YEAR": 2022,
    "DOY": 283,
    "T2M": 18.73,
    "TS": 18.89,
    "PRECTOTCORR": 0.13,
    "WS2M": 1.38
  },
  {
    "YEAR": 2022,
    "DOY": 284,
    "T2M": 18.48,
    "TS": 18.55,
    "PRECTOTCORR": 0.12,
    "WS2M": 1.32
  },
  {
    "YEAR": 2022,
    "DOY": 285,
    "T2M": 19.3,
    "TS": 19.36,
    "PRECTOTCORR": 0.26,
    "WS2M": 0.63
  },
  {
    "YEAR": 2022,
    "DOY": 286,
    "T2M": 17.52,
    "TS": 17.64,
    "PRECTOTCORR": 7.44,
    "WS2M": 1.04
  },
  {
    "YEAR": 2022,
    "DOY": 287,
    "T2M": 18.8,
    "TS": 19.3,
    "PRECTOTCORR": 1.34,
    "WS2M": 1.19
  },
  {
    "YEAR": 2022,
    "DOY": 288,
    "T2M": 19.18,
    "TS": 19.5,
    "PRECTOTCORR": 6.99,
    "WS2M": 0.97
  },
  {
    "YEAR": 2022,
    "DOY": 289,
    "T2M": 18.85,
    "TS": 18.68,
    "PRECTOTCORR": 8.32,
    "WS2M": 0.76
  },
  {
    "YEAR": 2022,
    "DOY": 290,
    "T2M": 18.27,
    "TS": 18.6,
    "PRECTOTCORR": 10.06,
    "WS2M": 0.61
  },
  {
    "YEAR": 2022,
    "DOY": 291,
    "T2M": 18.38,
    "TS": 18.7,
    "PRECTOTCORR": 12.04,
    "WS2M": 0.58
  },
  {
    "YEAR": 2022,
    "DOY": 292,
    "T2M": 18.62,
    "TS": 19.04,
    "PRECTOTCORR": 29.62,
    "WS2M": 1.01
  },
  {
    "YEAR": 2022,
    "DOY": 293,
    "T2M": 18.36,
    "TS": 18.67,
    "PRECTOTCORR": 16.14,
    "WS2M": 0.78
  },
  {
    "YEAR": 2022,
    "DOY": 294,
    "T2M": 18.11,
    "TS": 18.15,
    "PRECTOTCORR": 3.77,
    "WS2M": 1.45
  },
  {
    "YEAR": 2022,
    "DOY": 295,
    "T2M": 18.58,
    "TS": 18.84,
    "PRECTOTCORR": 7.94,
    "WS2M": 1.07
  },
  {
    "YEAR": 2022,
    "DOY": 296,
    "T2M": 18.08,
    "TS": 18.23,
    "PRECTOTCORR": 22.77,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 297,
    "T2M": 18.62,
    "TS": 18.78,
    "PRECTOTCORR": 4.26,
    "WS2M": 0.81
  },
  {
    "YEAR": 2022,
    "DOY": 298,
    "T2M": 18.08,
    "TS": 18.13,
    "PRECTOTCORR": 5.37,
    "WS2M": 0.92
  },
  {
    "YEAR": 2022,
    "DOY": 299,
    "T2M": 18.51,
    "TS": 18.84,
    "PRECTOTCORR": 16.74,
    "WS2M": 0.95
  },
  {
    "YEAR": 2022,
    "DOY": 300,
    "T2M": 18.15,
    "TS": 18.64,
    "PRECTOTCORR": 7.35,
    "WS2M": 1.4
  },
  {
    "YEAR": 2022,
    "DOY": 301,
    "T2M": 17.8,
    "TS": 18.22,
    "PRECTOTCORR": 15.06,
    "WS2M": 1.17
  },
  {
    "YEAR": 2022,
    "DOY": 302,
    "T2M": 17.81,
    "TS": 18.29,
    "PRECTOTCORR": 10.44,
    "WS2M": 1.48
  },
  {
    "YEAR": 2022,
    "DOY": 303,
    "T2M": 18.11,
    "TS": 18.28,
    "PRECTOTCORR": 0.66,
    "WS2M": 1.58
  },
  {
    "YEAR": 2022,
    "DOY": 304,
    "T2M": 18.18,
    "TS": 18.43,
    "PRECTOTCORR": 0.04,
    "WS2M": 1.15
  },
  {
    "YEAR": 2022,
    "DOY": 305,
    "T2M": 18.94,
    "TS": 19.27,
    "PRECTOTCORR": 4.99,
    "WS2M": 0.9
  },
  {
    "YEAR": 2022,
    "DOY": 306,
    "T2M": 18.49,
    "TS": 18.43,
    "PRECTOTCORR": 14.3,
    "WS2M": 1.55
  },
  {
    "YEAR": 2022,
    "DOY": 307,
    "T2M": 17.75,
    "TS": 18.02,
    "PRECTOTCORR": 9.75,
    "WS2M": 1.21
  },
  {
    "YEAR": 2022,
    "DOY": 308,
    "T2M": 17.79,
    "TS": 17.65,
    "PRECTOTCORR": 4.3,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 309,
    "T2M": 17.45,
    "TS": 17.87,
    "PRECTOTCORR": 0.7,
    "WS2M": 1.01
  },
  {
    "YEAR": 2022,
    "DOY": 310,
    "T2M": 17.88,
    "TS": 18.46,
    "PRECTOTCORR": 9.62,
    "WS2M": 1.01
  },
  {
    "YEAR": 2022,
    "DOY": 311,
    "T2M": 18.18,
    "TS": 18.32,
    "PRECTOTCORR": 11.25,
    "WS2M": 0.79
  },
  {
    "YEAR": 2022,
    "DOY": 312,
    "T2M": 18.29,
    "TS": 18.55,
    "PRECTOTCORR": 15.55,
    "WS2M": 0.64
  },
  {
    "YEAR": 2022,
    "DOY": 313,
    "T2M": 17.77,
    "TS": 17.84,
    "PRECTOTCORR": 20.83,
    "WS2M": 0.85
  },
  {
    "YEAR": 2022,
    "DOY": 314,
    "T2M": 17.08,
    "TS": 17.25,
    "PRECTOTCORR": 1.84,
    "WS2M": 0.88
  },
  {
    "YEAR": 2022,
    "DOY": 315,
    "T2M": 17.31,
    "TS": 17.52,
    "PRECTOTCORR": 10.97,
    "WS2M": 1.05
  },
  {
    "YEAR": 2022,
    "DOY": 316,
    "T2M": 17.45,
    "TS": 17.77,
    "PRECTOTCORR": 4.19,
    "WS2M": 1.14
  },
  {
    "YEAR": 2022,
    "DOY": 317,
    "T2M": 18.4,
    "TS": 18.84,
    "PRECTOTCORR": 3.2,
    "WS2M": 0.98
  },
  {
    "YEAR": 2022,
    "DOY": 318,
    "T2M": 18.66,
    "TS": 19.18,
    "PRECTOTCORR": 2.71,
    "WS2M": 0.82
  },
  {
    "YEAR": 2022,
    "DOY": 319,
    "T2M": 18.69,
    "TS": 18.53,
    "PRECTOTCORR": 3.97,
    "WS2M": 1.02
  },
  {
    "YEAR": 2022,
    "DOY": 320,
    "T2M": 18.92,
    "TS": 18.94,
    "PRECTOTCORR": 2.2,
    "WS2M": 0.74
  },
  {
    "YEAR": 2022,
    "DOY": 321,
    "T2M": 18.15,
    "TS": 18.4,
    "PRECTOTCORR": 4.01,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 322,
    "T2M": 17.41,
    "TS": 17.33,
    "PRECTOTCORR": 3.28,
    "WS2M": 0.63
  },
  {
    "YEAR": 2022,
    "DOY": 323,
    "T2M": 18.68,
    "TS": 18.76,
    "PRECTOTCORR": 2.14,
    "WS2M": 0.55
  },
  {
    "YEAR": 2022,
    "DOY": 324,
    "T2M": 19.22,
    "TS": 19.51,
    "PRECTOTCORR": 6.32,
    "WS2M": 0.83
  },
  {
    "YEAR": 2022,
    "DOY": 325,
    "T2M": 19.03,
    "TS": 19.49,
    "PRECTOTCORR": 1.92,
    "WS2M": 1.36
  },
  {
    "YEAR": 2022,
    "DOY": 326,
    "T2M": 17.93,
    "TS": 18.07,
    "PRECTOTCORR": 1.56,
    "WS2M": 1.3
  },
  {
    "YEAR": 2022,
    "DOY": 327,
    "T2M": 17.71,
    "TS": 18.06,
    "PRECTOTCORR": 3.2,
    "WS2M": 1.14
  },
  {
    "YEAR": 2022,
    "DOY": 328,
    "T2M": 18.09,
    "TS": 18.59,
    "PRECTOTCORR": 3.88,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 329,
    "T2M": 18.45,
    "TS": 18.81,
    "PRECTOTCORR": 0.57,
    "WS2M": 0.48
  },
  {
    "YEAR": 2022,
    "DOY": 330,
    "T2M": 17.44,
    "TS": 17.23,
    "PRECTOTCORR": 7.78,
    "WS2M": 0.89
  },
  {
    "YEAR": 2022,
    "DOY": 331,
    "T2M": 17.83,
    "TS": 17.84,
    "PRECTOTCORR": 4.35,
    "WS2M": 0.59
  },
  {
    "YEAR": 2022,
    "DOY": 332,
    "T2M": 16.75,
    "TS": 16.88,
    "PRECTOTCORR": 10.99,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 333,
    "T2M": 16.77,
    "TS": 17.09,
    "PRECTOTCORR": 6.35,
    "WS2M": 1.13
  },
  {
    "YEAR": 2022,
    "DOY": 334,
    "T2M": 16.93,
    "TS": 17.41,
    "PRECTOTCORR": 2.47,
    "WS2M": 1.99
  },
  {
    "YEAR": 2022,
    "DOY": 335,
    "T2M": 16.96,
    "TS": 17.48,
    "PRECTOTCORR": 1.2,
    "WS2M": 1.82
  },
  {
    "YEAR": 2022,
    "DOY": 336,
    "T2M": 17.06,
    "TS": 17.65,
    "PRECTOTCORR": 0.63,
    "WS2M": 1.19
  },
  {
    "YEAR": 2022,
    "DOY": 337,
    "T2M": 17.18,
    "TS": 17.38,
    "PRECTOTCORR": 1.17,
    "WS2M": 0.89
  },
  {
    "YEAR": 2022,
    "DOY": 338,
    "T2M": 16.67,
    "TS": 16.82,
    "PRECTOTCORR": 10.81,
    "WS2M": 1.16
  },
  {
    "YEAR": 2022,
    "DOY": 339,
    "T2M": 17.02,
    "TS": 17.27,
    "PRECTOTCORR": 8.19,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 340,
    "T2M": 17.29,
    "TS": 17.62,
    "PRECTOTCORR": 10.37,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 341,
    "T2M": 17.16,
    "TS": 17.47,
    "PRECTOTCORR": 3.88,
    "WS2M": 0.71
  },
  {
    "YEAR": 2022,
    "DOY": 342,
    "T2M": 17.65,
    "TS": 18.14,
    "PRECTOTCORR": 0.7,
    "WS2M": 0.81
  },
  {
    "YEAR": 2022,
    "DOY": 343,
    "T2M": 18.47,
    "TS": 18.57,
    "PRECTOTCORR": 0.3,
    "WS2M": 0.72
  },
  {
    "YEAR": 2022,
    "DOY": 344,
    "T2M": 17.98,
    "TS": 18.14,
    "PRECTOTCORR": 0.25,
    "WS2M": 0.63
  },
  {
    "YEAR": 2022,
    "DOY": 345,
    "T2M": 17.86,
    "TS": 17.76,
    "PRECTOTCORR": 3.19,
    "WS2M": 0.69
  },
  {
    "YEAR": 2022,
    "DOY": 346,
    "T2M": 18.34,
    "TS": 18.38,
    "PRECTOTCORR": 2.23,
    "WS2M": 0.64
  },
  {
    "YEAR": 2022,
    "DOY": 347,
    "T2M": 18.26,
    "TS": 18.3,
    "PRECTOTCORR": 4.07,
    "WS2M": 0.7
  },
  {
    "YEAR": 2022,
    "DOY": 348,
    "T2M": 18.31,
    "TS": 18.03,
    "PRECTOTCORR": 1.52,
    "WS2M": 1.39
  },
  {
    "YEAR": 2022,
    "DOY": 349,
    "T2M": 18.62,
    "TS": 18.4,
    "PRECTOTCORR": 0.15,
    "WS2M": 1.11
  },
  {
    "YEAR": 2022,
    "DOY": 350,
    "T2M": 18.64,
    "TS": 18.41,
    "PRECTOTCORR": 0.5,
    "WS2M": 1.03
  },
  {
    "YEAR": 2022,
    "DOY": 351,
    "T2M": 19.07,
    "TS": 19.12,
    "PRECTOTCORR": 1.65,
    "WS2M": 0.96
  },
  {
    "YEAR": 2022,
    "DOY": 352,
    "T2M": 18.22,
    "TS": 18.18,
    "PRECTOTCORR": 2.8,
    "WS2M": 1.04
  },
  {
    "YEAR": 2022,
    "DOY": 353,
    "T2M": 18.36,
    "TS": 18.36,
    "PRECTOTCORR": 0.24,
    "WS2M": 1.05
  },
  {
    "YEAR": 2022,
    "DOY": 354,
    "T2M": 18.31,
    "TS": 18.11,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.27
  },
  {
    "YEAR": 2022,
    "DOY": 355,
    "T2M": 17.96,
    "TS": 18.1,
    "PRECTOTCORR": 0.44,
    "WS2M": 0.88
  },
  {
    "YEAR": 2022,
    "DOY": 356,
    "T2M": 19.15,
    "TS": 19.33,
    "PRECTOTCORR": 0.3,
    "WS2M": 0.85
  },
  {
    "YEAR": 2022,
    "DOY": 357,
    "T2M": 19.03,
    "TS": 19.14,
    "PRECTOTCORR": 1.14,
    "WS2M": 0.68
  },
  {
    "YEAR": 2022,
    "DOY": 358,
    "T2M": 18.31,
    "TS": 18.37,
    "PRECTOTCORR": 1.15,
    "WS2M": 1.0
  },
  {
    "YEAR": 2022,
    "DOY": 359,
    "T2M": 17.85,
    "TS": 17.87,
    "PRECTOTCORR": 4.08,
    "WS2M": 1.05
  },
  {
    "YEAR": 2022,
    "DOY": 360,
    "T2M": 17.35,
    "TS": 17.1,
    "PRECTOTCORR": 6.18,
    "WS2M": 0.8
  },
  {
    "YEAR": 2022,
    "DOY": 361,
    "T2M": 17.65,
    "TS": 17.66,
    "PRECTOTCORR": 0.33,
    "WS2M": 0.85
  },
  {
    "YEAR": 2022,
    "DOY": 362,
    "T2M": 18.23,
    "TS": 18.67,
    "PRECTOTCORR": 0.61,
    "WS2M": 0.54
  },
  {
    "YEAR": 2022,
    "DOY": 363,
    "T2M": 17.76,
    "TS": 17.99,
    "PRECTOTCORR": 0.5,
    "WS2M": 0.94
  },
  {
    "YEAR": 2022,
    "DOY": 364,
    "T2M": 18.78,
    "TS": 19.27,
    "PRECTOTCORR": 0.15,
    "WS2M": 0.94
  },
  {
    "YEAR": 2022,
    "DOY": 365,
    "T2M": 18.61,
    "TS": 19.1,
    "PRECTOTCORR": 2.02,
    "WS2M": 0.96
  },
  {
    "YEAR": 2023,
    "DOY": 1,
    "T2M": 16.9,
    "TS": 17.13,
    "PRECTOTCORR": 5.39,
    "WS2M": 0.81
  },
  {
    "YEAR": 2023,
    "DOY": 2,
    "T2M": 16.57,
    "TS": 16.8,
    "PRECTOTCORR": 6.31,
    "WS2M": 1.05
  },
  {
    "YEAR": 2023,
    "DOY": 3,
    "T2M": 16.58,
    "TS": 17.06,
    "PRECTOTCORR": 1.51,
    "WS2M": 1.49
  },
  {
    "YEAR": 2023,
    "DOY": 4,
    "T2M": 16.78,
    "TS": 17.41,
    "PRECTOTCORR": 2.95,
    "WS2M": 1.49
  },
  {
    "YEAR": 2023,
    "DOY": 5,
    "T2M": 17.63,
    "TS": 18.03,
    "PRECTOTCORR": 1.06,
    "WS2M": 0.86
  },
  {
    "YEAR": 2023,
    "DOY": 6,
    "T2M": 17.89,
    "TS": 18.37,
    "PRECTOTCORR": 4.78,
    "WS2M": 0.71
  },
  {
    "YEAR": 2023,
    "DOY": 7,
    "T2M": 17.54,
    "TS": 17.89,
    "PRECTOTCORR": 4.84,
    "WS2M": 0.72
  },
  {
    "YEAR": 2023,
    "DOY": 8,
    "T2M": 17.64,
    "TS": 17.75,
    "PRECTOTCORR": 3.17,
    "WS2M": 0.61
  },
  {
    "YEAR": 2023,
    "DOY": 9,
    "T2M": 17.5,
    "TS": 17.79,
    "PRECTOTCORR": 4.53,
    "WS2M": 0.72
  },
  {
    "YEAR": 2023,
    "DOY": 10,
    "T2M": 17.3,
    "TS": 17.57,
    "PRECTOTCORR": 20.57,
    "WS2M": 0.87
  },
  {
    "YEAR": 2023,
    "DOY": 11,
    "T2M": 17.53,
    "TS": 17.64,
    "PRECTOTCORR": 28.9,
    "WS2M": 1.05
  },
  {
    "YEAR": 2023,
    "DOY": 12,
    "T2M": 17.89,
    "TS": 18.01,
    "PRECTOTCORR": 10.91,
    "WS2M": 0.94
  },
  {
    "YEAR": 2023,
    "DOY": 13,
    "T2M": 18.5,
    "TS": 18.56,
    "PRECTOTCORR": 4.61,
    "WS2M": 0.65
  },
  {
    "YEAR": 2023,
    "DOY": 14,
    "T2M": 18.05,
    "TS": 18.5,
    "PRECTOTCORR": 16.57,
    "WS2M": 1.07
  },
  {
    "YEAR": 2023,
    "DOY": 15,
    "T2M": 17.24,
    "TS": 17.5,
    "PRECTOTCORR": 14.04,
    "WS2M": 0.78
  },
  {
    "YEAR": 2023,
    "DOY": 16,
    "T2M": 17.92,
    "TS": 18.45,
    "PRECTOTCORR": 5.36,
    "WS2M": 0.62
  },
  {
    "YEAR": 2023,
    "DOY": 17,
    "T2M": 17.75,
    "TS": 17.98,
    "PRECTOTCORR": 2.26,
    "WS2M": 0.7
  },
  {
    "YEAR": 2023,
    "DOY": 18,
    "T2M": 17.35,
    "TS": 17.58,
    "PRECTOTCORR": 4.13,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 19,
    "T2M": 17.08,
    "TS": 17.19,
    "PRECTOTCORR": 15.76,
    "WS2M": 1.04
  },
  {
    "YEAR": 2023,
    "DOY": 20,
    "T2M": 17.16,
    "TS": 17.25,
    "PRECTOTCORR": 7.16,
    "WS2M": 0.72
  },
  {
    "YEAR": 2023,
    "DOY": 21,
    "T2M": 17.84,
    "TS": 18.11,
    "PRECTOTCORR": 8.94,
    "WS2M": 0.81
  },
  {
    "YEAR": 2023,
    "DOY": 22,
    "T2M": 17.66,
    "TS": 17.81,
    "PRECTOTCORR": 4.91,
    "WS2M": 1.08
  },
  {
    "YEAR": 2023,
    "DOY": 23,
    "T2M": 17.71,
    "TS": 17.39,
    "PRECTOTCORR": 1.02,
    "WS2M": 1.66
  },
  {
    "YEAR": 2023,
    "DOY": 24,
    "T2M": 17.6,
    "TS": 17.39,
    "PRECTOTCORR": 0.01,
    "WS2M": 1.54
  },
  {
    "YEAR": 2023,
    "DOY": 25,
    "T2M": 18.29,
    "TS": 18.25,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.95
  },
  {
    "YEAR": 2023,
    "DOY": 26,
    "T2M": 18.13,
    "TS": 17.95,
    "PRECTOTCORR": 0.03,
    "WS2M": 1.05
  },
  {
    "YEAR": 2023,
    "DOY": 27,
    "T2M": 17.34,
    "TS": 17.11,
    "PRECTOTCORR": 0.01,
    "WS2M": 1.0
  },
  {
    "YEAR": 2023,
    "DOY": 28,
    "T2M": 17.06,
    "TS": 16.64,
    "PRECTOTCORR": 0.01,
    "WS2M": 0.97
  },
  {
    "YEAR": 2023,
    "DOY": 29,
    "T2M": 17.19,
    "TS": 16.68,
    "PRECTOTCORR": 0.62,
    "WS2M": 1.11
  },
  {
    "YEAR": 2023,
    "DOY": 30,
    "T2M": 18.14,
    "TS": 18.05,
    "PRECTOTCORR": 0.94,
    "WS2M": 1.06
  },
  {
    "YEAR": 2023,
    "DOY": 31,
    "T2M": 17.98,
    "TS": 18.5,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.03
  },
  {
    "YEAR": 2023,
    "DOY": 32,
    "T2M": 17.74,
    "TS": 17.82,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.12
  },
  {
    "YEAR": 2023,
    "DOY": 33,
    "T2M": 17.71,
    "TS": 17.76,
    "PRECTOTCORR": 0.43,
    "WS2M": 1.09
  },
  {
    "YEAR": 2023,
    "DOY": 34,
    "T2M": 17.83,
    "TS": 17.99,
    "PRECTOTCORR": 0.24,
    "WS2M": 0.88
  },
  {
    "YEAR": 2023,
    "DOY": 35,
    "T2M": 18.34,
    "TS": 18.55,
    "PRECTOTCORR": 0.01,
    "WS2M": 0.85
  },
  {
    "YEAR": 2023,
    "DOY": 36,
    "T2M": 17.97,
    "TS": 18.1,
    "PRECTOTCORR": 0.12,
    "WS2M": 1.22
  },
  {
    "YEAR": 2023,
    "DOY": 37,
    "T2M": 18.38,
    "TS": 18.62,
    "PRECTOTCORR": 0.03,
    "WS2M": 1.68
  },
  {
    "YEAR": 2023,
    "DOY": 38,
    "T2M": 18.77,
    "TS": 18.99,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.39
  },
  {
    "YEAR": 2023,
    "DOY": 39,
    "T2M": 19.1,
    "TS": 19.24,
    "PRECTOTCORR": 0.88,
    "WS2M": 1.26
  },
  {
    "YEAR": 2023,
    "DOY": 40,
    "T2M": 19.3,
    "TS": 19.68,
    "PRECTOTCORR": 2.2,
    "WS2M": 0.66
  },
  {
    "YEAR": 2023,
    "DOY": 41,
    "T2M": 19.73,
    "TS": 20.31,
    "PRECTOTCORR": 0.36,
    "WS2M": 0.95
  },
  {
    "YEAR": 2023,
    "DOY": 42,
    "T2M": 19.46,
    "TS": 19.8,
    "PRECTOTCORR": 1.19,
    "WS2M": 0.7
  },
  {
    "YEAR": 2023,
    "DOY": 43,
    "T2M": 19.25,
    "TS": 19.72,
    "PRECTOTCORR": 0.54,
    "WS2M": 1.03
  },
  {
    "YEAR": 2023,
    "DOY": 44,
    "T2M": 19.4,
    "TS": 19.76,
    "PRECTOTCORR": 0.87,
    "WS2M": 0.87
  },
  {
    "YEAR": 2023,
    "DOY": 45,
    "T2M": 19.81,
    "TS": 20.22,
    "PRECTOTCORR": 0.52,
    "WS2M": 0.78
  },
  {
    "YEAR": 2023,
    "DOY": 46,
    "T2M": 19.83,
    "TS": 20.09,
    "PRECTOTCORR": 1.91,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 47,
    "T2M": 19.02,
    "TS": 18.97,
    "PRECTOTCORR": 10.85,
    "WS2M": 0.64
  },
  {
    "YEAR": 2023,
    "DOY": 48,
    "T2M": 19.08,
    "TS": 19.47,
    "PRECTOTCORR": 5.44,
    "WS2M": 1.09
  },
  {
    "YEAR": 2023,
    "DOY": 49,
    "T2M": 16.92,
    "TS": 16.7,
    "PRECTOTCORR": 3.19,
    "WS2M": 1.16
  },
  {
    "YEAR": 2023,
    "DOY": 50,
    "T2M": 18.43,
    "TS": 18.89,
    "PRECTOTCORR": 2.58,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 51,
    "T2M": 18.33,
    "TS": 18.91,
    "PRECTOTCORR": 2.28,
    "WS2M": 0.9
  },
  {
    "YEAR": 2023,
    "DOY": 52,
    "T2M": 17.98,
    "TS": 18.61,
    "PRECTOTCORR": 9.01,
    "WS2M": 0.98
  },
  {
    "YEAR": 2023,
    "DOY": 53,
    "T2M": 17.29,
    "TS": 17.83,
    "PRECTOTCORR": 3.2,
    "WS2M": 1.04
  },
  {
    "YEAR": 2023,
    "DOY": 54,
    "T2M": 18.53,
    "TS": 19.01,
    "PRECTOTCORR": 0.01,
    "WS2M": 0.94
  },
  {
    "YEAR": 2023,
    "DOY": 55,
    "T2M": 19.15,
    "TS": 19.61,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.12
  },
  {
    "YEAR": 2023,
    "DOY": 56,
    "T2M": 19.34,
    "TS": 19.84,
    "PRECTOTCORR": 0.03,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 57,
    "T2M": 18.87,
    "TS": 19.4,
    "PRECTOTCORR": 0.01,
    "WS2M": 0.78
  },
  {
    "YEAR": 2023,
    "DOY": 58,
    "T2M": 19.65,
    "TS": 20.05,
    "PRECTOTCORR": 3.61,
    "WS2M": 0.93
  },
  {
    "YEAR": 2023,
    "DOY": 59,
    "T2M": 19.88,
    "TS": 20.06,
    "PRECTOTCORR": 4.52,
    "WS2M": 1.18
  },
  {
    "YEAR": 2023,
    "DOY": 60,
    "T2M": 19.05,
    "TS": 19.09,
    "PRECTOTCORR": 3.75,
    "WS2M": 0.48
  },
  {
    "YEAR": 2023,
    "DOY": 61,
    "T2M": 20.04,
    "TS": 20.49,
    "PRECTOTCORR": 1.55,
    "WS2M": 1.03
  },
  {
    "YEAR": 2023,
    "DOY": 62,
    "T2M": 20.7,
    "TS": 20.83,
    "PRECTOTCORR": 0.39,
    "WS2M": 1.26
  },
  {
    "YEAR": 2023,
    "DOY": 63,
    "T2M": 19.54,
    "TS": 19.25,
    "PRECTOTCORR": 12.18,
    "WS2M": 0.98
  },
  {
    "YEAR": 2023,
    "DOY": 64,
    "T2M": 19.02,
    "TS": 19.22,
    "PRECTOTCORR": 4.51,
    "WS2M": 0.88
  },
  {
    "YEAR": 2023,
    "DOY": 65,
    "T2M": 18.65,
    "TS": 18.91,
    "PRECTOTCORR": 2.13,
    "WS2M": 0.54
  },
  {
    "YEAR": 2023,
    "DOY": 66,
    "T2M": 18.39,
    "TS": 18.63,
    "PRECTOTCORR": 5.16,
    "WS2M": 0.53
  },
  {
    "YEAR": 2023,
    "DOY": 67,
    "T2M": 17.98,
    "TS": 18.1,
    "PRECTOTCORR": 4.61,
    "WS2M": 0.8
  },
  {
    "YEAR": 2023,
    "DOY": 68,
    "T2M": 16.92,
    "TS": 17.07,
    "PRECTOTCORR": 9.09,
    "WS2M": 1.01
  },
  {
    "YEAR": 2023,
    "DOY": 69,
    "T2M": 17.77,
    "TS": 18.38,
    "PRECTOTCORR": 15.25,
    "WS2M": 0.91
  },
  {
    "YEAR": 2023,
    "DOY": 70,
    "T2M": 16.91,
    "TS": 17.08,
    "PRECTOTCORR": 19.12,
    "WS2M": 0.91
  },
  {
    "YEAR": 2023,
    "DOY": 71,
    "T2M": 17.56,
    "TS": 17.81,
    "PRECTOTCORR": 22.44,
    "WS2M": 0.62
  },
  {
    "YEAR": 2023,
    "DOY": 72,
    "T2M": 18.18,
    "TS": 18.48,
    "PRECTOTCORR": 12.11,
    "WS2M": 0.77
  },
  {
    "YEAR": 2023,
    "DOY": 73,
    "T2M": 18.1,
    "TS": 18.58,
    "PRECTOTCORR": 7.73,
    "WS2M": 0.95
  },
  {
    "YEAR": 2023,
    "DOY": 74,
    "T2M": 17.87,
    "TS": 18.33,
    "PRECTOTCORR": 7.5,
    "WS2M": 0.93
  },
  {
    "YEAR": 2023,
    "DOY": 75,
    "T2M": 17.57,
    "TS": 17.95,
    "PRECTOTCORR": 1.17,
    "WS2M": 1.4
  },
  {
    "YEAR": 2023,
    "DOY": 76,
    "T2M": 18.52,
    "TS": 19.13,
    "PRECTOTCORR": 0.95,
    "WS2M": 1.02
  },
  {
    "YEAR": 2023,
    "DOY": 77,
    "T2M": 17.87,
    "TS": 18.14,
    "PRECTOTCORR": 3.42,
    "WS2M": 0.58
  },
  {
    "YEAR": 2023,
    "DOY": 78,
    "T2M": 17.94,
    "TS": 18.29,
    "PRECTOTCORR": 1.46,
    "WS2M": 1.09
  },
  {
    "YEAR": 2023,
    "DOY": 79,
    "T2M": 18.17,
    "TS": 18.69,
    "PRECTOTCORR": 0.18,
    "WS2M": 1.26
  },
  {
    "YEAR": 2023,
    "DOY": 80,
    "T2M": 18.48,
    "TS": 19.02,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.94
  },
  {
    "YEAR": 2023,
    "DOY": 81,
    "T2M": 19.42,
    "TS": 19.8,
    "PRECTOTCORR": 0.76,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 82,
    "T2M": 17.97,
    "TS": 18.41,
    "PRECTOTCORR": 2.29,
    "WS2M": 0.74
  },
  {
    "YEAR": 2023,
    "DOY": 83,
    "T2M": 19.01,
    "TS": 19.5,
    "PRECTOTCORR": 1.76,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 84,
    "T2M": 18.61,
    "TS": 19.12,
    "PRECTOTCORR": 3.54,
    "WS2M": 0.92
  },
  {
    "YEAR": 2023,
    "DOY": 85,
    "T2M": 18.7,
    "TS": 19.23,
    "PRECTOTCORR": 0.94,
    "WS2M": 0.76
  },
  {
    "YEAR": 2023,
    "DOY": 86,
    "T2M": 18.89,
    "TS": 19.14,
    "PRECTOTCORR": 6.88,
    "WS2M": 0.82
  },
  {
    "YEAR": 2023,
    "DOY": 87,
    "T2M": 19.02,
    "TS": 19.61,
    "PRECTOTCORR": 5.37,
    "WS2M": 0.83
  },
  {
    "YEAR": 2023,
    "DOY": 88,
    "T2M": 18.17,
    "TS": 18.64,
    "PRECTOTCORR": 3.31,
    "WS2M": 0.67
  },
  {
    "YEAR": 2023,
    "DOY": 89,
    "T2M": 19.14,
    "TS": 19.56,
    "PRECTOTCORR": 0.54,
    "WS2M": 0.81
  },
  {
    "YEAR": 2023,
    "DOY": 90,
    "T2M": 19.79,
    "TS": 20.19,
    "PRECTOTCORR": 5.07,
    "WS2M": 0.93
  },
  {
    "YEAR": 2023,
    "DOY": 91,
    "T2M": 18.73,
    "TS": 18.71,
    "PRECTOTCORR": 32.55,
    "WS2M": 0.62
  },
  {
    "YEAR": 2023,
    "DOY": 92,
    "T2M": 19.1,
    "TS": 19.18,
    "PRECTOTCORR": 5.52,
    "WS2M": 1.14
  },
  {
    "YEAR": 2023,
    "DOY": 93,
    "T2M": 19.85,
    "TS": 20.33,
    "PRECTOTCORR": 1.23,
    "WS2M": 1.12
  },
  {
    "YEAR": 2023,
    "DOY": 94,
    "T2M": 19.51,
    "TS": 19.9,
    "PRECTOTCORR": 2.54,
    "WS2M": 0.83
  },
  {
    "YEAR": 2023,
    "DOY": 95,
    "T2M": 18.64,
    "TS": 18.96,
    "PRECTOTCORR": 4.72,
    "WS2M": 0.57
  },
  {
    "YEAR": 2023,
    "DOY": 96,
    "T2M": 17.8,
    "TS": 17.79,
    "PRECTOTCORR": 8.29,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 97,
    "T2M": 18.2,
    "TS": 18.57,
    "PRECTOTCORR": 4.66,
    "WS2M": 0.97
  },
  {
    "YEAR": 2023,
    "DOY": 98,
    "T2M": 17.74,
    "TS": 17.52,
    "PRECTOTCORR": 9.25,
    "WS2M": 0.72
  },
  {
    "YEAR": 2023,
    "DOY": 99,
    "T2M": 18.21,
    "TS": 18.59,
    "PRECTOTCORR": 2.32,
    "WS2M": 1.34
  },
  {
    "YEAR": 2023,
    "DOY": 100,
    "T2M": 18.66,
    "TS": 18.83,
    "PRECTOTCORR": 1.91,
    "WS2M": 1.12
  },
  {
    "YEAR": 2023,
    "DOY": 101,
    "T2M": 19.04,
    "TS": 19.37,
    "PRECTOTCORR": 7.63,
    "WS2M": 0.91
  },
  {
    "YEAR": 2023,
    "DOY": 102,
    "T2M": 19.07,
    "TS": 19.36,
    "PRECTOTCORR": 3.81,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 103,
    "T2M": 19.45,
    "TS": 19.61,
    "PRECTOTCORR": 0.01,
    "WS2M": 0.96
  },
  {
    "YEAR": 2023,
    "DOY": 104,
    "T2M": 20.03,
    "TS": 20.33,
    "PRECTOTCORR": 0.19,
    "WS2M": 0.8
  },
  {
    "YEAR": 2023,
    "DOY": 105,
    "T2M": 19.47,
    "TS": 19.86,
    "PRECTOTCORR": 4.95,
    "WS2M": 0.91
  },
  {
    "YEAR": 2023,
    "DOY": 106,
    "T2M": 17.98,
    "TS": 18.14,
    "PRECTOTCORR": 22.5,
    "WS2M": 0.65
  },
  {
    "YEAR": 2023,
    "DOY": 107,
    "T2M": 18.6,
    "TS": 19.15,
    "PRECTOTCORR": 15.07,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 108,
    "T2M": 18.34,
    "TS": 18.78,
    "PRECTOTCORR": 6.49,
    "WS2M": 1.23
  },
  {
    "YEAR": 2023,
    "DOY": 109,
    "T2M": 18.59,
    "TS": 18.75,
    "PRECTOTCORR": 0.13,
    "WS2M": 0.66
  },
  {
    "YEAR": 2023,
    "DOY": 110,
    "T2M": 18.47,
    "TS": 18.28,
    "PRECTOTCORR": 6.38,
    "WS2M": 0.94
  },
  {
    "YEAR": 2023,
    "DOY": 111,
    "T2M": 18.32,
    "TS": 18.18,
    "PRECTOTCORR": 4.78,
    "WS2M": 0.78
  },
  {
    "YEAR": 2023,
    "DOY": 112,
    "T2M": 17.84,
    "TS": 18.18,
    "PRECTOTCORR": 6.19,
    "WS2M": 0.95
  },
  {
    "YEAR": 2023,
    "DOY": 113,
    "T2M": 17.99,
    "TS": 18.39,
    "PRECTOTCORR": 5.91,
    "WS2M": 0.87
  },
  {
    "YEAR": 2023,
    "DOY": 114,
    "T2M": 16.86,
    "TS": 16.88,
    "PRECTOTCORR": 12.05,
    "WS2M": 0.96
  },
  {
    "YEAR": 2023,
    "DOY": 115,
    "T2M": 17.99,
    "TS": 18.52,
    "PRECTOTCORR": 9.52,
    "WS2M": 0.95
  },
  {
    "YEAR": 2023,
    "DOY": 116,
    "T2M": 17.67,
    "TS": 17.56,
    "PRECTOTCORR": 3.84,
    "WS2M": 0.65
  },
  {
    "YEAR": 2023,
    "DOY": 117,
    "T2M": 18.89,
    "TS": 19.25,
    "PRECTOTCORR": 23.06,
    "WS2M": 0.85
  },
  {
    "YEAR": 2023,
    "DOY": 118,
    "T2M": 19.05,
    "TS": 19.16,
    "PRECTOTCORR": 6.82,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 119,
    "T2M": 18.99,
    "TS": 19.05,
    "PRECTOTCORR": 3.89,
    "WS2M": 1.15
  },
  {
    "YEAR": 2023,
    "DOY": 120,
    "T2M": 18.85,
    "TS": 18.57,
    "PRECTOTCORR": 1.8,
    "WS2M": 1.13
  },
  {
    "YEAR": 2023,
    "DOY": 121,
    "T2M": 18.9,
    "TS": 18.78,
    "PRECTOTCORR": 4.69,
    "WS2M": 0.93
  },
  {
    "YEAR": 2023,
    "DOY": 122,
    "T2M": 19.66,
    "TS": 19.48,
    "PRECTOTCORR": 3.3,
    "WS2M": 1.49
  },
  {
    "YEAR": 2023,
    "DOY": 123,
    "T2M": 19.2,
    "TS": 19.04,
    "PRECTOTCORR": 17.52,
    "WS2M": 1.71
  },
  {
    "YEAR": 2023,
    "DOY": 124,
    "T2M": 19.0,
    "TS": 19.03,
    "PRECTOTCORR": 5.2,
    "WS2M": 1.49
  },
  {
    "YEAR": 2023,
    "DOY": 125,
    "T2M": 20.08,
    "TS": 20.27,
    "PRECTOTCORR": 0.04,
    "WS2M": 1.64
  },
  {
    "YEAR": 2023,
    "DOY": 126,
    "T2M": 20.01,
    "TS": 19.97,
    "PRECTOTCORR": 0.4,
    "WS2M": 1.65
  },
  {
    "YEAR": 2023,
    "DOY": 127,
    "T2M": 19.71,
    "TS": 19.78,
    "PRECTOTCORR": 0.08,
    "WS2M": 1.35
  },
  {
    "YEAR": 2023,
    "DOY": 128,
    "T2M": 19.67,
    "TS": 19.51,
    "PRECTOTCORR": 1.67,
    "WS2M": 1.97
  },
  {
    "YEAR": 2023,
    "DOY": 129,
    "T2M": 19.32,
    "TS": 19.07,
    "PRECTOTCORR": 8.1,
    "WS2M": 1.79
  },
  {
    "YEAR": 2023,
    "DOY": 130,
    "T2M": 18.61,
    "TS": 18.74,
    "PRECTOTCORR": 6.82,
    "WS2M": 1.03
  },
  {
    "YEAR": 2023,
    "DOY": 131,
    "T2M": 18.98,
    "TS": 19.05,
    "PRECTOTCORR": 4.34,
    "WS2M": 0.64
  },
  {
    "YEAR": 2023,
    "DOY": 132,
    "T2M": 19.17,
    "TS": 19.21,
    "PRECTOTCORR": 0.76,
    "WS2M": 0.67
  },
  {
    "YEAR": 2023,
    "DOY": 133,
    "T2M": 19.72,
    "TS": 19.59,
    "PRECTOTCORR": 17.63,
    "WS2M": 1.46
  },
  {
    "YEAR": 2023,
    "DOY": 134,
    "T2M": 18.7,
    "TS": 18.2,
    "PRECTOTCORR": 6.85,
    "WS2M": 1.05
  },
  {
    "YEAR": 2023,
    "DOY": 135,
    "T2M": 19.12,
    "TS": 18.86,
    "PRECTOTCORR": 0.65,
    "WS2M": 1.27
  },
  {
    "YEAR": 2023,
    "DOY": 136,
    "T2M": 18.74,
    "TS": 18.81,
    "PRECTOTCORR": 10.12,
    "WS2M": 0.9
  },
  {
    "YEAR": 2023,
    "DOY": 137,
    "T2M": 19.49,
    "TS": 19.64,
    "PRECTOTCORR": 4.36,
    "WS2M": 0.6
  },
  {
    "YEAR": 2023,
    "DOY": 138,
    "T2M": 20.42,
    "TS": 20.52,
    "PRECTOTCORR": 0.05,
    "WS2M": 0.95
  },
  {
    "YEAR": 2023,
    "DOY": 139,
    "T2M": 19.85,
    "TS": 20.0,
    "PRECTOTCORR": 0.62,
    "WS2M": 0.91
  },
  {
    "YEAR": 2023,
    "DOY": 140,
    "T2M": 19.98,
    "TS": 19.95,
    "PRECTOTCORR": 12.35,
    "WS2M": 0.99
  },
  {
    "YEAR": 2023,
    "DOY": 141,
    "T2M": 20.21,
    "TS": 20.5,
    "PRECTOTCORR": 9.64,
    "WS2M": 0.72
  },
  {
    "YEAR": 2023,
    "DOY": 142,
    "T2M": 19.36,
    "TS": 19.47,
    "PRECTOTCORR": 9.0,
    "WS2M": 0.74
  },
  {
    "YEAR": 2023,
    "DOY": 143,
    "T2M": 18.91,
    "TS": 19.18,
    "PRECTOTCORR": 3.91,
    "WS2M": 0.74
  },
  {
    "YEAR": 2023,
    "DOY": 144,
    "T2M": 19.05,
    "TS": 19.31,
    "PRECTOTCORR": 10.05,
    "WS2M": 0.77
  },
  {
    "YEAR": 2023,
    "DOY": 145,
    "T2M": 18.35,
    "TS": 18.21,
    "PRECTOTCORR": 33.01,
    "WS2M": 1.06
  },
  {
    "YEAR": 2023,
    "DOY": 146,
    "T2M": 18.65,
    "TS": 18.72,
    "PRECTOTCORR": 13.55,
    "WS2M": 0.77
  },
  {
    "YEAR": 2023,
    "DOY": 147,
    "T2M": 18.62,
    "TS": 18.46,
    "PRECTOTCORR": 5.88,
    "WS2M": 0.97
  },
  {
    "YEAR": 2023,
    "DOY": 148,
    "T2M": 18.77,
    "TS": 18.7,
    "PRECTOTCORR": 1.78,
    "WS2M": 0.9
  },
  {
    "YEAR": 2023,
    "DOY": 149,
    "T2M": 19.04,
    "TS": 19.11,
    "PRECTOTCORR": 13.53,
    "WS2M": 0.86
  },
  {
    "YEAR": 2023,
    "DOY": 150,
    "T2M": 19.17,
    "TS": 19.02,
    "PRECTOTCORR": 5.52,
    "WS2M": 1.39
  },
  {
    "YEAR": 2023,
    "DOY": 151,
    "T2M": 18.61,
    "TS": 18.65,
    "PRECTOTCORR": 9.49,
    "WS2M": 1.17
  },
  {
    "YEAR": 2023,
    "DOY": 152,
    "T2M": 18.34,
    "TS": 18.35,
    "PRECTOTCORR": 5.2,
    "WS2M": 1.3
  },
  {
    "YEAR": 2023,
    "DOY": 153,
    "T2M": 17.65,
    "TS": 17.54,
    "PRECTOTCORR": 11.1,
    "WS2M": 1.76
  },
  {
    "YEAR": 2023,
    "DOY": 154,
    "T2M": 18.09,
    "TS": 18.04,
    "PRECTOTCORR": 0.46,
    "WS2M": 1.26
  },
  {
    "YEAR": 2023,
    "DOY": 155,
    "T2M": 18.3,
    "TS": 18.08,
    "PRECTOTCORR": 0.61,
    "WS2M": 1.54
  },
  {
    "YEAR": 2023,
    "DOY": 156,
    "T2M": 18.49,
    "TS": 18.25,
    "PRECTOTCORR": 3.47,
    "WS2M": 1.5
  },
  {
    "YEAR": 2023,
    "DOY": 157,
    "T2M": 17.97,
    "TS": 17.9,
    "PRECTOTCORR": 1.59,
    "WS2M": 1.63
  },
  {
    "YEAR": 2023,
    "DOY": 158,
    "T2M": 18.22,
    "TS": 18.22,
    "PRECTOTCORR": 7.76,
    "WS2M": 1.2
  },
  {
    "YEAR": 2023,
    "DOY": 159,
    "T2M": 18.58,
    "TS": 18.55,
    "PRECTOTCORR": 13.51,
    "WS2M": 1.28
  },
  {
    "YEAR": 2023,
    "DOY": 160,
    "T2M": 18.84,
    "TS": 18.78,
    "PRECTOTCORR": 3.13,
    "WS2M": 1.17
  },
  {
    "YEAR": 2023,
    "DOY": 161,
    "T2M": 19.03,
    "TS": 18.88,
    "PRECTOTCORR": 3.34,
    "WS2M": 0.88
  },
  {
    "YEAR": 2023,
    "DOY": 162,
    "T2M": 18.94,
    "TS": 18.79,
    "PRECTOTCORR": 19.58,
    "WS2M": 0.98
  },
  {
    "YEAR": 2023,
    "DOY": 163,
    "T2M": 19.01,
    "TS": 18.89,
    "PRECTOTCORR": 0.73,
    "WS2M": 1.49
  },
  {
    "YEAR": 2023,
    "DOY": 164,
    "T2M": 18.77,
    "TS": 18.57,
    "PRECTOTCORR": 2.71,
    "WS2M": 2.04
  },
  {
    "YEAR": 2023,
    "DOY": 165,
    "T2M": 18.27,
    "TS": 17.95,
    "PRECTOTCORR": 15.3,
    "WS2M": 2.34
  },
  {
    "YEAR": 2023,
    "DOY": 166,
    "T2M": 17.69,
    "TS": 17.6,
    "PRECTOTCORR": 2.48,
    "WS2M": 2.37
  },
  {
    "YEAR": 2023,
    "DOY": 167,
    "T2M": 18.0,
    "TS": 17.89,
    "PRECTOTCORR": 2.53,
    "WS2M": 1.85
  },
  {
    "YEAR": 2023,
    "DOY": 168,
    "T2M": 17.96,
    "TS": 17.85,
    "PRECTOTCORR": 1.33,
    "WS2M": 2.12
  },
  {
    "YEAR": 2023,
    "DOY": 169,
    "T2M": 17.48,
    "TS": 17.37,
    "PRECTOTCORR": 1.41,
    "WS2M": 2.28
  },
  {
    "YEAR": 2023,
    "DOY": 170,
    "T2M": 17.73,
    "TS": 17.67,
    "PRECTOTCORR": 0.11,
    "WS2M": 2.29
  },
  {
    "YEAR": 2023,
    "DOY": 171,
    "T2M": 18.64,
    "TS": 18.48,
    "PRECTOTCORR": 1.11,
    "WS2M": 2.15
  },
  {
    "YEAR": 2023,
    "DOY": 172,
    "T2M": 19.24,
    "TS": 18.77,
    "PRECTOTCORR": 10.09,
    "WS2M": 1.58
  },
  {
    "YEAR": 2023,
    "DOY": 173,
    "T2M": 19.35,
    "TS": 18.96,
    "PRECTOTCORR": 11.39,
    "WS2M": 0.97
  },
  {
    "YEAR": 2023,
    "DOY": 174,
    "T2M": 19.61,
    "TS": 19.49,
    "PRECTOTCORR": 4.78,
    "WS2M": 1.11
  },
  {
    "YEAR": 2023,
    "DOY": 175,
    "T2M": 18.43,
    "TS": 18.6,
    "PRECTOTCORR": 4.25,
    "WS2M": 1.36
  },
  {
    "YEAR": 2023,
    "DOY": 176,
    "T2M": 17.55,
    "TS": 17.32,
    "PRECTOTCORR": 9.33,
    "WS2M": 1.46
  },
  {
    "YEAR": 2023,
    "DOY": 177,
    "T2M": 18.03,
    "TS": 17.89,
    "PRECTOTCORR": 2.94,
    "WS2M": 1.16
  },
  {
    "YEAR": 2023,
    "DOY": 178,
    "T2M": 18.42,
    "TS": 18.43,
    "PRECTOTCORR": 7.32,
    "WS2M": 1.11
  },
  {
    "YEAR": 2023,
    "DOY": 179,
    "T2M": 18.75,
    "TS": 18.71,
    "PRECTOTCORR": 1.4,
    "WS2M": 1.42
  },
  {
    "YEAR": 2023,
    "DOY": 180,
    "T2M": 19.27,
    "TS": 19.12,
    "PRECTOTCORR": 1.49,
    "WS2M": 2.23
  },
  {
    "YEAR": 2023,
    "DOY": 181,
    "T2M": 18.18,
    "TS": 18.23,
    "PRECTOTCORR": 1.33,
    "WS2M": 2.33
  },
  {
    "YEAR": 2023,
    "DOY": 182,
    "T2M": 18.89,
    "TS": 18.75,
    "PRECTOTCORR": 10.95,
    "WS2M": 1.75
  },
  {
    "YEAR": 2023,
    "DOY": 183,
    "T2M": 18.36,
    "TS": 18.16,
    "PRECTOTCORR": 8.67,
    "WS2M": 1.08
  },
  {
    "YEAR": 2023,
    "DOY": 184,
    "T2M": 19.19,
    "TS": 19.24,
    "PRECTOTCORR": 10.71,
    "WS2M": 0.72
  },
  {
    "YEAR": 2023,
    "DOY": 185,
    "T2M": 18.88,
    "TS": 18.76,
    "PRECTOTCORR": 9.68,
    "WS2M": 0.56
  },
  {
    "YEAR": 2023,
    "DOY": 186,
    "T2M": 19.16,
    "TS": 19.22,
    "PRECTOTCORR": 9.57,
    "WS2M": 0.91
  },
  {
    "YEAR": 2023,
    "DOY": 187,
    "T2M": 19.3,
    "TS": 19.11,
    "PRECTOTCORR": 6.4,
    "WS2M": 1.02
  },
  {
    "YEAR": 2023,
    "DOY": 188,
    "T2M": 18.89,
    "TS": 18.52,
    "PRECTOTCORR": 11.34,
    "WS2M": 0.67
  },
  {
    "YEAR": 2023,
    "DOY": 189,
    "T2M": 18.58,
    "TS": 18.4,
    "PRECTOTCORR": 2.69,
    "WS2M": 1.32
  },
  {
    "YEAR": 2023,
    "DOY": 190,
    "T2M": 17.83,
    "TS": 17.84,
    "PRECTOTCORR": 1.77,
    "WS2M": 2.2
  },
  {
    "YEAR": 2023,
    "DOY": 191,
    "T2M": 18.59,
    "TS": 18.45,
    "PRECTOTCORR": 2.42,
    "WS2M": 1.61
  },
  {
    "YEAR": 2023,
    "DOY": 192,
    "T2M": 19.16,
    "TS": 18.95,
    "PRECTOTCORR": 0.13,
    "WS2M": 1.82
  },
  {
    "YEAR": 2023,
    "DOY": 193,
    "T2M": 18.29,
    "TS": 18.09,
    "PRECTOTCORR": 0.6,
    "WS2M": 1.22
  },
  {
    "YEAR": 2023,
    "DOY": 194,
    "T2M": 19.25,
    "TS": 18.99,
    "PRECTOTCORR": 7.82,
    "WS2M": 1.89
  },
  {
    "YEAR": 2023,
    "DOY": 195,
    "T2M": 19.34,
    "TS": 19.13,
    "PRECTOTCORR": 8.69,
    "WS2M": 1.65
  },
  {
    "YEAR": 2023,
    "DOY": 196,
    "T2M": 18.7,
    "TS": 18.63,
    "PRECTOTCORR": 0.3,
    "WS2M": 2.05
  },
  {
    "YEAR": 2023,
    "DOY": 197,
    "T2M": 18.89,
    "TS": 18.79,
    "PRECTOTCORR": 8.07,
    "WS2M": 2.14
  },
  {
    "YEAR": 2023,
    "DOY": 198,
    "T2M": 17.87,
    "TS": 17.71,
    "PRECTOTCORR": 5.71,
    "WS2M": 2.31
  },
  {
    "YEAR": 2023,
    "DOY": 199,
    "T2M": 17.46,
    "TS": 17.46,
    "PRECTOTCORR": 0.16,
    "WS2M": 2.83
  },
  {
    "YEAR": 2023,
    "DOY": 200,
    "T2M": 18.13,
    "TS": 17.9,
    "PRECTOTCORR": 2.73,
    "WS2M": 2.9
  },
  {
    "YEAR": 2023,
    "DOY": 201,
    "T2M": 17.95,
    "TS": 17.9,
    "PRECTOTCORR": 2.72,
    "WS2M": 2.93
  },
  {
    "YEAR": 2023,
    "DOY": 202,
    "T2M": 19.02,
    "TS": 18.43,
    "PRECTOTCORR": 5.29,
    "WS2M": 2.3
  },
  {
    "YEAR": 2023,
    "DOY": 203,
    "T2M": 18.86,
    "TS": 18.75,
    "PRECTOTCORR": 0.16,
    "WS2M": 2.17
  },
  {
    "YEAR": 2023,
    "DOY": 204,
    "T2M": 18.54,
    "TS": 18.44,
    "PRECTOTCORR": 2.24,
    "WS2M": 1.7
  },
  {
    "YEAR": 2023,
    "DOY": 205,
    "T2M": 18.72,
    "TS": 18.66,
    "PRECTOTCORR": 3.28,
    "WS2M": 1.33
  },
  {
    "YEAR": 2023,
    "DOY": 206,
    "T2M": 18.61,
    "TS": 18.67,
    "PRECTOTCORR": 2.48,
    "WS2M": 1.23
  },
  {
    "YEAR": 2023,
    "DOY": 207,
    "T2M": 19.05,
    "TS": 19.45,
    "PRECTOTCORR": 10.67,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 208,
    "T2M": 19.76,
    "TS": 19.85,
    "PRECTOTCORR": 6.44,
    "WS2M": 1.46
  },
  {
    "YEAR": 2023,
    "DOY": 209,
    "T2M": 19.91,
    "TS": 19.72,
    "PRECTOTCORR": 3.43,
    "WS2M": 1.89
  },
  {
    "YEAR": 2023,
    "DOY": 210,
    "T2M": 19.64,
    "TS": 19.64,
    "PRECTOTCORR": 0.81,
    "WS2M": 2.13
  },
  {
    "YEAR": 2023,
    "DOY": 211,
    "T2M": 18.96,
    "TS": 18.77,
    "PRECTOTCORR": 3.55,
    "WS2M": 2.13
  },
  {
    "YEAR": 2023,
    "DOY": 212,
    "T2M": 18.22,
    "TS": 18.06,
    "PRECTOTCORR": 1.93,
    "WS2M": 2.54
  },
  {
    "YEAR": 2023,
    "DOY": 213,
    "T2M": 17.51,
    "TS": 17.56,
    "PRECTOTCORR": 1.24,
    "WS2M": 2.67
  },
  {
    "YEAR": 2023,
    "DOY": 214,
    "T2M": 16.83,
    "TS": 16.8,
    "PRECTOTCORR": 7.08,
    "WS2M": 2.36
  },
  {
    "YEAR": 2023,
    "DOY": 215,
    "T2M": 16.9,
    "TS": 16.97,
    "PRECTOTCORR": 1.17,
    "WS2M": 2.11
  },
  {
    "YEAR": 2023,
    "DOY": 216,
    "T2M": 17.53,
    "TS": 17.54,
    "PRECTOTCORR": 6.64,
    "WS2M": 2.07
  },
  {
    "YEAR": 2023,
    "DOY": 217,
    "T2M": 18.46,
    "TS": 18.49,
    "PRECTOTCORR": 4.2,
    "WS2M": 1.6
  },
  {
    "YEAR": 2023,
    "DOY": 218,
    "T2M": 19.01,
    "TS": 18.9,
    "PRECTOTCORR": 1.15,
    "WS2M": 1.74
  },
  {
    "YEAR": 2023,
    "DOY": 219,
    "T2M": 19.66,
    "TS": 19.56,
    "PRECTOTCORR": 2.59,
    "WS2M": 1.86
  },
  {
    "YEAR": 2023,
    "DOY": 220,
    "T2M": 18.98,
    "TS": 18.88,
    "PRECTOTCORR": 0.73,
    "WS2M": 2.29
  },
  {
    "YEAR": 2023,
    "DOY": 221,
    "T2M": 18.83,
    "TS": 18.66,
    "PRECTOTCORR": 1.21,
    "WS2M": 1.49
  },
  {
    "YEAR": 2023,
    "DOY": 222,
    "T2M": 18.4,
    "TS": 18.49,
    "PRECTOTCORR": 3.0,
    "WS2M": 1.54
  },
  {
    "YEAR": 2023,
    "DOY": 223,
    "T2M": 18.58,
    "TS": 18.7,
    "PRECTOTCORR": 2.74,
    "WS2M": 2.19
  },
  {
    "YEAR": 2023,
    "DOY": 224,
    "T2M": 18.82,
    "TS": 18.71,
    "PRECTOTCORR": 4.0,
    "WS2M": 1.59
  },
  {
    "YEAR": 2023,
    "DOY": 225,
    "T2M": 19.01,
    "TS": 18.83,
    "PRECTOTCORR": 1.38,
    "WS2M": 2.02
  },
  {
    "YEAR": 2023,
    "DOY": 226,
    "T2M": 18.9,
    "TS": 18.75,
    "PRECTOTCORR": 17.93,
    "WS2M": 2.05
  },
  {
    "YEAR": 2023,
    "DOY": 227,
    "T2M": 18.4,
    "TS": 18.34,
    "PRECTOTCORR": 4.54,
    "WS2M": 1.27
  },
  {
    "YEAR": 2023,
    "DOY": 228,
    "T2M": 18.76,
    "TS": 19.08,
    "PRECTOTCORR": 0.91,
    "WS2M": 1.07
  },
  {
    "YEAR": 2023,
    "DOY": 229,
    "T2M": 19.54,
    "TS": 19.89,
    "PRECTOTCORR": 1.4,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 230,
    "T2M": 20.02,
    "TS": 20.24,
    "PRECTOTCORR": 2.93,
    "WS2M": 0.73
  },
  {
    "YEAR": 2023,
    "DOY": 231,
    "T2M": 20.48,
    "TS": 20.59,
    "PRECTOTCORR": 8.93,
    "WS2M": 0.8
  },
  {
    "YEAR": 2023,
    "DOY": 232,
    "T2M": 20.26,
    "TS": 20.33,
    "PRECTOTCORR": 6.08,
    "WS2M": 0.9
  },
  {
    "YEAR": 2023,
    "DOY": 233,
    "T2M": 19.82,
    "TS": 20.01,
    "PRECTOTCORR": 22.8,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 234,
    "T2M": 19.57,
    "TS": 19.59,
    "PRECTOTCORR": 4.61,
    "WS2M": 0.97
  },
  {
    "YEAR": 2023,
    "DOY": 235,
    "T2M": 19.48,
    "TS": 19.66,
    "PRECTOTCORR": 3.31,
    "WS2M": 0.87
  },
  {
    "YEAR": 2023,
    "DOY": 236,
    "T2M": 19.69,
    "TS": 19.9,
    "PRECTOTCORR": 8.85,
    "WS2M": 1.1
  },
  {
    "YEAR": 2023,
    "DOY": 237,
    "T2M": 19.58,
    "TS": 19.71,
    "PRECTOTCORR": 9.56,
    "WS2M": 1.07
  },
  {
    "YEAR": 2023,
    "DOY": 238,
    "T2M": 19.18,
    "TS": 19.19,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.5
  },
  {
    "YEAR": 2023,
    "DOY": 239,
    "T2M": 18.14,
    "TS": 17.94,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.65
  },
  {
    "YEAR": 2023,
    "DOY": 240,
    "T2M": 18.47,
    "TS": 18.39,
    "PRECTOTCORR": 0.15,
    "WS2M": 1.91
  },
  {
    "YEAR": 2023,
    "DOY": 241,
    "T2M": 18.73,
    "TS": 18.78,
    "PRECTOTCORR": 1.75,
    "WS2M": 2.01
  },
  {
    "YEAR": 2023,
    "DOY": 242,
    "T2M": 18.5,
    "TS": 18.6,
    "PRECTOTCORR": 0.86,
    "WS2M": 2.34
  },
  {
    "YEAR": 2023,
    "DOY": 243,
    "T2M": 18.9,
    "TS": 19.01,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.98
  },
  {
    "YEAR": 2023,
    "DOY": 244,
    "T2M": 19.49,
    "TS": 19.71,
    "PRECTOTCORR": 1.81,
    "WS2M": 1.76
  },
  {
    "YEAR": 2023,
    "DOY": 245,
    "T2M": 19.31,
    "TS": 19.04,
    "PRECTOTCORR": 8.68,
    "WS2M": 0.96
  },
  {
    "YEAR": 2023,
    "DOY": 246,
    "T2M": 19.63,
    "TS": 19.77,
    "PRECTOTCORR": 18.82,
    "WS2M": 1.0
  },
  {
    "YEAR": 2023,
    "DOY": 247,
    "T2M": 19.96,
    "TS": 20.05,
    "PRECTOTCORR": 3.68,
    "WS2M": 1.42
  },
  {
    "YEAR": 2023,
    "DOY": 248,
    "T2M": 19.34,
    "TS": 19.26,
    "PRECTOTCORR": 3.08,
    "WS2M": 2.05
  },
  {
    "YEAR": 2023,
    "DOY": 249,
    "T2M": 19.22,
    "TS": 19.24,
    "PRECTOTCORR": 0.48,
    "WS2M": 1.83
  },
  {
    "YEAR": 2023,
    "DOY": 250,
    "T2M": 19.34,
    "TS": 19.46,
    "PRECTOTCORR": 9.11,
    "WS2M": 1.32
  },
  {
    "YEAR": 2023,
    "DOY": 251,
    "T2M": 19.78,
    "TS": 20.0,
    "PRECTOTCORR": 0.86,
    "WS2M": 1.16
  },
  {
    "YEAR": 2023,
    "DOY": 252,
    "T2M": 19.96,
    "TS": 20.19,
    "PRECTOTCORR": 0.67,
    "WS2M": 1.49
  },
  {
    "YEAR": 2023,
    "DOY": 253,
    "T2M": 19.5,
    "TS": 19.62,
    "PRECTOTCORR": 10.18,
    "WS2M": 1.77
  },
  {
    "YEAR": 2023,
    "DOY": 254,
    "T2M": 19.26,
    "TS": 19.23,
    "PRECTOTCORR": 0.58,
    "WS2M": 1.32
  },
  {
    "YEAR": 2023,
    "DOY": 255,
    "T2M": 19.52,
    "TS": 19.48,
    "PRECTOTCORR": 0.12,
    "WS2M": 0.93
  },
  {
    "YEAR": 2023,
    "DOY": 256,
    "T2M": 19.97,
    "TS": 20.11,
    "PRECTOTCORR": 0.06,
    "WS2M": 0.95
  },
  {
    "YEAR": 2023,
    "DOY": 257,
    "T2M": 19.39,
    "TS": 19.37,
    "PRECTOTCORR": 2.13,
    "WS2M": 1.84
  },
  {
    "YEAR": 2023,
    "DOY": 258,
    "T2M": 18.47,
    "TS": 18.65,
    "PRECTOTCORR": 0.55,
    "WS2M": 2.18
  },
  {
    "YEAR": 2023,
    "DOY": 259,
    "T2M": 18.93,
    "TS": 19.15,
    "PRECTOTCORR": 8.17,
    "WS2M": 1.3
  },
  {
    "YEAR": 2023,
    "DOY": 260,
    "T2M": 19.76,
    "TS": 19.9,
    "PRECTOTCORR": 1.17,
    "WS2M": 1.42
  },
  {
    "YEAR": 2023,
    "DOY": 261,
    "T2M": 19.6,
    "TS": 19.76,
    "PRECTOTCORR": 0.09,
    "WS2M": 1.57
  },
  {
    "YEAR": 2023,
    "DOY": 262,
    "T2M": 19.3,
    "TS": 19.51,
    "PRECTOTCORR": 0.06,
    "WS2M": 2.2
  },
  {
    "YEAR": 2023,
    "DOY": 263,
    "T2M": 19.01,
    "TS": 19.16,
    "PRECTOTCORR": 0.0,
    "WS2M": 2.05
  },
  {
    "YEAR": 2023,
    "DOY": 264,
    "T2M": 18.8,
    "TS": 19.12,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.85
  },
  {
    "YEAR": 2023,
    "DOY": 265,
    "T2M": 20.14,
    "TS": 20.34,
    "PRECTOTCORR": 15.13,
    "WS2M": 1.13
  },
  {
    "YEAR": 2023,
    "DOY": 266,
    "T2M": 19.37,
    "TS": 19.45,
    "PRECTOTCORR": 12.56,
    "WS2M": 0.93
  },
  {
    "YEAR": 2023,
    "DOY": 267,
    "T2M": 19.4,
    "TS": 19.82,
    "PRECTOTCORR": 1.19,
    "WS2M": 1.45
  },
  {
    "YEAR": 2023,
    "DOY": 268,
    "T2M": 19.91,
    "TS": 20.1,
    "PRECTOTCORR": 0.25,
    "WS2M": 1.53
  },
  {
    "YEAR": 2023,
    "DOY": 269,
    "T2M": 20.58,
    "TS": 20.84,
    "PRECTOTCORR": 0.56,
    "WS2M": 0.71
  },
  {
    "YEAR": 2023,
    "DOY": 270,
    "T2M": 20.54,
    "TS": 20.91,
    "PRECTOTCORR": 3.34,
    "WS2M": 1.1
  },
  {
    "YEAR": 2023,
    "DOY": 271,
    "T2M": 19.96,
    "TS": 20.41,
    "PRECTOTCORR": 18.02,
    "WS2M": 0.91
  },
  {
    "YEAR": 2023,
    "DOY": 272,
    "T2M": 20.58,
    "TS": 20.69,
    "PRECTOTCORR": 4.91,
    "WS2M": 1.01
  },
  {
    "YEAR": 2023,
    "DOY": 273,
    "T2M": 19.82,
    "TS": 19.94,
    "PRECTOTCORR": 13.2,
    "WS2M": 1.88
  },
  {
    "YEAR": 2023,
    "DOY": 274,
    "T2M": 19.99,
    "TS": 20.07,
    "PRECTOTCORR": 0.49,
    "WS2M": 1.07
  },
  {
    "YEAR": 2023,
    "DOY": 275,
    "T2M": 20.6,
    "TS": 20.85,
    "PRECTOTCORR": 5.75,
    "WS2M": 0.61
  },
  {
    "YEAR": 2023,
    "DOY": 276,
    "T2M": 19.72,
    "TS": 19.56,
    "PRECTOTCORR": 15.89,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 277,
    "T2M": 19.99,
    "TS": 20.22,
    "PRECTOTCORR": 6.91,
    "WS2M": 0.66
  },
  {
    "YEAR": 2023,
    "DOY": 278,
    "T2M": 20.39,
    "TS": 20.82,
    "PRECTOTCORR": 6.24,
    "WS2M": 0.69
  },
  {
    "YEAR": 2023,
    "DOY": 279,
    "T2M": 19.53,
    "TS": 19.96,
    "PRECTOTCORR": 7.21,
    "WS2M": 0.58
  },
  {
    "YEAR": 2023,
    "DOY": 280,
    "T2M": 20.02,
    "TS": 20.39,
    "PRECTOTCORR": 13.11,
    "WS2M": 0.68
  },
  {
    "YEAR": 2023,
    "DOY": 281,
    "T2M": 19.48,
    "TS": 19.62,
    "PRECTOTCORR": 15.79,
    "WS2M": 1.1
  },
  {
    "YEAR": 2023,
    "DOY": 282,
    "T2M": 20.04,
    "TS": 20.35,
    "PRECTOTCORR": 24.1,
    "WS2M": 0.86
  },
  {
    "YEAR": 2023,
    "DOY": 283,
    "T2M": 19.77,
    "TS": 20.03,
    "PRECTOTCORR": 28.65,
    "WS2M": 1.12
  },
  {
    "YEAR": 2023,
    "DOY": 284,
    "T2M": 18.41,
    "TS": 18.14,
    "PRECTOTCORR": 0.43,
    "WS2M": 1.27
  },
  {
    "YEAR": 2023,
    "DOY": 285,
    "T2M": 19.66,
    "TS": 19.86,
    "PRECTOTCORR": 0.69,
    "WS2M": 1.17
  },
  {
    "YEAR": 2023,
    "DOY": 286,
    "T2M": 19.93,
    "TS": 19.88,
    "PRECTOTCORR": 2.67,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 287,
    "T2M": 19.34,
    "TS": 19.5,
    "PRECTOTCORR": 2.34,
    "WS2M": 0.73
  },
  {
    "YEAR": 2023,
    "DOY": 288,
    "T2M": 18.38,
    "TS": 18.16,
    "PRECTOTCORR": 5.22,
    "WS2M": 1.17
  },
  {
    "YEAR": 2023,
    "DOY": 289,
    "T2M": 18.41,
    "TS": 18.41,
    "PRECTOTCORR": 1.23,
    "WS2M": 1.35
  },
  {
    "YEAR": 2023,
    "DOY": 290,
    "T2M": 19.14,
    "TS": 19.2,
    "PRECTOTCORR": 1.4,
    "WS2M": 0.85
  },
  {
    "YEAR": 2023,
    "DOY": 291,
    "T2M": 19.86,
    "TS": 20.12,
    "PRECTOTCORR": 3.58,
    "WS2M": 0.96
  },
  {
    "YEAR": 2023,
    "DOY": 292,
    "T2M": 19.98,
    "TS": 20.01,
    "PRECTOTCORR": 0.27,
    "WS2M": 1.32
  },
  {
    "YEAR": 2023,
    "DOY": 293,
    "T2M": 20.34,
    "TS": 20.34,
    "PRECTOTCORR": 0.36,
    "WS2M": 0.88
  },
  {
    "YEAR": 2023,
    "DOY": 294,
    "T2M": 18.86,
    "TS": 19.07,
    "PRECTOTCORR": 2.84,
    "WS2M": 0.65
  },
  {
    "YEAR": 2023,
    "DOY": 295,
    "T2M": 19.28,
    "TS": 19.46,
    "PRECTOTCORR": 6.82,
    "WS2M": 0.72
  },
  {
    "YEAR": 2023,
    "DOY": 296,
    "T2M": 20.0,
    "TS": 20.06,
    "PRECTOTCORR": 7.41,
    "WS2M": 0.88
  },
  {
    "YEAR": 2023,
    "DOY": 297,
    "T2M": 19.52,
    "TS": 19.74,
    "PRECTOTCORR": 12.75,
    "WS2M": 0.82
  },
  {
    "YEAR": 2023,
    "DOY": 298,
    "T2M": 19.33,
    "TS": 19.56,
    "PRECTOTCORR": 2.18,
    "WS2M": 0.77
  },
  {
    "YEAR": 2023,
    "DOY": 299,
    "T2M": 19.21,
    "TS": 19.76,
    "PRECTOTCORR": 4.24,
    "WS2M": 0.92
  },
  {
    "YEAR": 2023,
    "DOY": 300,
    "T2M": 18.15,
    "TS": 18.49,
    "PRECTOTCORR": 1.68,
    "WS2M": 1.04
  },
  {
    "YEAR": 2023,
    "DOY": 301,
    "T2M": 18.21,
    "TS": 18.51,
    "PRECTOTCORR": 1.4,
    "WS2M": 1.39
  },
  {
    "YEAR": 2023,
    "DOY": 302,
    "T2M": 18.09,
    "TS": 18.34,
    "PRECTOTCORR": 1.67,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 303,
    "T2M": 18.71,
    "TS": 18.86,
    "PRECTOTCORR": 2.98,
    "WS2M": 0.51
  },
  {
    "YEAR": 2023,
    "DOY": 304,
    "T2M": 18.73,
    "TS": 18.84,
    "PRECTOTCORR": 14.46,
    "WS2M": 0.97
  },
  {
    "YEAR": 2023,
    "DOY": 305,
    "T2M": 18.62,
    "TS": 18.68,
    "PRECTOTCORR": 16.58,
    "WS2M": 0.63
  },
  {
    "YEAR": 2023,
    "DOY": 306,
    "T2M": 18.53,
    "TS": 18.9,
    "PRECTOTCORR": 11.79,
    "WS2M": 0.65
  },
  {
    "YEAR": 2023,
    "DOY": 307,
    "T2M": 18.17,
    "TS": 18.35,
    "PRECTOTCORR": 10.52,
    "WS2M": 0.51
  },
  {
    "YEAR": 2023,
    "DOY": 308,
    "T2M": 18.77,
    "TS": 19.05,
    "PRECTOTCORR": 7.99,
    "WS2M": 0.72
  },
  {
    "YEAR": 2023,
    "DOY": 309,
    "T2M": 18.33,
    "TS": 18.45,
    "PRECTOTCORR": 4.58,
    "WS2M": 0.82
  },
  {
    "YEAR": 2023,
    "DOY": 310,
    "T2M": 19.3,
    "TS": 19.32,
    "PRECTOTCORR": 18.33,
    "WS2M": 0.69
  },
  {
    "YEAR": 2023,
    "DOY": 311,
    "T2M": 19.33,
    "TS": 19.34,
    "PRECTOTCORR": 4.59,
    "WS2M": 1.0
  },
  {
    "YEAR": 2023,
    "DOY": 312,
    "T2M": 19.54,
    "TS": 19.5,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.0
  },
  {
    "YEAR": 2023,
    "DOY": 313,
    "T2M": 19.95,
    "TS": 20.0,
    "PRECTOTCORR": 7.6,
    "WS2M": 1.1
  },
  {
    "YEAR": 2023,
    "DOY": 314,
    "T2M": 20.27,
    "TS": 19.97,
    "PRECTOTCORR": 7.38,
    "WS2M": 1.71
  },
  {
    "YEAR": 2023,
    "DOY": 315,
    "T2M": 20.18,
    "TS": 20.12,
    "PRECTOTCORR": 3.72,
    "WS2M": 1.4
  },
  {
    "YEAR": 2023,
    "DOY": 316,
    "T2M": 20.16,
    "TS": 20.21,
    "PRECTOTCORR": 4.06,
    "WS2M": 1.16
  },
  {
    "YEAR": 2023,
    "DOY": 317,
    "T2M": 20.39,
    "TS": 20.44,
    "PRECTOTCORR": 10.2,
    "WS2M": 0.66
  },
  {
    "YEAR": 2023,
    "DOY": 318,
    "T2M": 20.07,
    "TS": 20.14,
    "PRECTOTCORR": 5.66,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 319,
    "T2M": 19.28,
    "TS": 19.15,
    "PRECTOTCORR": 4.21,
    "WS2M": 0.73
  },
  {
    "YEAR": 2023,
    "DOY": 320,
    "T2M": 19.64,
    "TS": 19.38,
    "PRECTOTCORR": 1.06,
    "WS2M": 1.27
  },
  {
    "YEAR": 2023,
    "DOY": 321,
    "T2M": 19.47,
    "TS": 18.39,
    "PRECTOTCORR": 4.33,
    "WS2M": 0.8
  },
  {
    "YEAR": 2023,
    "DOY": 322,
    "T2M": 18.57,
    "TS": 18.27,
    "PRECTOTCORR": 4.74,
    "WS2M": 1.02
  },
  {
    "YEAR": 2023,
    "DOY": 323,
    "T2M": 18.12,
    "TS": 18.16,
    "PRECTOTCORR": 10.49,
    "WS2M": 1.17
  },
  {
    "YEAR": 2023,
    "DOY": 324,
    "T2M": 17.29,
    "TS": 17.26,
    "PRECTOTCORR": 5.51,
    "WS2M": 0.82
  },
  {
    "YEAR": 2023,
    "DOY": 325,
    "T2M": 18.32,
    "TS": 18.3,
    "PRECTOTCORR": 3.04,
    "WS2M": 0.63
  },
  {
    "YEAR": 2023,
    "DOY": 326,
    "T2M": 18.98,
    "TS": 19.16,
    "PRECTOTCORR": 3.37,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 327,
    "T2M": 19.2,
    "TS": 19.24,
    "PRECTOTCORR": 3.87,
    "WS2M": 1.03
  },
  {
    "YEAR": 2023,
    "DOY": 328,
    "T2M": 18.73,
    "TS": 18.62,
    "PRECTOTCORR": 15.04,
    "WS2M": 1.18
  },
  {
    "YEAR": 2023,
    "DOY": 329,
    "T2M": 18.67,
    "TS": 18.81,
    "PRECTOTCORR": 1.42,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 330,
    "T2M": 19.44,
    "TS": 19.68,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.84
  },
  {
    "YEAR": 2023,
    "DOY": 331,
    "T2M": 19.98,
    "TS": 19.69,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.84
  },
  {
    "YEAR": 2023,
    "DOY": 332,
    "T2M": 19.54,
    "TS": 19.06,
    "PRECTOTCORR": 0.08,
    "WS2M": 1.69
  },
  {
    "YEAR": 2023,
    "DOY": 333,
    "T2M": 19.24,
    "TS": 19.05,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.31
  },
  {
    "YEAR": 2023,
    "DOY": 334,
    "T2M": 19.32,
    "TS": 19.14,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.87
  },
  {
    "YEAR": 2023,
    "DOY": 335,
    "T2M": 19.7,
    "TS": 19.48,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.1
  },
  {
    "YEAR": 2023,
    "DOY": 336,
    "T2M": 19.49,
    "TS": 19.29,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.12
  },
  {
    "YEAR": 2023,
    "DOY": 337,
    "T2M": 20.71,
    "TS": 20.67,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.77
  },
  {
    "YEAR": 2023,
    "DOY": 338,
    "T2M": 20.67,
    "TS": 20.69,
    "PRECTOTCORR": 0.05,
    "WS2M": 1.15
  },
  {
    "YEAR": 2023,
    "DOY": 339,
    "T2M": 20.26,
    "TS": 20.13,
    "PRECTOTCORR": 0.11,
    "WS2M": 1.16
  },
  {
    "YEAR": 2023,
    "DOY": 340,
    "T2M": 20.04,
    "TS": 20.02,
    "PRECTOTCORR": 0.97,
    "WS2M": 1.32
  },
  {
    "YEAR": 2023,
    "DOY": 341,
    "T2M": 18.69,
    "TS": 18.55,
    "PRECTOTCORR": 2.33,
    "WS2M": 1.03
  },
  {
    "YEAR": 2023,
    "DOY": 342,
    "T2M": 19.28,
    "TS": 19.36,
    "PRECTOTCORR": 1.29,
    "WS2M": 1.42
  },
  {
    "YEAR": 2023,
    "DOY": 343,
    "T2M": 19.72,
    "TS": 19.64,
    "PRECTOTCORR": 6.99,
    "WS2M": 1.53
  },
  {
    "YEAR": 2023,
    "DOY": 344,
    "T2M": 19.86,
    "TS": 19.48,
    "PRECTOTCORR": 5.02,
    "WS2M": 1.62
  },
  {
    "YEAR": 2023,
    "DOY": 345,
    "T2M": 20.2,
    "TS": 20.13,
    "PRECTOTCORR": 1.78,
    "WS2M": 1.4
  },
  {
    "YEAR": 2023,
    "DOY": 346,
    "T2M": 20.09,
    "TS": 19.92,
    "PRECTOTCORR": 0.1,
    "WS2M": 1.8
  },
  {
    "YEAR": 2023,
    "DOY": 347,
    "T2M": 20.41,
    "TS": 20.42,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.29
  },
  {
    "YEAR": 2023,
    "DOY": 348,
    "T2M": 20.37,
    "TS": 20.38,
    "PRECTOTCORR": 0.23,
    "WS2M": 0.79
  },
  {
    "YEAR": 2023,
    "DOY": 349,
    "T2M": 18.73,
    "TS": 18.39,
    "PRECTOTCORR": 12.1,
    "WS2M": 0.96
  },
  {
    "YEAR": 2023,
    "DOY": 350,
    "T2M": 19.2,
    "TS": 19.06,
    "PRECTOTCORR": 13.93,
    "WS2M": 0.82
  },
  {
    "YEAR": 2023,
    "DOY": 351,
    "T2M": 19.03,
    "TS": 19.32,
    "PRECTOTCORR": 17.79,
    "WS2M": 0.76
  },
  {
    "YEAR": 2023,
    "DOY": 352,
    "T2M": 19.22,
    "TS": 19.47,
    "PRECTOTCORR": 11.3,
    "WS2M": 1.02
  },
  {
    "YEAR": 2023,
    "DOY": 353,
    "T2M": 19.39,
    "TS": 19.61,
    "PRECTOTCORR": 2.14,
    "WS2M": 1.14
  },
  {
    "YEAR": 2023,
    "DOY": 354,
    "T2M": 19.19,
    "TS": 19.21,
    "PRECTOTCORR": 3.02,
    "WS2M": 0.61
  },
  {
    "YEAR": 2023,
    "DOY": 355,
    "T2M": 19.87,
    "TS": 19.91,
    "PRECTOTCORR": 0.68,
    "WS2M": 0.99
  },
  {
    "YEAR": 2023,
    "DOY": 356,
    "T2M": 20.66,
    "TS": 20.8,
    "PRECTOTCORR": 0.17,
    "WS2M": 0.7
  },
  {
    "YEAR": 2023,
    "DOY": 357,
    "T2M": 19.73,
    "TS": 19.54,
    "PRECTOTCORR": 4.1,
    "WS2M": 0.8
  },
  {
    "YEAR": 2023,
    "DOY": 358,
    "T2M": 20.17,
    "TS": 19.71,
    "PRECTOTCORR": 4.4,
    "WS2M": 0.82
  },
  {
    "YEAR": 2023,
    "DOY": 359,
    "T2M": 18.54,
    "TS": 17.9,
    "PRECTOTCORR": 19.06,
    "WS2M": 0.81
  },
  {
    "YEAR": 2023,
    "DOY": 360,
    "T2M": 19.19,
    "TS": 18.83,
    "PRECTOTCORR": 1.91,
    "WS2M": 0.64
  },
  {
    "YEAR": 2023,
    "DOY": 361,
    "T2M": 19.3,
    "TS": 19.06,
    "PRECTOTCORR": 5.53,
    "WS2M": 0.78
  },
  {
    "YEAR": 2023,
    "DOY": 362,
    "T2M": 19.04,
    "TS": 19.42,
    "PRECTOTCORR": 5.91,
    "WS2M": 0.71
  },
  {
    "YEAR": 2023,
    "DOY": 363,
    "T2M": 18.69,
    "TS": 19.12,
    "PRECTOTCORR": 6.68,
    "WS2M": 0.86
  },
  {
    "YEAR": 2023,
    "DOY": 364,
    "T2M": 18.2,
    "TS": 18.42,
    "PRECTOTCORR": 4.32,
    "WS2M": 1.01
  },
  {
    "YEAR": 2023,
    "DOY": 365,
    "T2M": 18.18,
    "TS": 18.2,
    "PRECTOTCORR": 1.87,
    "WS2M": 0.91
  },
  {
    "YEAR": 2024,
    "DOY": 1,
    "T2M": 19.41,
    "TS": 19.65,
    "PRECTOTCORR": 0.12,
    "WS2M": 0.83
  },
  {
    "YEAR": 2024,
    "DOY": 2,
    "T2M": 19.68,
    "TS": 19.39,
    "PRECTOTCORR": 0.09,
    "WS2M": 0.87
  },
  {
    "YEAR": 2024,
    "DOY": 3,
    "T2M": 19.71,
    "TS": 19.74,
    "PRECTOTCORR": 0.11,
    "WS2M": 0.97
  },
  {
    "YEAR": 2024,
    "DOY": 4,
    "T2M": 19.87,
    "TS": 19.88,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.06
  },
  {
    "YEAR": 2024,
    "DOY": 5,
    "T2M": 19.67,
    "TS": 19.74,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.11
  },
  {
    "YEAR": 2024,
    "DOY": 6,
    "T2M": 19.7,
    "TS": 19.5,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.14
  },
  {
    "YEAR": 2024,
    "DOY": 7,
    "T2M": 19.25,
    "TS": 19.03,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.4
  },
  {
    "YEAR": 2024,
    "DOY": 8,
    "T2M": 19.38,
    "TS": 19.38,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.06
  },
  {
    "YEAR": 2024,
    "DOY": 9,
    "T2M": 19.51,
    "TS": 19.47,
    "PRECTOTCORR": 0.62,
    "WS2M": 1.21
  },
  {
    "YEAR": 2024,
    "DOY": 10,
    "T2M": 19.87,
    "TS": 19.9,
    "PRECTOTCORR": 0.91,
    "WS2M": 0.82
  },
  {
    "YEAR": 2024,
    "DOY": 11,
    "T2M": 20.59,
    "TS": 20.89,
    "PRECTOTCORR": 2.37,
    "WS2M": 0.67
  },
  {
    "YEAR": 2024,
    "DOY": 12,
    "T2M": 19.52,
    "TS": 19.53,
    "PRECTOTCORR": 12.97,
    "WS2M": 0.66
  },
  {
    "YEAR": 2024,
    "DOY": 13,
    "T2M": 20.17,
    "TS": 20.14,
    "PRECTOTCORR": 0.25,
    "WS2M": 0.59
  },
  {
    "YEAR": 2024,
    "DOY": 14,
    "T2M": 20.15,
    "TS": 20.24,
    "PRECTOTCORR": 0.05,
    "WS2M": 0.89
  },
  {
    "YEAR": 2024,
    "DOY": 15,
    "T2M": 18.82,
    "TS": 18.64,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.69
  },
  {
    "YEAR": 2024,
    "DOY": 16,
    "T2M": 18.22,
    "TS": 18.39,
    "PRECTOTCORR": 0.0,
    "WS2M": 2.16
  },
  {
    "YEAR": 2024,
    "DOY": 17,
    "T2M": 19.98,
    "TS": 20.21,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.99
  },
  {
    "YEAR": 2024,
    "DOY": 18,
    "T2M": 20.91,
    "TS": 20.92,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.73
  },
  {
    "YEAR": 2024,
    "DOY": 19,
    "T2M": 20.26,
    "TS": 20.41,
    "PRECTOTCORR": 0.01,
    "WS2M": 1.71
  },
  {
    "YEAR": 2024,
    "DOY": 20,
    "T2M": 20.66,
    "TS": 20.74,
    "PRECTOTCORR": 0.03,
    "WS2M": 1.89
  },
  {
    "YEAR": 2024,
    "DOY": 21,
    "T2M": 20.76,
    "TS": 21.02,
    "PRECTOTCORR": 0.41,
    "WS2M": 1.75
  },
  {
    "YEAR": 2024,
    "DOY": 22,
    "T2M": 20.38,
    "TS": 20.67,
    "PRECTOTCORR": 0.0,
    "WS2M": 2.94
  },
  {
    "YEAR": 2024,
    "DOY": 23,
    "T2M": 18.86,
    "TS": 19.0,
    "PRECTOTCORR": 0.0,
    "WS2M": 3.16
  },
  {
    "YEAR": 2024,
    "DOY": 24,
    "T2M": 19.24,
    "TS": 19.55,
    "PRECTOTCORR": 0.0,
    "WS2M": 2.12
  },
  {
    "YEAR": 2024,
    "DOY": 25,
    "T2M": 19.85,
    "TS": 20.25,
    "PRECTOTCORR": 0.0,
    "WS2M": 2.09
  },
  {
    "YEAR": 2024,
    "DOY": 26,
    "T2M": 19.67,
    "TS": 19.9,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.4
  },
  {
    "YEAR": 2024,
    "DOY": 27,
    "T2M": 20.89,
    "TS": 21.19,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.06
  },
  {
    "YEAR": 2024,
    "DOY": 28,
    "T2M": 21.71,
    "TS": 22.18,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.77
  },
  {
    "YEAR": 2024,
    "DOY": 29,
    "T2M": 21.68,
    "TS": 22.44,
    "PRECTOTCORR": 0.04,
    "WS2M": 0.95
  },
  {
    "YEAR": 2024,
    "DOY": 30,
    "T2M": 21.19,
    "TS": 21.79,
    "PRECTOTCORR": 0.41,
    "WS2M": 0.84
  },
  {
    "YEAR": 2024,
    "DOY": 31,
    "T2M": 21.01,
    "TS": 21.4,
    "PRECTOTCORR": 0.79,
    "WS2M": 0.62
  },
  {
    "YEAR": 2024,
    "DOY": 32,
    "T2M": 21.38,
    "TS": 21.85,
    "PRECTOTCORR": 5.71,
    "WS2M": 0.65
  },
  {
    "YEAR": 2024,
    "DOY": 33,
    "T2M": 20.92,
    "TS": 21.21,
    "PRECTOTCORR": 8.2,
    "WS2M": 0.78
  },
  {
    "YEAR": 2024,
    "DOY": 34,
    "T2M": 19.42,
    "TS": 19.73,
    "PRECTOTCORR": 7.19,
    "WS2M": 1.0
  },
  {
    "YEAR": 2024,
    "DOY": 35,
    "T2M": 19.25,
    "TS": 19.37,
    "PRECTOTCORR": 4.37,
    "WS2M": 0.85
  },
  {
    "YEAR": 2024,
    "DOY": 36,
    "T2M": 19.19,
    "TS": 19.07,
    "PRECTOTCORR": 9.75,
    "WS2M": 1.23
  },
  {
    "YEAR": 2024,
    "DOY": 37,
    "T2M": 19.96,
    "TS": 20.38,
    "PRECTOTCORR": 2.36,
    "WS2M": 0.62
  },
  {
    "YEAR": 2024,
    "DOY": 38,
    "T2M": 20.77,
    "TS": 21.45,
    "PRECTOTCORR": 1.23,
    "WS2M": 0.76
  },
  {
    "YEAR": 2024,
    "DOY": 39,
    "T2M": 20.57,
    "TS": 21.14,
    "PRECTOTCORR": 3.66,
    "WS2M": 0.56
  },
  {
    "YEAR": 2024,
    "DOY": 40,
    "T2M": 20.93,
    "TS": 21.4,
    "PRECTOTCORR": 2.49,
    "WS2M": 1.12
  },
  {
    "YEAR": 2024,
    "DOY": 41,
    "T2M": 21.31,
    "TS": 21.47,
    "PRECTOTCORR": 2.27,
    "WS2M": 1.77
  },
  {
    "YEAR": 2024,
    "DOY": 42,
    "T2M": 20.97,
    "TS": 21.12,
    "PRECTOTCORR": 0.26,
    "WS2M": 1.25
  },
  {
    "YEAR": 2024,
    "DOY": 43,
    "T2M": 21.21,
    "TS": 21.66,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.92
  },
  {
    "YEAR": 2024,
    "DOY": 44,
    "T2M": 21.41,
    "TS": 22.16,
    "PRECTOTCORR": 0.74,
    "WS2M": 1.43
  },
  {
    "YEAR": 2024,
    "DOY": 45,
    "T2M": 21.21,
    "TS": 21.76,
    "PRECTOTCORR": 0.33,
    "WS2M": 2.1
  },
  {
    "YEAR": 2024,
    "DOY": 46,
    "T2M": 21.67,
    "TS": 22.0,
    "PRECTOTCORR": 0.41,
    "WS2M": 1.35
  },
  {
    "YEAR": 2024,
    "DOY": 47,
    "T2M": 21.28,
    "TS": 21.4,
    "PRECTOTCORR": 4.58,
    "WS2M": 1.58
  },
  {
    "YEAR": 2024,
    "DOY": 48,
    "T2M": 21.28,
    "TS": 21.51,
    "PRECTOTCORR": 2.09,
    "WS2M": 1.8
  },
  {
    "YEAR": 2024,
    "DOY": 49,
    "T2M": 21.84,
    "TS": 22.15,
    "PRECTOTCORR": 2.26,
    "WS2M": 1.46
  },
  {
    "YEAR": 2024,
    "DOY": 50,
    "T2M": 21.27,
    "TS": 21.82,
    "PRECTOTCORR": 0.58,
    "WS2M": 1.25
  },
  {
    "YEAR": 2024,
    "DOY": 51,
    "T2M": 21.11,
    "TS": 21.66,
    "PRECTOTCORR": 0.1,
    "WS2M": 1.53
  },
  {
    "YEAR": 2024,
    "DOY": 52,
    "T2M": 20.26,
    "TS": 20.63,
    "PRECTOTCORR": 0.54,
    "WS2M": 1.59
  },
  {
    "YEAR": 2024,
    "DOY": 53,
    "T2M": 19.37,
    "TS": 20.11,
    "PRECTOTCORR": 0.18,
    "WS2M": 1.84
  },
  {
    "YEAR": 2024,
    "DOY": 54,
    "T2M": 20.53,
    "TS": 21.66,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.26
  },
  {
    "YEAR": 2024,
    "DOY": 55,
    "T2M": 20.15,
    "TS": 20.89,
    "PRECTOTCORR": 1.11,
    "WS2M": 1.26
  },
  {
    "YEAR": 2024,
    "DOY": 56,
    "T2M": 19.43,
    "TS": 19.69,
    "PRECTOTCORR": 0.66,
    "WS2M": 1.4
  },
  {
    "YEAR": 2024,
    "DOY": 57,
    "T2M": 20.97,
    "TS": 21.9,
    "PRECTOTCORR": 0.75,
    "WS2M": 0.98
  },
  {
    "YEAR": 2024,
    "DOY": 58,
    "T2M": 20.59,
    "TS": 21.52,
    "PRECTOTCORR": 3.65,
    "WS2M": 0.99
  },
  {
    "YEAR": 2024,
    "DOY": 59,
    "T2M": 21.41,
    "TS": 22.38,
    "PRECTOTCORR": 1.28,
    "WS2M": 0.93
  },
  {
    "YEAR": 2024,
    "DOY": 60,
    "T2M": 21.19,
    "TS": 21.93,
    "PRECTOTCORR": 1.0,
    "WS2M": 0.93
  },
  {
    "YEAR": 2024,
    "DOY": 61,
    "T2M": 20.65,
    "TS": 21.11,
    "PRECTOTCORR": 1.55,
    "WS2M": 1.18
  },
  {
    "YEAR": 2024,
    "DOY": 62,
    "T2M": 20.8,
    "TS": 21.75,
    "PRECTOTCORR": 3.21,
    "WS2M": 0.74
  },
  {
    "YEAR": 2024,
    "DOY": 63,
    "T2M": 20.57,
    "TS": 21.26,
    "PRECTOTCORR": 1.73,
    "WS2M": 0.76
  },
  {
    "YEAR": 2024,
    "DOY": 64,
    "T2M": 21.28,
    "TS": 21.96,
    "PRECTOTCORR": 0.6,
    "WS2M": 0.93
  },
  {
    "YEAR": 2024,
    "DOY": 65,
    "T2M": 22.08,
    "TS": 23.05,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.71
  },
  {
    "YEAR": 2024,
    "DOY": 66,
    "T2M": 22.44,
    "TS": 23.46,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.66
  },
  {
    "YEAR": 2024,
    "DOY": 67,
    "T2M": 22.62,
    "TS": 23.61,
    "PRECTOTCORR": 1.61,
    "WS2M": 0.99
  },
  {
    "YEAR": 2024,
    "DOY": 68,
    "T2M": 22.03,
    "TS": 22.55,
    "PRECTOTCORR": 3.44,
    "WS2M": 1.32
  },
  {
    "YEAR": 2024,
    "DOY": 69,
    "T2M": 21.99,
    "TS": 22.42,
    "PRECTOTCORR": 5.26,
    "WS2M": 0.83
  },
  {
    "YEAR": 2024,
    "DOY": 70,
    "T2M": 22.02,
    "TS": 22.6,
    "PRECTOTCORR": 3.38,
    "WS2M": 1.33
  },
  {
    "YEAR": 2024,
    "DOY": 71,
    "T2M": 22.27,
    "TS": 22.78,
    "PRECTOTCORR": 4.24,
    "WS2M": 1.81
  },
  {
    "YEAR": 2024,
    "DOY": 72,
    "T2M": 21.98,
    "TS": 22.37,
    "PRECTOTCORR": 2.32,
    "WS2M": 1.61
  },
  {
    "YEAR": 2024,
    "DOY": 73,
    "T2M": 22.45,
    "TS": 23.14,
    "PRECTOTCORR": 0.54,
    "WS2M": 1.95
  },
  {
    "YEAR": 2024,
    "DOY": 74,
    "T2M": 22.75,
    "TS": 23.39,
    "PRECTOTCORR": 0.18,
    "WS2M": 2.0
  },
  {
    "YEAR": 2024,
    "DOY": 75,
    "T2M": 22.66,
    "TS": 23.28,
    "PRECTOTCORR": 1.43,
    "WS2M": 1.52
  },
  {
    "YEAR": 2024,
    "DOY": 76,
    "T2M": 22.88,
    "TS": 23.81,
    "PRECTOTCORR": 0.54,
    "WS2M": 0.96
  },
  {
    "YEAR": 2024,
    "DOY": 77,
    "T2M": 22.3,
    "TS": 23.15,
    "PRECTOTCORR": 0.35,
    "WS2M": 1.66
  },
  {
    "YEAR": 2024,
    "DOY": 78,
    "T2M": 22.32,
    "TS": 23.26,
    "PRECTOTCORR": 1.64,
    "WS2M": 1.97
  },
  {
    "YEAR": 2024,
    "DOY": 79,
    "T2M": 21.99,
    "TS": 22.67,
    "PRECTOTCORR": 3.03,
    "WS2M": 0.93
  },
  {
    "YEAR": 2024,
    "DOY": 80,
    "T2M": 21.88,
    "TS": 23.02,
    "PRECTOTCORR": 0.26,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 81,
    "T2M": 19.78,
    "TS": 20.16,
    "PRECTOTCORR": 5.81,
    "WS2M": 0.69
  },
  {
    "YEAR": 2024,
    "DOY": 82,
    "T2M": 22.12,
    "TS": 23.05,
    "PRECTOTCORR": 1.83,
    "WS2M": 0.94
  },
  {
    "YEAR": 2024,
    "DOY": 83,
    "T2M": 20.46,
    "TS": 20.96,
    "PRECTOTCORR": 0.37,
    "WS2M": 0.99
  },
  {
    "YEAR": 2024,
    "DOY": 84,
    "T2M": 20.49,
    "TS": 20.95,
    "PRECTOTCORR": 1.91,
    "WS2M": 1.14
  },
  {
    "YEAR": 2024,
    "DOY": 85,
    "T2M": 20.38,
    "TS": 20.59,
    "PRECTOTCORR": 2.82,
    "WS2M": 1.09
  },
  {
    "YEAR": 2024,
    "DOY": 86,
    "T2M": 19.88,
    "TS": 20.48,
    "PRECTOTCORR": 1.84,
    "WS2M": 1.4
  },
  {
    "YEAR": 2024,
    "DOY": 87,
    "T2M": 19.68,
    "TS": 20.22,
    "PRECTOTCORR": 1.56,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 88,
    "T2M": 20.12,
    "TS": 20.86,
    "PRECTOTCORR": 1.79,
    "WS2M": 1.32
  },
  {
    "YEAR": 2024,
    "DOY": 89,
    "T2M": 19.64,
    "TS": 19.82,
    "PRECTOTCORR": 13.43,
    "WS2M": 1.01
  },
  {
    "YEAR": 2024,
    "DOY": 90,
    "T2M": 20.56,
    "TS": 20.83,
    "PRECTOTCORR": 7.6,
    "WS2M": 0.96
  },
  {
    "YEAR": 2024,
    "DOY": 91,
    "T2M": 19.97,
    "TS": 20.35,
    "PRECTOTCORR": 5.81,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 92,
    "T2M": 20.64,
    "TS": 21.35,
    "PRECTOTCORR": 11.11,
    "WS2M": 0.79
  },
  {
    "YEAR": 2024,
    "DOY": 93,
    "T2M": 20.0,
    "TS": 20.51,
    "PRECTOTCORR": 8.34,
    "WS2M": 0.84
  },
  {
    "YEAR": 2024,
    "DOY": 94,
    "T2M": 20.22,
    "TS": 20.83,
    "PRECTOTCORR": 8.58,
    "WS2M": 0.58
  },
  {
    "YEAR": 2024,
    "DOY": 95,
    "T2M": 20.07,
    "TS": 20.17,
    "PRECTOTCORR": 7.77,
    "WS2M": 1.32
  },
  {
    "YEAR": 2024,
    "DOY": 96,
    "T2M": 19.96,
    "TS": 20.03,
    "PRECTOTCORR": 9.32,
    "WS2M": 1.06
  },
  {
    "YEAR": 2024,
    "DOY": 97,
    "T2M": 20.22,
    "TS": 20.42,
    "PRECTOTCORR": 4.55,
    "WS2M": 0.86
  },
  {
    "YEAR": 2024,
    "DOY": 98,
    "T2M": 20.56,
    "TS": 20.75,
    "PRECTOTCORR": 4.36,
    "WS2M": 1.41
  },
  {
    "YEAR": 2024,
    "DOY": 99,
    "T2M": 21.12,
    "TS": 21.45,
    "PRECTOTCORR": 3.9,
    "WS2M": 1.76
  },
  {
    "YEAR": 2024,
    "DOY": 100,
    "T2M": 20.95,
    "TS": 21.16,
    "PRECTOTCORR": 0.96,
    "WS2M": 1.59
  },
  {
    "YEAR": 2024,
    "DOY": 101,
    "T2M": 20.8,
    "TS": 21.11,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.52
  },
  {
    "YEAR": 2024,
    "DOY": 102,
    "T2M": 21.35,
    "TS": 21.63,
    "PRECTOTCORR": 0.01,
    "WS2M": 1.07
  },
  {
    "YEAR": 2024,
    "DOY": 103,
    "T2M": 22.23,
    "TS": 22.95,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.17
  },
  {
    "YEAR": 2024,
    "DOY": 104,
    "T2M": 23.0,
    "TS": 23.79,
    "PRECTOTCORR": 0.1,
    "WS2M": 1.03
  },
  {
    "YEAR": 2024,
    "DOY": 105,
    "T2M": 22.77,
    "TS": 23.69,
    "PRECTOTCORR": 0.21,
    "WS2M": 1.22
  },
  {
    "YEAR": 2024,
    "DOY": 106,
    "T2M": 22.46,
    "TS": 23.26,
    "PRECTOTCORR": 5.31,
    "WS2M": 0.81
  },
  {
    "YEAR": 2024,
    "DOY": 107,
    "T2M": 21.95,
    "TS": 22.68,
    "PRECTOTCORR": 2.83,
    "WS2M": 1.21
  },
  {
    "YEAR": 2024,
    "DOY": 108,
    "T2M": 21.39,
    "TS": 21.96,
    "PRECTOTCORR": 3.19,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 109,
    "T2M": 20.41,
    "TS": 20.94,
    "PRECTOTCORR": 18.94,
    "WS2M": 0.98
  },
  {
    "YEAR": 2024,
    "DOY": 110,
    "T2M": 19.79,
    "TS": 20.42,
    "PRECTOTCORR": 19.4,
    "WS2M": 0.97
  },
  {
    "YEAR": 2024,
    "DOY": 111,
    "T2M": 19.99,
    "TS": 20.52,
    "PRECTOTCORR": 6.32,
    "WS2M": 1.01
  },
  {
    "YEAR": 2024,
    "DOY": 112,
    "T2M": 19.54,
    "TS": 19.84,
    "PRECTOTCORR": 12.33,
    "WS2M": 0.54
  },
  {
    "YEAR": 2024,
    "DOY": 113,
    "T2M": 18.72,
    "TS": 18.79,
    "PRECTOTCORR": 10.99,
    "WS2M": 0.55
  },
  {
    "YEAR": 2024,
    "DOY": 114,
    "T2M": 20.23,
    "TS": 20.54,
    "PRECTOTCORR": 6.77,
    "WS2M": 0.59
  },
  {
    "YEAR": 2024,
    "DOY": 115,
    "T2M": 20.38,
    "TS": 20.51,
    "PRECTOTCORR": 13.21,
    "WS2M": 1.17
  },
  {
    "YEAR": 2024,
    "DOY": 116,
    "T2M": 20.08,
    "TS": 20.48,
    "PRECTOTCORR": 6.46,
    "WS2M": 0.91
  },
  {
    "YEAR": 2024,
    "DOY": 117,
    "T2M": 19.55,
    "TS": 19.93,
    "PRECTOTCORR": 17.27,
    "WS2M": 0.92
  },
  {
    "YEAR": 2024,
    "DOY": 118,
    "T2M": 19.53,
    "TS": 19.84,
    "PRECTOTCORR": 7.3,
    "WS2M": 0.57
  },
  {
    "YEAR": 2024,
    "DOY": 119,
    "T2M": 18.68,
    "TS": 18.87,
    "PRECTOTCORR": 19.79,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 120,
    "T2M": 19.35,
    "TS": 19.93,
    "PRECTOTCORR": 9.63,
    "WS2M": 0.62
  },
  {
    "YEAR": 2024,
    "DOY": 121,
    "T2M": 20.28,
    "TS": 20.56,
    "PRECTOTCORR": 4.39,
    "WS2M": 0.85
  },
  {
    "YEAR": 2024,
    "DOY": 122,
    "T2M": 20.46,
    "TS": 20.63,
    "PRECTOTCORR": 5.49,
    "WS2M": 0.88
  },
  {
    "YEAR": 2024,
    "DOY": 123,
    "T2M": 20.62,
    "TS": 20.98,
    "PRECTOTCORR": 1.49,
    "WS2M": 0.71
  },
  {
    "YEAR": 2024,
    "DOY": 124,
    "T2M": 19.73,
    "TS": 19.91,
    "PRECTOTCORR": 8.94,
    "WS2M": 0.76
  },
  {
    "YEAR": 2024,
    "DOY": 125,
    "T2M": 20.21,
    "TS": 20.55,
    "PRECTOTCORR": 19.45,
    "WS2M": 0.79
  },
  {
    "YEAR": 2024,
    "DOY": 126,
    "T2M": 19.24,
    "TS": 19.44,
    "PRECTOTCORR": 17.49,
    "WS2M": 0.85
  },
  {
    "YEAR": 2024,
    "DOY": 127,
    "T2M": 19.69,
    "TS": 19.77,
    "PRECTOTCORR": 3.49,
    "WS2M": 0.65
  },
  {
    "YEAR": 2024,
    "DOY": 128,
    "T2M": 21.12,
    "TS": 21.28,
    "PRECTOTCORR": 15.54,
    "WS2M": 1.02
  },
  {
    "YEAR": 2024,
    "DOY": 129,
    "T2M": 19.56,
    "TS": 19.33,
    "PRECTOTCORR": 35.4,
    "WS2M": 0.59
  },
  {
    "YEAR": 2024,
    "DOY": 130,
    "T2M": 19.36,
    "TS": 19.45,
    "PRECTOTCORR": 20.66,
    "WS2M": 0.59
  },
  {
    "YEAR": 2024,
    "DOY": 131,
    "T2M": 19.18,
    "TS": 19.25,
    "PRECTOTCORR": 3.59,
    "WS2M": 1.21
  },
  {
    "YEAR": 2024,
    "DOY": 132,
    "T2M": 19.94,
    "TS": 19.98,
    "PRECTOTCORR": 14.44,
    "WS2M": 0.98
  },
  {
    "YEAR": 2024,
    "DOY": 133,
    "T2M": 19.85,
    "TS": 20.17,
    "PRECTOTCORR": 24.03,
    "WS2M": 0.82
  },
  {
    "YEAR": 2024,
    "DOY": 134,
    "T2M": 20.58,
    "TS": 20.24,
    "PRECTOTCORR": 18.26,
    "WS2M": 0.96
  },
  {
    "YEAR": 2024,
    "DOY": 135,
    "T2M": 19.67,
    "TS": 19.68,
    "PRECTOTCORR": 7.09,
    "WS2M": 1.26
  },
  {
    "YEAR": 2024,
    "DOY": 136,
    "T2M": 19.74,
    "TS": 20.04,
    "PRECTOTCORR": 12.4,
    "WS2M": 0.54
  },
  {
    "YEAR": 2024,
    "DOY": 137,
    "T2M": 19.03,
    "TS": 18.9,
    "PRECTOTCORR": 15.24,
    "WS2M": 0.74
  },
  {
    "YEAR": 2024,
    "DOY": 138,
    "T2M": 19.74,
    "TS": 19.74,
    "PRECTOTCORR": 0.79,
    "WS2M": 0.82
  },
  {
    "YEAR": 2024,
    "DOY": 139,
    "T2M": 20.23,
    "TS": 20.12,
    "PRECTOTCORR": 10.95,
    "WS2M": 1.43
  },
  {
    "YEAR": 2024,
    "DOY": 140,
    "T2M": 19.78,
    "TS": 20.04,
    "PRECTOTCORR": 2.26,
    "WS2M": 1.27
  },
  {
    "YEAR": 2024,
    "DOY": 141,
    "T2M": 19.75,
    "TS": 19.65,
    "PRECTOTCORR": 10.91,
    "WS2M": 1.35
  },
  {
    "YEAR": 2024,
    "DOY": 142,
    "T2M": 19.15,
    "TS": 18.73,
    "PRECTOTCORR": 5.87,
    "WS2M": 1.19
  },
  {
    "YEAR": 2024,
    "DOY": 143,
    "T2M": 19.66,
    "TS": 19.54,
    "PRECTOTCORR": 2.87,
    "WS2M": 1.17
  },
  {
    "YEAR": 2024,
    "DOY": 144,
    "T2M": 20.05,
    "TS": 20.2,
    "PRECTOTCORR": 3.96,
    "WS2M": 0.74
  },
  {
    "YEAR": 2024,
    "DOY": 145,
    "T2M": 20.57,
    "TS": 20.39,
    "PRECTOTCORR": 4.23,
    "WS2M": 0.67
  },
  {
    "YEAR": 2024,
    "DOY": 146,
    "T2M": 19.46,
    "TS": 19.41,
    "PRECTOTCORR": 32.35,
    "WS2M": 0.84
  },
  {
    "YEAR": 2024,
    "DOY": 147,
    "T2M": 18.94,
    "TS": 18.81,
    "PRECTOTCORR": 6.68,
    "WS2M": 0.91
  },
  {
    "YEAR": 2024,
    "DOY": 148,
    "T2M": 19.29,
    "TS": 19.39,
    "PRECTOTCORR": 3.21,
    "WS2M": 1.16
  },
  {
    "YEAR": 2024,
    "DOY": 149,
    "T2M": 19.26,
    "TS": 19.5,
    "PRECTOTCORR": 2.02,
    "WS2M": 1.3
  },
  {
    "YEAR": 2024,
    "DOY": 150,
    "T2M": 19.06,
    "TS": 18.87,
    "PRECTOTCORR": 54.0,
    "WS2M": 1.3
  },
  {
    "YEAR": 2024,
    "DOY": 151,
    "T2M": 19.13,
    "TS": 19.15,
    "PRECTOTCORR": 6.26,
    "WS2M": 1.07
  },
  {
    "YEAR": 2024,
    "DOY": 152,
    "T2M": 19.48,
    "TS": 19.09,
    "PRECTOTCORR": 2.47,
    "WS2M": 1.38
  },
  {
    "YEAR": 2024,
    "DOY": 153,
    "T2M": 19.82,
    "TS": 19.57,
    "PRECTOTCORR": 0.95,
    "WS2M": 1.46
  },
  {
    "YEAR": 2024,
    "DOY": 154,
    "T2M": 20.06,
    "TS": 20.04,
    "PRECTOTCORR": 3.34,
    "WS2M": 1.11
  },
  {
    "YEAR": 2024,
    "DOY": 155,
    "T2M": 19.59,
    "TS": 19.46,
    "PRECTOTCORR": 17.53,
    "WS2M": 1.56
  },
  {
    "YEAR": 2024,
    "DOY": 156,
    "T2M": 18.88,
    "TS": 18.66,
    "PRECTOTCORR": 14.72,
    "WS2M": 1.69
  },
  {
    "YEAR": 2024,
    "DOY": 157,
    "T2M": 19.08,
    "TS": 19.04,
    "PRECTOTCORR": 0.83,
    "WS2M": 0.87
  },
  {
    "YEAR": 2024,
    "DOY": 158,
    "T2M": 19.28,
    "TS": 19.21,
    "PRECTOTCORR": 0.51,
    "WS2M": 1.64
  },
  {
    "YEAR": 2024,
    "DOY": 159,
    "T2M": 19.17,
    "TS": 19.18,
    "PRECTOTCORR": 7.99,
    "WS2M": 1.21
  },
  {
    "YEAR": 2024,
    "DOY": 160,
    "T2M": 19.4,
    "TS": 19.32,
    "PRECTOTCORR": 4.96,
    "WS2M": 1.6
  },
  {
    "YEAR": 2024,
    "DOY": 161,
    "T2M": 19.09,
    "TS": 19.18,
    "PRECTOTCORR": 8.64,
    "WS2M": 0.93
  },
  {
    "YEAR": 2024,
    "DOY": 162,
    "T2M": 19.42,
    "TS": 19.55,
    "PRECTOTCORR": 11.63,
    "WS2M": 0.98
  },
  {
    "YEAR": 2024,
    "DOY": 163,
    "T2M": 19.35,
    "TS": 19.16,
    "PRECTOTCORR": 7.93,
    "WS2M": 1.89
  },
  {
    "YEAR": 2024,
    "DOY": 164,
    "T2M": 18.86,
    "TS": 18.89,
    "PRECTOTCORR": 7.34,
    "WS2M": 1.26
  },
  {
    "YEAR": 2024,
    "DOY": 165,
    "T2M": 18.84,
    "TS": 19.01,
    "PRECTOTCORR": 3.77,
    "WS2M": 0.87
  },
  {
    "YEAR": 2024,
    "DOY": 166,
    "T2M": 19.54,
    "TS": 19.74,
    "PRECTOTCORR": 13.54,
    "WS2M": 0.72
  },
  {
    "YEAR": 2024,
    "DOY": 167,
    "T2M": 18.99,
    "TS": 19.09,
    "PRECTOTCORR": 32.95,
    "WS2M": 0.7
  },
  {
    "YEAR": 2024,
    "DOY": 168,
    "T2M": 18.86,
    "TS": 18.66,
    "PRECTOTCORR": 6.43,
    "WS2M": 1.34
  },
  {
    "YEAR": 2024,
    "DOY": 169,
    "T2M": 18.99,
    "TS": 19.0,
    "PRECTOTCORR": 0.64,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 170,
    "T2M": 18.97,
    "TS": 19.17,
    "PRECTOTCORR": 11.61,
    "WS2M": 0.74
  },
  {
    "YEAR": 2024,
    "DOY": 171,
    "T2M": 18.79,
    "TS": 18.76,
    "PRECTOTCORR": 16.95,
    "WS2M": 0.62
  },
  {
    "YEAR": 2024,
    "DOY": 172,
    "T2M": 19.21,
    "TS": 19.35,
    "PRECTOTCORR": 11.88,
    "WS2M": 1.19
  },
  {
    "YEAR": 2024,
    "DOY": 173,
    "T2M": 18.12,
    "TS": 17.96,
    "PRECTOTCORR": 5.21,
    "WS2M": 1.28
  },
  {
    "YEAR": 2024,
    "DOY": 174,
    "T2M": 18.47,
    "TS": 18.49,
    "PRECTOTCORR": 3.52,
    "WS2M": 1.07
  },
  {
    "YEAR": 2024,
    "DOY": 175,
    "T2M": 19.13,
    "TS": 19.08,
    "PRECTOTCORR": 5.61,
    "WS2M": 0.98
  },
  {
    "YEAR": 2024,
    "DOY": 176,
    "T2M": 18.75,
    "TS": 18.69,
    "PRECTOTCORR": 9.39,
    "WS2M": 0.94
  },
  {
    "YEAR": 2024,
    "DOY": 177,
    "T2M": 18.65,
    "TS": 18.48,
    "PRECTOTCORR": 8.19,
    "WS2M": 1.18
  },
  {
    "YEAR": 2024,
    "DOY": 178,
    "T2M": 18.06,
    "TS": 18.01,
    "PRECTOTCORR": 5.57,
    "WS2M": 1.75
  },
  {
    "YEAR": 2024,
    "DOY": 179,
    "T2M": 18.08,
    "TS": 18.25,
    "PRECTOTCORR": 7.94,
    "WS2M": 0.72
  },
  {
    "YEAR": 2024,
    "DOY": 180,
    "T2M": 18.64,
    "TS": 18.83,
    "PRECTOTCORR": 8.24,
    "WS2M": 0.78
  },
  {
    "YEAR": 2024,
    "DOY": 181,
    "T2M": 18.94,
    "TS": 18.97,
    "PRECTOTCORR": 6.39,
    "WS2M": 0.81
  },
  {
    "YEAR": 2024,
    "DOY": 182,
    "T2M": 19.5,
    "TS": 19.49,
    "PRECTOTCORR": 3.76,
    "WS2M": 0.97
  },
  {
    "YEAR": 2024,
    "DOY": 183,
    "T2M": 19.2,
    "TS": 19.25,
    "PRECTOTCORR": 1.9,
    "WS2M": 1.08
  },
  {
    "YEAR": 2024,
    "DOY": 184,
    "T2M": 18.47,
    "TS": 18.52,
    "PRECTOTCORR": 19.78,
    "WS2M": 1.3
  },
  {
    "YEAR": 2024,
    "DOY": 185,
    "T2M": 18.82,
    "TS": 18.88,
    "PRECTOTCORR": 4.74,
    "WS2M": 0.94
  },
  {
    "YEAR": 2024,
    "DOY": 186,
    "T2M": 18.94,
    "TS": 19.13,
    "PRECTOTCORR": 13.59,
    "WS2M": 0.88
  },
  {
    "YEAR": 2024,
    "DOY": 187,
    "T2M": 18.64,
    "TS": 18.48,
    "PRECTOTCORR": 16.01,
    "WS2M": 0.92
  },
  {
    "YEAR": 2024,
    "DOY": 188,
    "T2M": 18.47,
    "TS": 18.31,
    "PRECTOTCORR": 7.23,
    "WS2M": 1.37
  },
  {
    "YEAR": 2024,
    "DOY": 189,
    "T2M": 17.91,
    "TS": 17.69,
    "PRECTOTCORR": 5.72,
    "WS2M": 1.95
  },
  {
    "YEAR": 2024,
    "DOY": 190,
    "T2M": 17.95,
    "TS": 17.91,
    "PRECTOTCORR": 1.67,
    "WS2M": 1.96
  },
  {
    "YEAR": 2024,
    "DOY": 191,
    "T2M": 18.63,
    "TS": 18.39,
    "PRECTOTCORR": 2.91,
    "WS2M": 1.67
  },
  {
    "YEAR": 2024,
    "DOY": 192,
    "T2M": 19.44,
    "TS": 19.39,
    "PRECTOTCORR": 0.11,
    "WS2M": 1.22
  },
  {
    "YEAR": 2024,
    "DOY": 193,
    "T2M": 20.11,
    "TS": 20.12,
    "PRECTOTCORR": 0.46,
    "WS2M": 1.19
  },
  {
    "YEAR": 2024,
    "DOY": 194,
    "T2M": 19.18,
    "TS": 19.13,
    "PRECTOTCORR": 3.81,
    "WS2M": 1.26
  },
  {
    "YEAR": 2024,
    "DOY": 195,
    "T2M": 17.97,
    "TS": 18.05,
    "PRECTOTCORR": 1.15,
    "WS2M": 2.2
  },
  {
    "YEAR": 2024,
    "DOY": 196,
    "T2M": 17.79,
    "TS": 17.86,
    "PRECTOTCORR": 4.11,
    "WS2M": 1.85
  },
  {
    "YEAR": 2024,
    "DOY": 197,
    "T2M": 18.62,
    "TS": 18.68,
    "PRECTOTCORR": 12.32,
    "WS2M": 1.69
  },
  {
    "YEAR": 2024,
    "DOY": 198,
    "T2M": 18.76,
    "TS": 18.88,
    "PRECTOTCORR": 1.93,
    "WS2M": 1.59
  },
  {
    "YEAR": 2024,
    "DOY": 199,
    "T2M": 18.06,
    "TS": 18.21,
    "PRECTOTCORR": 1.37,
    "WS2M": 2.02
  },
  {
    "YEAR": 2024,
    "DOY": 200,
    "T2M": 17.54,
    "TS": 17.78,
    "PRECTOTCORR": 0.41,
    "WS2M": 1.7
  },
  {
    "YEAR": 2024,
    "DOY": 201,
    "T2M": 17.97,
    "TS": 18.02,
    "PRECTOTCORR": 0.04,
    "WS2M": 1.17
  },
  {
    "YEAR": 2024,
    "DOY": 202,
    "T2M": 18.77,
    "TS": 18.61,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.69
  },
  {
    "YEAR": 2024,
    "DOY": 203,
    "T2M": 18.7,
    "TS": 18.64,
    "PRECTOTCORR": 5.16,
    "WS2M": 1.23
  },
  {
    "YEAR": 2024,
    "DOY": 204,
    "T2M": 18.76,
    "TS": 18.87,
    "PRECTOTCORR": 3.73,
    "WS2M": 1.46
  },
  {
    "YEAR": 2024,
    "DOY": 205,
    "T2M": 18.99,
    "TS": 19.16,
    "PRECTOTCORR": 3.36,
    "WS2M": 1.54
  },
  {
    "YEAR": 2024,
    "DOY": 206,
    "T2M": 19.09,
    "TS": 19.13,
    "PRECTOTCORR": 4.59,
    "WS2M": 1.0
  },
  {
    "YEAR": 2024,
    "DOY": 207,
    "T2M": 19.38,
    "TS": 19.45,
    "PRECTOTCORR": 0.5,
    "WS2M": 0.96
  },
  {
    "YEAR": 2024,
    "DOY": 208,
    "T2M": 19.27,
    "TS": 19.46,
    "PRECTOTCORR": 0.5,
    "WS2M": 0.98
  },
  {
    "YEAR": 2024,
    "DOY": 209,
    "T2M": 19.35,
    "TS": 19.45,
    "PRECTOTCORR": 2.56,
    "WS2M": 1.32
  },
  {
    "YEAR": 2024,
    "DOY": 210,
    "T2M": 19.51,
    "TS": 19.35,
    "PRECTOTCORR": 1.75,
    "WS2M": 1.54
  },
  {
    "YEAR": 2024,
    "DOY": 211,
    "T2M": 19.15,
    "TS": 18.98,
    "PRECTOTCORR": 3.55,
    "WS2M": 2.04
  },
  {
    "YEAR": 2024,
    "DOY": 212,
    "T2M": 18.64,
    "TS": 18.36,
    "PRECTOTCORR": 2.89,
    "WS2M": 2.36
  },
  {
    "YEAR": 2024,
    "DOY": 213,
    "T2M": 18.07,
    "TS": 18.08,
    "PRECTOTCORR": 0.89,
    "WS2M": 2.33
  },
  {
    "YEAR": 2024,
    "DOY": 214,
    "T2M": 18.18,
    "TS": 18.2,
    "PRECTOTCORR": 0.14,
    "WS2M": 1.95
  },
  {
    "YEAR": 2024,
    "DOY": 215,
    "T2M": 18.89,
    "TS": 19.16,
    "PRECTOTCORR": 0.11,
    "WS2M": 1.17
  },
  {
    "YEAR": 2024,
    "DOY": 216,
    "T2M": 19.37,
    "TS": 19.52,
    "PRECTOTCORR": 2.14,
    "WS2M": 0.77
  },
  {
    "YEAR": 2024,
    "DOY": 217,
    "T2M": 19.35,
    "TS": 19.43,
    "PRECTOTCORR": 4.3,
    "WS2M": 1.12
  },
  {
    "YEAR": 2024,
    "DOY": 218,
    "T2M": 18.9,
    "TS": 19.07,
    "PRECTOTCORR": 3.63,
    "WS2M": 1.24
  },
  {
    "YEAR": 2024,
    "DOY": 219,
    "T2M": 19.27,
    "TS": 19.54,
    "PRECTOTCORR": 1.93,
    "WS2M": 0.85
  },
  {
    "YEAR": 2024,
    "DOY": 220,
    "T2M": 19.35,
    "TS": 19.63,
    "PRECTOTCORR": 3.15,
    "WS2M": 0.53
  },
  {
    "YEAR": 2024,
    "DOY": 221,
    "T2M": 19.26,
    "TS": 19.06,
    "PRECTOTCORR": 10.94,
    "WS2M": 0.69
  },
  {
    "YEAR": 2024,
    "DOY": 222,
    "T2M": 19.39,
    "TS": 19.08,
    "PRECTOTCORR": 4.08,
    "WS2M": 0.95
  },
  {
    "YEAR": 2024,
    "DOY": 223,
    "T2M": 18.52,
    "TS": 18.4,
    "PRECTOTCORR": 7.19,
    "WS2M": 1.57
  },
  {
    "YEAR": 2024,
    "DOY": 224,
    "T2M": 18.57,
    "TS": 18.63,
    "PRECTOTCORR": 3.06,
    "WS2M": 1.33
  },
  {
    "YEAR": 2024,
    "DOY": 225,
    "T2M": 18.92,
    "TS": 18.9,
    "PRECTOTCORR": 2.47,
    "WS2M": 1.33
  },
  {
    "YEAR": 2024,
    "DOY": 226,
    "T2M": 18.52,
    "TS": 18.29,
    "PRECTOTCORR": 1.29,
    "WS2M": 1.61
  },
  {
    "YEAR": 2024,
    "DOY": 227,
    "T2M": 18.65,
    "TS": 18.67,
    "PRECTOTCORR": 0.01,
    "WS2M": 1.51
  },
  {
    "YEAR": 2024,
    "DOY": 228,
    "T2M": 19.3,
    "TS": 19.18,
    "PRECTOTCORR": 0.01,
    "WS2M": 1.89
  },
  {
    "YEAR": 2024,
    "DOY": 229,
    "T2M": 19.56,
    "TS": 19.52,
    "PRECTOTCORR": 0.18,
    "WS2M": 1.76
  },
  {
    "YEAR": 2024,
    "DOY": 230,
    "T2M": 18.54,
    "TS": 18.54,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.98
  },
  {
    "YEAR": 2024,
    "DOY": 231,
    "T2M": 17.93,
    "TS": 17.97,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.83
  },
  {
    "YEAR": 2024,
    "DOY": 232,
    "T2M": 18.72,
    "TS": 18.87,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.99
  },
  {
    "YEAR": 2024,
    "DOY": 233,
    "T2M": 19.24,
    "TS": 19.32,
    "PRECTOTCORR": 0.02,
    "WS2M": 2.0
  },
  {
    "YEAR": 2024,
    "DOY": 234,
    "T2M": 19.51,
    "TS": 19.77,
    "PRECTOTCORR": 0.37,
    "WS2M": 1.17
  },
  {
    "YEAR": 2024,
    "DOY": 235,
    "T2M": 19.84,
    "TS": 20.26,
    "PRECTOTCORR": 0.39,
    "WS2M": 0.95
  },
  {
    "YEAR": 2024,
    "DOY": 236,
    "T2M": 20.29,
    "TS": 20.5,
    "PRECTOTCORR": 3.51,
    "WS2M": 0.82
  },
  {
    "YEAR": 2024,
    "DOY": 237,
    "T2M": 20.31,
    "TS": 20.47,
    "PRECTOTCORR": 2.16,
    "WS2M": 1.44
  },
  {
    "YEAR": 2024,
    "DOY": 238,
    "T2M": 19.02,
    "TS": 19.15,
    "PRECTOTCORR": 2.41,
    "WS2M": 1.68
  },
  {
    "YEAR": 2024,
    "DOY": 239,
    "T2M": 18.51,
    "TS": 18.58,
    "PRECTOTCORR": 0.46,
    "WS2M": 2.04
  },
  {
    "YEAR": 2024,
    "DOY": 240,
    "T2M": 18.63,
    "TS": 18.87,
    "PRECTOTCORR": 0.75,
    "WS2M": 1.87
  },
  {
    "YEAR": 2024,
    "DOY": 241,
    "T2M": 18.26,
    "TS": 18.42,
    "PRECTOTCORR": 2.81,
    "WS2M": 2.22
  },
  {
    "YEAR": 2024,
    "DOY": 242,
    "T2M": 18.14,
    "TS": 18.43,
    "PRECTOTCORR": 1.58,
    "WS2M": 2.17
  },
  {
    "YEAR": 2024,
    "DOY": 243,
    "T2M": 18.24,
    "TS": 18.32,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.97
  },
  {
    "YEAR": 2024,
    "DOY": 244,
    "T2M": 18.78,
    "TS": 18.85,
    "PRECTOTCORR": 0.53,
    "WS2M": 1.2
  },
  {
    "YEAR": 2024,
    "DOY": 245,
    "T2M": 18.96,
    "TS": 18.85,
    "PRECTOTCORR": 4.67,
    "WS2M": 1.39
  },
  {
    "YEAR": 2024,
    "DOY": 246,
    "T2M": 18.72,
    "TS": 18.6,
    "PRECTOTCORR": 0.57,
    "WS2M": 1.57
  },
  {
    "YEAR": 2024,
    "DOY": 247,
    "T2M": 19.1,
    "TS": 19.25,
    "PRECTOTCORR": 0.23,
    "WS2M": 1.14
  },
  {
    "YEAR": 2024,
    "DOY": 248,
    "T2M": 20.04,
    "TS": 20.14,
    "PRECTOTCORR": 0.18,
    "WS2M": 1.42
  },
  {
    "YEAR": 2024,
    "DOY": 249,
    "T2M": 19.79,
    "TS": 19.72,
    "PRECTOTCORR": 0.12,
    "WS2M": 2.03
  },
  {
    "YEAR": 2024,
    "DOY": 250,
    "T2M": 20.03,
    "TS": 20.14,
    "PRECTOTCORR": 0.56,
    "WS2M": 1.49
  },
  {
    "YEAR": 2024,
    "DOY": 251,
    "T2M": 19.73,
    "TS": 19.77,
    "PRECTOTCORR": 0.09,
    "WS2M": 1.69
  },
  {
    "YEAR": 2024,
    "DOY": 252,
    "T2M": 19.32,
    "TS": 19.55,
    "PRECTOTCORR": 0.01,
    "WS2M": 2.5
  },
  {
    "YEAR": 2024,
    "DOY": 253,
    "T2M": 19.67,
    "TS": 19.92,
    "PRECTOTCORR": 0.37,
    "WS2M": 2.33
  },
  {
    "YEAR": 2024,
    "DOY": 254,
    "T2M": 19.68,
    "TS": 19.86,
    "PRECTOTCORR": 0.78,
    "WS2M": 1.48
  },
  {
    "YEAR": 2024,
    "DOY": 255,
    "T2M": 19.93,
    "TS": 20.25,
    "PRECTOTCORR": 0.3,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 256,
    "T2M": 20.64,
    "TS": 20.76,
    "PRECTOTCORR": 12.0,
    "WS2M": 1.53
  },
  {
    "YEAR": 2024,
    "DOY": 257,
    "T2M": 20.44,
    "TS": 20.48,
    "PRECTOTCORR": 2.12,
    "WS2M": 1.55
  },
  {
    "YEAR": 2024,
    "DOY": 258,
    "T2M": 20.85,
    "TS": 21.03,
    "PRECTOTCORR": 0.08,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 259,
    "T2M": 20.91,
    "TS": 21.16,
    "PRECTOTCORR": 0.01,
    "WS2M": 1.88
  },
  {
    "YEAR": 2024,
    "DOY": 260,
    "T2M": 20.87,
    "TS": 20.87,
    "PRECTOTCORR": 2.83,
    "WS2M": 1.83
  },
  {
    "YEAR": 2024,
    "DOY": 261,
    "T2M": 19.85,
    "TS": 19.6,
    "PRECTOTCORR": 1.87,
    "WS2M": 2.41
  },
  {
    "YEAR": 2024,
    "DOY": 262,
    "T2M": 19.89,
    "TS": 20.12,
    "PRECTOTCORR": 2.91,
    "WS2M": 2.02
  },
  {
    "YEAR": 2024,
    "DOY": 263,
    "T2M": 20.4,
    "TS": 20.55,
    "PRECTOTCORR": 4.39,
    "WS2M": 1.74
  },
  {
    "YEAR": 2024,
    "DOY": 264,
    "T2M": 20.12,
    "TS": 20.25,
    "PRECTOTCORR": 2.0,
    "WS2M": 1.94
  },
  {
    "YEAR": 2024,
    "DOY": 265,
    "T2M": 20.35,
    "TS": 20.58,
    "PRECTOTCORR": 4.53,
    "WS2M": 1.1
  },
  {
    "YEAR": 2024,
    "DOY": 266,
    "T2M": 20.13,
    "TS": 20.46,
    "PRECTOTCORR": 11.79,
    "WS2M": 0.77
  },
  {
    "YEAR": 2024,
    "DOY": 267,
    "T2M": 19.94,
    "TS": 20.25,
    "PRECTOTCORR": 8.61,
    "WS2M": 0.91
  },
  {
    "YEAR": 2024,
    "DOY": 268,
    "T2M": 20.13,
    "TS": 20.4,
    "PRECTOTCORR": 0.25,
    "WS2M": 1.4
  },
  {
    "YEAR": 2024,
    "DOY": 269,
    "T2M": 20.03,
    "TS": 20.22,
    "PRECTOTCORR": 0.23,
    "WS2M": 1.02
  },
  {
    "YEAR": 2024,
    "DOY": 270,
    "T2M": 19.55,
    "TS": 19.9,
    "PRECTOTCORR": 1.51,
    "WS2M": 0.64
  },
  {
    "YEAR": 2024,
    "DOY": 271,
    "T2M": 19.83,
    "TS": 20.41,
    "PRECTOTCORR": 0.96,
    "WS2M": 0.92
  },
  {
    "YEAR": 2024,
    "DOY": 272,
    "T2M": 18.11,
    "TS": 18.45,
    "PRECTOTCORR": 10.98,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 273,
    "T2M": 17.87,
    "TS": 18.11,
    "PRECTOTCORR": 8.57,
    "WS2M": 0.8
  },
  {
    "YEAR": 2024,
    "DOY": 274,
    "T2M": 18.15,
    "TS": 18.08,
    "PRECTOTCORR": 2.47,
    "WS2M": 0.79
  },
  {
    "YEAR": 2024,
    "DOY": 275,
    "T2M": 19.24,
    "TS": 19.5,
    "PRECTOTCORR": 1.64,
    "WS2M": 0.73
  },
  {
    "YEAR": 2024,
    "DOY": 276,
    "T2M": 19.27,
    "TS": 19.55,
    "PRECTOTCORR": 5.24,
    "WS2M": 0.73
  },
  {
    "YEAR": 2024,
    "DOY": 277,
    "T2M": 20.31,
    "TS": 20.71,
    "PRECTOTCORR": 0.28,
    "WS2M": 0.51
  },
  {
    "YEAR": 2024,
    "DOY": 278,
    "T2M": 19.48,
    "TS": 19.66,
    "PRECTOTCORR": 7.25,
    "WS2M": 0.93
  },
  {
    "YEAR": 2024,
    "DOY": 279,
    "T2M": 19.35,
    "TS": 19.73,
    "PRECTOTCORR": 9.31,
    "WS2M": 0.88
  },
  {
    "YEAR": 2024,
    "DOY": 280,
    "T2M": 18.37,
    "TS": 18.23,
    "PRECTOTCORR": 8.72,
    "WS2M": 0.71
  },
  {
    "YEAR": 2024,
    "DOY": 281,
    "T2M": 18.09,
    "TS": 18.32,
    "PRECTOTCORR": 4.75,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 282,
    "T2M": 18.47,
    "TS": 18.78,
    "PRECTOTCORR": 12.99,
    "WS2M": 0.96
  },
  {
    "YEAR": 2024,
    "DOY": 283,
    "T2M": 18.41,
    "TS": 18.45,
    "PRECTOTCORR": 11.95,
    "WS2M": 0.65
  },
  {
    "YEAR": 2024,
    "DOY": 284,
    "T2M": 19.28,
    "TS": 19.36,
    "PRECTOTCORR": 4.03,
    "WS2M": 0.79
  },
  {
    "YEAR": 2024,
    "DOY": 285,
    "T2M": 19.63,
    "TS": 19.86,
    "PRECTOTCORR": 0.1,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 286,
    "T2M": 19.21,
    "TS": 19.3,
    "PRECTOTCORR": 4.35,
    "WS2M": 2.0
  },
  {
    "YEAR": 2024,
    "DOY": 287,
    "T2M": 18.71,
    "TS": 18.58,
    "PRECTOTCORR": 0.83,
    "WS2M": 2.91
  },
  {
    "YEAR": 2024,
    "DOY": 288,
    "T2M": 18.67,
    "TS": 18.73,
    "PRECTOTCORR": 0.25,
    "WS2M": 1.89
  },
  {
    "YEAR": 2024,
    "DOY": 289,
    "T2M": 19.01,
    "TS": 19.23,
    "PRECTOTCORR": 3.52,
    "WS2M": 1.27
  },
  {
    "YEAR": 2024,
    "DOY": 290,
    "T2M": 19.81,
    "TS": 19.57,
    "PRECTOTCORR": 1.33,
    "WS2M": 0.65
  },
  {
    "YEAR": 2024,
    "DOY": 291,
    "T2M": 20.48,
    "TS": 20.71,
    "PRECTOTCORR": 0.28,
    "WS2M": 1.3
  },
  {
    "YEAR": 2024,
    "DOY": 292,
    "T2M": 20.4,
    "TS": 20.75,
    "PRECTOTCORR": 1.84,
    "WS2M": 0.76
  },
  {
    "YEAR": 2024,
    "DOY": 293,
    "T2M": 19.84,
    "TS": 19.69,
    "PRECTOTCORR": 12.06,
    "WS2M": 0.71
  },
  {
    "YEAR": 2024,
    "DOY": 294,
    "T2M": 18.9,
    "TS": 19.12,
    "PRECTOTCORR": 11.38,
    "WS2M": 1.11
  },
  {
    "YEAR": 2024,
    "DOY": 295,
    "T2M": 19.5,
    "TS": 19.98,
    "PRECTOTCORR": 8.33,
    "WS2M": 1.25
  },
  {
    "YEAR": 2024,
    "DOY": 296,
    "T2M": 19.19,
    "TS": 19.45,
    "PRECTOTCORR": 21.56,
    "WS2M": 0.83
  },
  {
    "YEAR": 2024,
    "DOY": 297,
    "T2M": 19.82,
    "TS": 19.99,
    "PRECTOTCORR": 9.52,
    "WS2M": 0.76
  },
  {
    "YEAR": 2024,
    "DOY": 298,
    "T2M": 19.94,
    "TS": 20.11,
    "PRECTOTCORR": 2.25,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 299,
    "T2M": 20.43,
    "TS": 20.64,
    "PRECTOTCORR": 0.68,
    "WS2M": 1.39
  },
  {
    "YEAR": 2024,
    "DOY": 300,
    "T2M": 21.05,
    "TS": 21.1,
    "PRECTOTCORR": 12.87,
    "WS2M": 1.72
  },
  {
    "YEAR": 2024,
    "DOY": 301,
    "T2M": 20.54,
    "TS": 20.24,
    "PRECTOTCORR": 4.72,
    "WS2M": 1.46
  },
  {
    "YEAR": 2024,
    "DOY": 302,
    "T2M": 19.67,
    "TS": 19.78,
    "PRECTOTCORR": 0.3,
    "WS2M": 2.17
  },
  {
    "YEAR": 2024,
    "DOY": 303,
    "T2M": 19.2,
    "TS": 19.39,
    "PRECTOTCORR": 6.72,
    "WS2M": 1.52
  },
  {
    "YEAR": 2024,
    "DOY": 304,
    "T2M": 19.4,
    "TS": 19.55,
    "PRECTOTCORR": 3.82,
    "WS2M": 0.97
  },
  {
    "YEAR": 2024,
    "DOY": 305,
    "T2M": 19.24,
    "TS": 19.4,
    "PRECTOTCORR": 5.18,
    "WS2M": 0.87
  },
  {
    "YEAR": 2024,
    "DOY": 306,
    "T2M": 18.39,
    "TS": 18.77,
    "PRECTOTCORR": 3.51,
    "WS2M": 1.43
  },
  {
    "YEAR": 2024,
    "DOY": 307,
    "T2M": 18.64,
    "TS": 18.7,
    "PRECTOTCORR": 3.42,
    "WS2M": 1.3
  },
  {
    "YEAR": 2024,
    "DOY": 308,
    "T2M": 18.54,
    "TS": 18.49,
    "PRECTOTCORR": 9.89,
    "WS2M": 0.96
  },
  {
    "YEAR": 2024,
    "DOY": 309,
    "T2M": 18.58,
    "TS": 18.56,
    "PRECTOTCORR": 13.12,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 310,
    "T2M": 19.4,
    "TS": 19.49,
    "PRECTOTCORR": 2.53,
    "WS2M": 0.99
  },
  {
    "YEAR": 2024,
    "DOY": 311,
    "T2M": 18.8,
    "TS": 18.97,
    "PRECTOTCORR": 10.07,
    "WS2M": 1.2
  },
  {
    "YEAR": 2024,
    "DOY": 312,
    "T2M": 19.13,
    "TS": 19.37,
    "PRECTOTCORR": 4.17,
    "WS2M": 1.36
  },
  {
    "YEAR": 2024,
    "DOY": 313,
    "T2M": 17.76,
    "TS": 17.81,
    "PRECTOTCORR": 3.72,
    "WS2M": 0.8
  },
  {
    "YEAR": 2024,
    "DOY": 314,
    "T2M": 18.59,
    "TS": 18.94,
    "PRECTOTCORR": 7.14,
    "WS2M": 1.02
  },
  {
    "YEAR": 2024,
    "DOY": 315,
    "T2M": 18.21,
    "TS": 18.2,
    "PRECTOTCORR": 8.88,
    "WS2M": 0.39
  },
  {
    "YEAR": 2024,
    "DOY": 316,
    "T2M": 18.66,
    "TS": 18.8,
    "PRECTOTCORR": 8.07,
    "WS2M": 1.03
  },
  {
    "YEAR": 2024,
    "DOY": 317,
    "T2M": 18.02,
    "TS": 18.19,
    "PRECTOTCORR": 7.82,
    "WS2M": 1.08
  },
  {
    "YEAR": 2024,
    "DOY": 318,
    "T2M": 17.36,
    "TS": 17.66,
    "PRECTOTCORR": 4.76,
    "WS2M": 1.56
  },
  {
    "YEAR": 2024,
    "DOY": 319,
    "T2M": 16.98,
    "TS": 17.33,
    "PRECTOTCORR": 9.41,
    "WS2M": 0.93
  },
  {
    "YEAR": 2024,
    "DOY": 320,
    "T2M": 18.53,
    "TS": 18.88,
    "PRECTOTCORR": 9.22,
    "WS2M": 0.99
  },
  {
    "YEAR": 2024,
    "DOY": 321,
    "T2M": 18.25,
    "TS": 18.33,
    "PRECTOTCORR": 4.94,
    "WS2M": 0.97
  },
  {
    "YEAR": 2024,
    "DOY": 322,
    "T2M": 18.33,
    "TS": 18.06,
    "PRECTOTCORR": 2.93,
    "WS2M": 0.72
  },
  {
    "YEAR": 2024,
    "DOY": 323,
    "T2M": 18.43,
    "TS": 18.26,
    "PRECTOTCORR": 16.42,
    "WS2M": 0.99
  },
  {
    "YEAR": 2024,
    "DOY": 324,
    "T2M": 18.65,
    "TS": 18.75,
    "PRECTOTCORR": 18.41,
    "WS2M": 0.94
  },
  {
    "YEAR": 2024,
    "DOY": 325,
    "T2M": 18.33,
    "TS": 18.36,
    "PRECTOTCORR": 5.63,
    "WS2M": 0.73
  },
  {
    "YEAR": 2024,
    "DOY": 326,
    "T2M": 18.53,
    "TS": 18.69,
    "PRECTOTCORR": 6.33,
    "WS2M": 0.68
  },
  {
    "YEAR": 2024,
    "DOY": 327,
    "T2M": 17.81,
    "TS": 17.76,
    "PRECTOTCORR": 10.72,
    "WS2M": 0.58
  },
  {
    "YEAR": 2024,
    "DOY": 328,
    "T2M": 18.05,
    "TS": 18.01,
    "PRECTOTCORR": 11.0,
    "WS2M": 0.62
  },
  {
    "YEAR": 2024,
    "DOY": 329,
    "T2M": 19.22,
    "TS": 18.97,
    "PRECTOTCORR": 0.72,
    "WS2M": 1.14
  },
  {
    "YEAR": 2024,
    "DOY": 330,
    "T2M": 19.16,
    "TS": 18.96,
    "PRECTOTCORR": 0.34,
    "WS2M": 0.98
  },
  {
    "YEAR": 2024,
    "DOY": 331,
    "T2M": 19.67,
    "TS": 19.41,
    "PRECTOTCORR": 2.83,
    "WS2M": 0.79
  },
  {
    "YEAR": 2024,
    "DOY": 332,
    "T2M": 19.28,
    "TS": 19.18,
    "PRECTOTCORR": 6.51,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 333,
    "T2M": 19.53,
    "TS": 19.51,
    "PRECTOTCORR": 2.48,
    "WS2M": 0.8
  },
  {
    "YEAR": 2024,
    "DOY": 334,
    "T2M": 19.34,
    "TS": 19.51,
    "PRECTOTCORR": 0.15,
    "WS2M": 1.22
  },
  {
    "YEAR": 2024,
    "DOY": 335,
    "T2M": 19.44,
    "TS": 19.3,
    "PRECTOTCORR": 0.78,
    "WS2M": 1.39
  },
  {
    "YEAR": 2024,
    "DOY": 336,
    "T2M": 20.14,
    "TS": 20.05,
    "PRECTOTCORR": 0.15,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 337,
    "T2M": 19.72,
    "TS": 19.68,
    "PRECTOTCORR": 0.86,
    "WS2M": 0.58
  },
  {
    "YEAR": 2024,
    "DOY": 338,
    "T2M": 19.76,
    "TS": 19.79,
    "PRECTOTCORR": 5.0,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 339,
    "T2M": 19.91,
    "TS": 19.94,
    "PRECTOTCORR": 2.66,
    "WS2M": 1.02
  },
  {
    "YEAR": 2024,
    "DOY": 340,
    "T2M": 19.87,
    "TS": 20.04,
    "PRECTOTCORR": 0.76,
    "WS2M": 1.0
  },
  {
    "YEAR": 2024,
    "DOY": 341,
    "T2M": 18.86,
    "TS": 19.06,
    "PRECTOTCORR": 2.54,
    "WS2M": 1.08
  },
  {
    "YEAR": 2024,
    "DOY": 342,
    "T2M": 18.58,
    "TS": 18.98,
    "PRECTOTCORR": 1.25,
    "WS2M": 1.3
  },
  {
    "YEAR": 2024,
    "DOY": 343,
    "T2M": 19.25,
    "TS": 19.4,
    "PRECTOTCORR": 0.1,
    "WS2M": 0.98
  },
  {
    "YEAR": 2024,
    "DOY": 344,
    "T2M": 19.82,
    "TS": 19.85,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.33
  },
  {
    "YEAR": 2024,
    "DOY": 345,
    "T2M": 19.27,
    "TS": 19.3,
    "PRECTOTCORR": 0.02,
    "WS2M": 1.09
  },
  {
    "YEAR": 2024,
    "DOY": 346,
    "T2M": 19.65,
    "TS": 19.8,
    "PRECTOTCORR": 0.39,
    "WS2M": 0.82
  },
  {
    "YEAR": 2024,
    "DOY": 347,
    "T2M": 18.1,
    "TS": 17.93,
    "PRECTOTCORR": 7.93,
    "WS2M": 0.88
  },
  {
    "YEAR": 2024,
    "DOY": 348,
    "T2M": 18.62,
    "TS": 19.15,
    "PRECTOTCORR": 1.33,
    "WS2M": 1.24
  },
  {
    "YEAR": 2024,
    "DOY": 349,
    "T2M": 18.41,
    "TS": 18.71,
    "PRECTOTCORR": 1.8,
    "WS2M": 1.02
  },
  {
    "YEAR": 2024,
    "DOY": 350,
    "T2M": 18.42,
    "TS": 18.74,
    "PRECTOTCORR": 0.38,
    "WS2M": 0.95
  },
  {
    "YEAR": 2024,
    "DOY": 351,
    "T2M": 19.34,
    "TS": 19.25,
    "PRECTOTCORR": 10.21,
    "WS2M": 0.89
  },
  {
    "YEAR": 2024,
    "DOY": 352,
    "T2M": 19.79,
    "TS": 19.57,
    "PRECTOTCORR": 5.56,
    "WS2M": 1.17
  },
  {
    "YEAR": 2024,
    "DOY": 353,
    "T2M": 19.98,
    "TS": 19.81,
    "PRECTOTCORR": 0.84,
    "WS2M": 1.1
  },
  {
    "YEAR": 2024,
    "DOY": 354,
    "T2M": 20.05,
    "TS": 19.99,
    "PRECTOTCORR": 2.3,
    "WS2M": 0.63
  },
  {
    "YEAR": 2024,
    "DOY": 355,
    "T2M": 20.13,
    "TS": 20.21,
    "PRECTOTCORR": 8.07,
    "WS2M": 0.77
  },
  {
    "YEAR": 2024,
    "DOY": 356,
    "T2M": 19.69,
    "TS": 19.63,
    "PRECTOTCORR": 4.4,
    "WS2M": 0.83
  },
  {
    "YEAR": 2024,
    "DOY": 357,
    "T2M": 18.88,
    "TS": 18.76,
    "PRECTOTCORR": 9.09,
    "WS2M": 1.05
  },
  {
    "YEAR": 2024,
    "DOY": 358,
    "T2M": 19.36,
    "TS": 19.49,
    "PRECTOTCORR": 16.49,
    "WS2M": 0.95
  },
  {
    "YEAR": 2024,
    "DOY": 359,
    "T2M": 18.74,
    "TS": 18.86,
    "PRECTOTCORR": 9.66,
    "WS2M": 0.66
  },
  {
    "YEAR": 2024,
    "DOY": 360,
    "T2M": 19.49,
    "TS": 19.57,
    "PRECTOTCORR": 1.13,
    "WS2M": 0.65
  },
  {
    "YEAR": 2024,
    "DOY": 361,
    "T2M": 18.95,
    "TS": 19.15,
    "PRECTOTCORR": 4.95,
    "WS2M": 0.82
  },
  {
    "YEAR": 2024,
    "DOY": 362,
    "T2M": 18.47,
    "TS": 18.76,
    "PRECTOTCORR": 19.6,
    "WS2M": 0.75
  },
  {
    "YEAR": 2024,
    "DOY": 363,
    "T2M": 18.65,
    "TS": 18.97,
    "PRECTOTCORR": 18.9,
    "WS2M": 0.71
  },
  {
    "YEAR": 2024,
    "DOY": 364,
    "T2M": 17.9,
    "TS": 18.27,
    "PRECTOTCORR": 11.09,
    "WS2M": 0.66
  },
  {
    "YEAR": 2024,
    "DOY": 365,
    "T2M": 18.28,
    "TS": 18.84,
    "PRECTOTCORR": 6.42,
    "WS2M": 0.83
  },
  {
    "YEAR": 2024,
    "DOY": 366,
    "T2M": 18.6,
    "TS": 18.46,
    "PRECTOTCORR": 3.72,
    "WS2M": 0.54
  },
  {
    "YEAR": 2025,
    "DOY": 1,
    "T2M": 18.44,
    "TS": 18.16,
    "PRECTOTCORR": 2.12,
    "WS2M": 0.67
  },
  {
    "YEAR": 2025,
    "DOY": 2,
    "T2M": 18.61,
    "TS": 18.53,
    "PRECTOTCORR": 13.48,
    "WS2M": 0.87
  },
  {
    "YEAR": 2025,
    "DOY": 3,
    "T2M": 17.99,
    "TS": 17.78,
    "PRECTOTCORR": 14.68,
    "WS2M": 0.99
  },
  {
    "YEAR": 2025,
    "DOY": 4,
    "T2M": 18.48,
    "TS": 18.5,
    "PRECTOTCORR": 5.17,
    "WS2M": 0.71
  },
  {
    "YEAR": 2025,
    "DOY": 5,
    "T2M": 18.58,
    "TS": 18.38,
    "PRECTOTCORR": 13.1,
    "WS2M": 0.96
  },
  {
    "YEAR": 2025,
    "DOY": 6,
    "T2M": 18.89,
    "TS": 18.68,
    "PRECTOTCORR": 2.01,
    "WS2M": 1.0
  },
  {
    "YEAR": 2025,
    "DOY": 7,
    "T2M": 19.24,
    "TS": 19.52,
    "PRECTOTCORR": 0.62,
    "WS2M": 0.68
  },
  {
    "YEAR": 2025,
    "DOY": 8,
    "T2M": 19.22,
    "TS": 19.61,
    "PRECTOTCORR": 6.23,
    "WS2M": 0.7
  },
  {
    "YEAR": 2025,
    "DOY": 9,
    "T2M": 18.62,
    "TS": 18.73,
    "PRECTOTCORR": 6.06,
    "WS2M": 0.9
  },
  {
    "YEAR": 2025,
    "DOY": 10,
    "T2M": 19.36,
    "TS": 19.2,
    "PRECTOTCORR": 0.69,
    "WS2M": 0.86
  },
  {
    "YEAR": 2025,
    "DOY": 11,
    "T2M": 19.37,
    "TS": 19.31,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.87
  },
  {
    "YEAR": 2025,
    "DOY": 12,
    "T2M": 18.81,
    "TS": 18.49,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.96
  },
  {
    "YEAR": 2025,
    "DOY": 13,
    "T2M": 18.85,
    "TS": 18.88,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.43
  },
  {
    "YEAR": 2025,
    "DOY": 14,
    "T2M": 19.26,
    "TS": 19.4,
    "PRECTOTCORR": 0.1,
    "WS2M": 1.34
  },
  {
    "YEAR": 2025,
    "DOY": 15,
    "T2M": 18.84,
    "TS": 18.86,
    "PRECTOTCORR": 0.13,
    "WS2M": 1.28
  },
  {
    "YEAR": 2025,
    "DOY": 16,
    "T2M": 18.38,
    "TS": 18.47,
    "PRECTOTCORR": 0.28,
    "WS2M": 1.46
  },
  {
    "YEAR": 2025,
    "DOY": 17,
    "T2M": 18.22,
    "TS": 18.4,
    "PRECTOTCORR": 0.09,
    "WS2M": 1.15
  },
  {
    "YEAR": 2025,
    "DOY": 18,
    "T2M": 18.66,
    "TS": 18.84,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.41
  },
  {
    "YEAR": 2025,
    "DOY": 19,
    "T2M": 18.74,
    "TS": 18.77,
    "PRECTOTCORR": 0.0,
    "WS2M": 0.92
  },
  {
    "YEAR": 2025,
    "DOY": 20,
    "T2M": 18.5,
    "TS": 18.38,
    "PRECTOTCORR": 0.07,
    "WS2M": 1.2
  },
  {
    "YEAR": 2025,
    "DOY": 21,
    "T2M": 18.82,
    "TS": 18.92,
    "PRECTOTCORR": 0.06,
    "WS2M": 1.68
  },
  {
    "YEAR": 2025,
    "DOY": 22,
    "T2M": 17.49,
    "TS": 17.5,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.94
  },
  {
    "YEAR": 2025,
    "DOY": 23,
    "T2M": 18.15,
    "TS": 18.37,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.69
  },
  {
    "YEAR": 2025,
    "DOY": 24,
    "T2M": 18.72,
    "TS": 18.92,
    "PRECTOTCORR": 0.76,
    "WS2M": 0.93
  },
  {
    "YEAR": 2025,
    "DOY": 25,
    "T2M": 19.01,
    "TS": 19.11,
    "PRECTOTCORR": 1.88,
    "WS2M": 0.94
  },
  {
    "YEAR": 2025,
    "DOY": 26,
    "T2M": 19.14,
    "TS": 19.35,
    "PRECTOTCORR": 3.33,
    "WS2M": 1.76
  },
  {
    "YEAR": 2025,
    "DOY": 27,
    "T2M": 18.99,
    "TS": 19.29,
    "PRECTOTCORR": 0.43,
    "WS2M": 1.47
  },
  {
    "YEAR": 2025,
    "DOY": 28,
    "T2M": 19.58,
    "TS": 19.88,
    "PRECTOTCORR": 0.2,
    "WS2M": 1.35
  },
  {
    "YEAR": 2025,
    "DOY": 29,
    "T2M": 20.08,
    "TS": 20.28,
    "PRECTOTCORR": 0.14,
    "WS2M": 1.35
  },
  {
    "YEAR": 2025,
    "DOY": 30,
    "T2M": 20.08,
    "TS": 20.33,
    "PRECTOTCORR": 0.97,
    "WS2M": 1.84
  },
  {
    "YEAR": 2025,
    "DOY": 31,
    "T2M": 20.2,
    "TS": 20.4,
    "PRECTOTCORR": 3.3,
    "WS2M": 1.12
  },
  {
    "YEAR": 2025,
    "DOY": 32,
    "T2M": 20.56,
    "TS": 20.89,
    "PRECTOTCORR": 0.13,
    "WS2M": 1.19
  },
  {
    "YEAR": 2025,
    "DOY": 33,
    "T2M": 20.22,
    "TS": 20.73,
    "PRECTOTCORR": 0.54,
    "WS2M": 1.01
  },
  {
    "YEAR": 2025,
    "DOY": 34,
    "T2M": 19.67,
    "TS": 19.74,
    "PRECTOTCORR": 1.88,
    "WS2M": 1.0
  },
  {
    "YEAR": 2025,
    "DOY": 35,
    "T2M": 20.07,
    "TS": 20.44,
    "PRECTOTCORR": 1.51,
    "WS2M": 0.97
  },
  {
    "YEAR": 2025,
    "DOY": 36,
    "T2M": 18.87,
    "TS": 19.08,
    "PRECTOTCORR": 3.41,
    "WS2M": 0.46
  },
  {
    "YEAR": 2025,
    "DOY": 37,
    "T2M": 19.64,
    "TS": 19.74,
    "PRECTOTCORR": 1.38,
    "WS2M": 0.84
  },
  {
    "YEAR": 2025,
    "DOY": 38,
    "T2M": 19.21,
    "TS": 19.57,
    "PRECTOTCORR": 1.31,
    "WS2M": 0.81
  },
  {
    "YEAR": 2025,
    "DOY": 39,
    "T2M": 18.26,
    "TS": 18.17,
    "PRECTOTCORR": 0.96,
    "WS2M": 0.72
  },
  {
    "YEAR": 2025,
    "DOY": 40,
    "T2M": 18.7,
    "TS": 19.24,
    "PRECTOTCORR": 4.25,
    "WS2M": 1.07
  },
  {
    "YEAR": 2025,
    "DOY": 41,
    "T2M": 18.24,
    "TS": 18.51,
    "PRECTOTCORR": 6.46,
    "WS2M": 0.78
  },
  {
    "YEAR": 2025,
    "DOY": 42,
    "T2M": 18.69,
    "TS": 19.11,
    "PRECTOTCORR": 7.54,
    "WS2M": 0.98
  },
  {
    "YEAR": 2025,
    "DOY": 43,
    "T2M": 19.42,
    "TS": 19.87,
    "PRECTOTCORR": 3.33,
    "WS2M": 0.96
  },
  {
    "YEAR": 2025,
    "DOY": 44,
    "T2M": 18.81,
    "TS": 19.28,
    "PRECTOTCORR": 12.59,
    "WS2M": 0.99
  },
  {
    "YEAR": 2025,
    "DOY": 45,
    "T2M": 18.98,
    "TS": 19.67,
    "PRECTOTCORR": 1.19,
    "WS2M": 1.01
  },
  {
    "YEAR": 2025,
    "DOY": 46,
    "T2M": 18.2,
    "TS": 18.42,
    "PRECTOTCORR": 4.72,
    "WS2M": 0.99
  },
  {
    "YEAR": 2025,
    "DOY": 47,
    "T2M": 18.45,
    "TS": 18.92,
    "PRECTOTCORR": 5.58,
    "WS2M": 0.99
  },
  {
    "YEAR": 2025,
    "DOY": 48,
    "T2M": 18.63,
    "TS": 18.89,
    "PRECTOTCORR": 6.01,
    "WS2M": 1.46
  },
  {
    "YEAR": 2025,
    "DOY": 49,
    "T2M": 19.35,
    "TS": 19.52,
    "PRECTOTCORR": 7.25,
    "WS2M": 0.6
  },
  {
    "YEAR": 2025,
    "DOY": 50,
    "T2M": 19.67,
    "TS": 20.17,
    "PRECTOTCORR": 2.54,
    "WS2M": 0.76
  },
  {
    "YEAR": 2025,
    "DOY": 51,
    "T2M": 19.7,
    "TS": 20.22,
    "PRECTOTCORR": 1.51,
    "WS2M": 0.7
  },
  {
    "YEAR": 2025,
    "DOY": 52,
    "T2M": 19.52,
    "TS": 19.73,
    "PRECTOTCORR": 3.76,
    "WS2M": 0.88
  },
  {
    "YEAR": 2025,
    "DOY": 53,
    "T2M": 19.71,
    "TS": 19.97,
    "PRECTOTCORR": 1.06,
    "WS2M": 0.92
  },
  {
    "YEAR": 2025,
    "DOY": 54,
    "T2M": 19.2,
    "TS": 19.47,
    "PRECTOTCORR": 2.85,
    "WS2M": 0.44
  },
  {
    "YEAR": 2025,
    "DOY": 55,
    "T2M": 19.8,
    "TS": 20.11,
    "PRECTOTCORR": 10.83,
    "WS2M": 0.8
  },
  {
    "YEAR": 2025,
    "DOY": 56,
    "T2M": 18.83,
    "TS": 18.75,
    "PRECTOTCORR": 14.19,
    "WS2M": 0.6
  },
  {
    "YEAR": 2025,
    "DOY": 57,
    "T2M": 19.92,
    "TS": 20.26,
    "PRECTOTCORR": 2.99,
    "WS2M": 0.94
  },
  {
    "YEAR": 2025,
    "DOY": 58,
    "T2M": 19.45,
    "TS": 19.66,
    "PRECTOTCORR": 1.95,
    "WS2M": 0.8
  },
  {
    "YEAR": 2025,
    "DOY": 59,
    "T2M": 19.4,
    "TS": 19.8,
    "PRECTOTCORR": 2.6,
    "WS2M": 0.62
  },
  {
    "YEAR": 2025,
    "DOY": 60,
    "T2M": 19.58,
    "TS": 20.09,
    "PRECTOTCORR": 9.69,
    "WS2M": 1.08
  },
  {
    "YEAR": 2025,
    "DOY": 61,
    "T2M": 18.73,
    "TS": 18.82,
    "PRECTOTCORR": 8.86,
    "WS2M": 0.59
  },
  {
    "YEAR": 2025,
    "DOY": 62,
    "T2M": 19.19,
    "TS": 19.53,
    "PRECTOTCORR": 4.08,
    "WS2M": 0.63
  },
  {
    "YEAR": 2025,
    "DOY": 63,
    "T2M": 18.62,
    "TS": 18.88,
    "PRECTOTCORR": 7.94,
    "WS2M": 0.86
  },
  {
    "YEAR": 2025,
    "DOY": 64,
    "T2M": 18.43,
    "TS": 18.51,
    "PRECTOTCORR": 2.41,
    "WS2M": 0.89
  },
  {
    "YEAR": 2025,
    "DOY": 65,
    "T2M": 17.45,
    "TS": 17.56,
    "PRECTOTCORR": 23.66,
    "WS2M": 0.83
  },
  {
    "YEAR": 2025,
    "DOY": 66,
    "T2M": 18.26,
    "TS": 18.14,
    "PRECTOTCORR": 9.16,
    "WS2M": 0.68
  },
  {
    "YEAR": 2025,
    "DOY": 67,
    "T2M": 19.38,
    "TS": 19.64,
    "PRECTOTCORR": 2.15,
    "WS2M": 0.94
  },
  {
    "YEAR": 2025,
    "DOY": 68,
    "T2M": 19.34,
    "TS": 19.85,
    "PRECTOTCORR": 2.07,
    "WS2M": 1.0
  },
  {
    "YEAR": 2025,
    "DOY": 69,
    "T2M": 19.81,
    "TS": 20.05,
    "PRECTOTCORR": 2.14,
    "WS2M": 0.91
  },
  {
    "YEAR": 2025,
    "DOY": 70,
    "T2M": 18.54,
    "TS": 18.88,
    "PRECTOTCORR": 25.73,
    "WS2M": 0.83
  },
  {
    "YEAR": 2025,
    "DOY": 71,
    "T2M": 18.33,
    "TS": 18.64,
    "PRECTOTCORR": 13.44,
    "WS2M": 0.68
  },
  {
    "YEAR": 2025,
    "DOY": 72,
    "T2M": 18.69,
    "TS": 19.07,
    "PRECTOTCORR": 6.64,
    "WS2M": 0.84
  },
  {
    "YEAR": 2025,
    "DOY": 73,
    "T2M": 18.52,
    "TS": 18.39,
    "PRECTOTCORR": 3.82,
    "WS2M": 0.73
  },
  {
    "YEAR": 2025,
    "DOY": 74,
    "T2M": 18.77,
    "TS": 18.84,
    "PRECTOTCORR": 5.87,
    "WS2M": 0.81
  },
  {
    "YEAR": 2025,
    "DOY": 75,
    "T2M": 18.81,
    "TS": 18.79,
    "PRECTOTCORR": 19.74,
    "WS2M": 0.59
  },
  {
    "YEAR": 2025,
    "DOY": 76,
    "T2M": 18.44,
    "TS": 18.27,
    "PRECTOTCORR": 27.02,
    "WS2M": 0.64
  },
  {
    "YEAR": 2025,
    "DOY": 77,
    "T2M": 18.61,
    "TS": 18.63,
    "PRECTOTCORR": 18.99,
    "WS2M": 0.71
  },
  {
    "YEAR": 2025,
    "DOY": 78,
    "T2M": 19.59,
    "TS": 19.99,
    "PRECTOTCORR": 10.64,
    "WS2M": 0.82
  },
  {
    "YEAR": 2025,
    "DOY": 79,
    "T2M": 19.82,
    "TS": 19.95,
    "PRECTOTCORR": 7.05,
    "WS2M": 1.52
  },
  {
    "YEAR": 2025,
    "DOY": 80,
    "T2M": 19.73,
    "TS": 19.79,
    "PRECTOTCORR": 4.74,
    "WS2M": 1.17
  },
  {
    "YEAR": 2025,
    "DOY": 81,
    "T2M": 20.52,
    "TS": 20.71,
    "PRECTOTCORR": 0.9,
    "WS2M": 1.78
  },
  {
    "YEAR": 2025,
    "DOY": 82,
    "T2M": 20.01,
    "TS": 20.07,
    "PRECTOTCORR": 6.72,
    "WS2M": 1.69
  },
  {
    "YEAR": 2025,
    "DOY": 83,
    "T2M": 19.88,
    "TS": 19.95,
    "PRECTOTCORR": 1.25,
    "WS2M": 1.26
  },
  {
    "YEAR": 2025,
    "DOY": 84,
    "T2M": 20.0,
    "TS": 20.23,
    "PRECTOTCORR": 0.52,
    "WS2M": 0.98
  },
  {
    "YEAR": 2025,
    "DOY": 85,
    "T2M": 20.12,
    "TS": 20.25,
    "PRECTOTCORR": 0.9,
    "WS2M": 0.91
  },
  {
    "YEAR": 2025,
    "DOY": 86,
    "T2M": 19.74,
    "TS": 20.22,
    "PRECTOTCORR": 3.47,
    "WS2M": 0.86
  },
  {
    "YEAR": 2025,
    "DOY": 87,
    "T2M": 19.86,
    "TS": 20.38,
    "PRECTOTCORR": 3.79,
    "WS2M": 0.85
  },
  {
    "YEAR": 2025,
    "DOY": 88,
    "T2M": 18.74,
    "TS": 18.77,
    "PRECTOTCORR": 7.22,
    "WS2M": 0.68
  },
  {
    "YEAR": 2025,
    "DOY": 89,
    "T2M": 18.86,
    "TS": 18.94,
    "PRECTOTCORR": 4.18,
    "WS2M": 0.71
  },
  {
    "YEAR": 2025,
    "DOY": 90,
    "T2M": 18.13,
    "TS": 18.2,
    "PRECTOTCORR": 4.63,
    "WS2M": 0.65
  },
  {
    "YEAR": 2025,
    "DOY": 91,
    "T2M": 19.15,
    "TS": 19.13,
    "PRECTOTCORR": 7.92,
    "WS2M": 0.96
  },
  {
    "YEAR": 2025,
    "DOY": 92,
    "T2M": 18.59,
    "TS": 18.64,
    "PRECTOTCORR": 8.26,
    "WS2M": 0.89
  },
  {
    "YEAR": 2025,
    "DOY": 93,
    "T2M": 18.97,
    "TS": 19.27,
    "PRECTOTCORR": 17.79,
    "WS2M": 0.91
  },
  {
    "YEAR": 2025,
    "DOY": 94,
    "T2M": 19.13,
    "TS": 19.39,
    "PRECTOTCORR": 6.72,
    "WS2M": 0.7
  },
  {
    "YEAR": 2025,
    "DOY": 95,
    "T2M": 19.21,
    "TS": 19.43,
    "PRECTOTCORR": 4.21,
    "WS2M": 1.0
  },
  {
    "YEAR": 2025,
    "DOY": 96,
    "T2M": 19.08,
    "TS": 19.1,
    "PRECTOTCORR": 10.48,
    "WS2M": 1.17
  },
  {
    "YEAR": 2025,
    "DOY": 97,
    "T2M": 19.17,
    "TS": 19.51,
    "PRECTOTCORR": 26.47,
    "WS2M": 1.0
  },
  {
    "YEAR": 2025,
    "DOY": 98,
    "T2M": 18.7,
    "TS": 18.95,
    "PRECTOTCORR": 22.65,
    "WS2M": 0.76
  },
  {
    "YEAR": 2025,
    "DOY": 99,
    "T2M": 19.22,
    "TS": 19.46,
    "PRECTOTCORR": 6.59,
    "WS2M": 0.72
  },
  {
    "YEAR": 2025,
    "DOY": 100,
    "T2M": 18.41,
    "TS": 18.21,
    "PRECTOTCORR": 12.88,
    "WS2M": 0.39
  },
  {
    "YEAR": 2025,
    "DOY": 101,
    "T2M": 18.52,
    "TS": 18.21,
    "PRECTOTCORR": 7.53,
    "WS2M": 0.59
  },
  {
    "YEAR": 2025,
    "DOY": 102,
    "T2M": 19.83,
    "TS": 19.75,
    "PRECTOTCORR": 0.62,
    "WS2M": 0.75
  },
  {
    "YEAR": 2025,
    "DOY": 103,
    "T2M": 20.35,
    "TS": 20.42,
    "PRECTOTCORR": 1.06,
    "WS2M": 1.11
  },
  {
    "YEAR": 2025,
    "DOY": 104,
    "T2M": 20.1,
    "TS": 19.95,
    "PRECTOTCORR": 2.59,
    "WS2M": 1.22
  },
  {
    "YEAR": 2025,
    "DOY": 105,
    "T2M": 20.02,
    "TS": 19.93,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.44
  },
  {
    "YEAR": 2025,
    "DOY": 106,
    "T2M": 20.03,
    "TS": 20.09,
    "PRECTOTCORR": 3.28,
    "WS2M": 1.06
  },
  {
    "YEAR": 2025,
    "DOY": 107,
    "T2M": 19.99,
    "TS": 19.96,
    "PRECTOTCORR": 0.53,
    "WS2M": 1.02
  },
  {
    "YEAR": 2025,
    "DOY": 108,
    "T2M": 19.88,
    "TS": 20.05,
    "PRECTOTCORR": 0.19,
    "WS2M": 0.91
  },
  {
    "YEAR": 2025,
    "DOY": 109,
    "T2M": 20.06,
    "TS": 20.01,
    "PRECTOTCORR": 16.58,
    "WS2M": 1.64
  },
  {
    "YEAR": 2025,
    "DOY": 110,
    "T2M": 18.93,
    "TS": 18.95,
    "PRECTOTCORR": 1.21,
    "WS2M": 1.2
  },
  {
    "YEAR": 2025,
    "DOY": 111,
    "T2M": 18.89,
    "TS": 19.07,
    "PRECTOTCORR": 148.6,
    "WS2M": 0.94
  },
  {
    "YEAR": 2025,
    "DOY": 112,
    "T2M": 18.94,
    "TS": 19.25,
    "PRECTOTCORR": 66.29,
    "WS2M": 1.11
  },
  {
    "YEAR": 2025,
    "DOY": 113,
    "T2M": 18.42,
    "TS": 18.64,
    "PRECTOTCORR": 11.81,
    "WS2M": 1.26
  },
  {
    "YEAR": 2025,
    "DOY": 114,
    "T2M": 18.79,
    "TS": 19.0,
    "PRECTOTCORR": 12.21,
    "WS2M": 0.71
  },
  {
    "YEAR": 2025,
    "DOY": 115,
    "T2M": 18.97,
    "TS": 19.15,
    "PRECTOTCORR": 21.19,
    "WS2M": 0.98
  },
  {
    "YEAR": 2025,
    "DOY": 116,
    "T2M": 18.43,
    "TS": 18.83,
    "PRECTOTCORR": 17.45,
    "WS2M": 0.85
  },
  {
    "YEAR": 2025,
    "DOY": 117,
    "T2M": 19.08,
    "TS": 19.21,
    "PRECTOTCORR": 16.89,
    "WS2M": 0.64
  },
  {
    "YEAR": 2025,
    "DOY": 118,
    "T2M": 18.77,
    "TS": 18.67,
    "PRECTOTCORR": 5.62,
    "WS2M": 1.08
  },
  {
    "YEAR": 2025,
    "DOY": 119,
    "T2M": 19.13,
    "TS": 19.25,
    "PRECTOTCORR": 11.16,
    "WS2M": 0.8
  },
  {
    "YEAR": 2025,
    "DOY": 120,
    "T2M": 18.91,
    "TS": 18.84,
    "PRECTOTCORR": 7.09,
    "WS2M": 0.65
  },
  {
    "YEAR": 2025,
    "DOY": 121,
    "T2M": 19.37,
    "TS": 19.39,
    "PRECTOTCORR": 8.27,
    "WS2M": 0.91
  },
  {
    "YEAR": 2025,
    "DOY": 122,
    "T2M": 18.22,
    "TS": 18.25,
    "PRECTOTCORR": 16.97,
    "WS2M": 0.96
  },
  {
    "YEAR": 2025,
    "DOY": 123,
    "T2M": 17.49,
    "TS": 17.66,
    "PRECTOTCORR": 5.09,
    "WS2M": 0.97
  },
  {
    "YEAR": 2025,
    "DOY": 124,
    "T2M": 18.27,
    "TS": 18.53,
    "PRECTOTCORR": 24.57,
    "WS2M": 1.06
  },
  {
    "YEAR": 2025,
    "DOY": 125,
    "T2M": 17.73,
    "TS": 17.51,
    "PRECTOTCORR": 23.12,
    "WS2M": 0.82
  },
  {
    "YEAR": 2025,
    "DOY": 126,
    "T2M": 18.29,
    "TS": 18.44,
    "PRECTOTCORR": 15.55,
    "WS2M": 0.83
  },
  {
    "YEAR": 2025,
    "DOY": 127,
    "T2M": 18.19,
    "TS": 18.48,
    "PRECTOTCORR": 8.68,
    "WS2M": 0.81
  },
  {
    "YEAR": 2025,
    "DOY": 128,
    "T2M": 18.55,
    "TS": 18.85,
    "PRECTOTCORR": 20.91,
    "WS2M": 0.85
  },
  {
    "YEAR": 2025,
    "DOY": 129,
    "T2M": 18.45,
    "TS": 18.18,
    "PRECTOTCORR": 13.63,
    "WS2M": 1.21
  },
  {
    "YEAR": 2025,
    "DOY": 130,
    "T2M": 17.98,
    "TS": 17.82,
    "PRECTOTCORR": 1.36,
    "WS2M": 2.63
  },
  {
    "YEAR": 2025,
    "DOY": 131,
    "T2M": 18.26,
    "TS": 18.03,
    "PRECTOTCORR": 1.65,
    "WS2M": 2.19
  },
  {
    "YEAR": 2025,
    "DOY": 132,
    "T2M": 19.06,
    "TS": 19.02,
    "PRECTOTCORR": 3.65,
    "WS2M": 1.76
  },
  {
    "YEAR": 2025,
    "DOY": 133,
    "T2M": 18.37,
    "TS": 18.22,
    "PRECTOTCORR": 2.24,
    "WS2M": 0.9
  },
  {
    "YEAR": 2025,
    "DOY": 134,
    "T2M": 18.96,
    "TS": 19.03,
    "PRECTOTCORR": 5.42,
    "WS2M": 0.92
  },
  {
    "YEAR": 2025,
    "DOY": 135,
    "T2M": 18.26,
    "TS": 18.16,
    "PRECTOTCORR": 5.84,
    "WS2M": 0.69
  },
  {
    "YEAR": 2025,
    "DOY": 136,
    "T2M": 18.62,
    "TS": 18.73,
    "PRECTOTCORR": 22.13,
    "WS2M": 0.8
  },
  {
    "YEAR": 2025,
    "DOY": 137,
    "T2M": 18.46,
    "TS": 18.31,
    "PRECTOTCORR": 8.71,
    "WS2M": 0.53
  },
  {
    "YEAR": 2025,
    "DOY": 138,
    "T2M": 18.78,
    "TS": 19.1,
    "PRECTOTCORR": 1.21,
    "WS2M": 0.79
  },
  {
    "YEAR": 2025,
    "DOY": 139,
    "T2M": 18.57,
    "TS": 18.48,
    "PRECTOTCORR": 11.18,
    "WS2M": 0.48
  },
  {
    "YEAR": 2025,
    "DOY": 140,
    "T2M": 18.75,
    "TS": 18.56,
    "PRECTOTCORR": 13.97,
    "WS2M": 1.13
  },
  {
    "YEAR": 2025,
    "DOY": 141,
    "T2M": 18.71,
    "TS": 18.56,
    "PRECTOTCORR": 10.12,
    "WS2M": 1.49
  },
  {
    "YEAR": 2025,
    "DOY": 142,
    "T2M": 18.44,
    "TS": 18.38,
    "PRECTOTCORR": 12.85,
    "WS2M": 1.22
  },
  {
    "YEAR": 2025,
    "DOY": 143,
    "T2M": 18.83,
    "TS": 18.67,
    "PRECTOTCORR": 2.32,
    "WS2M": 1.66
  },
  {
    "YEAR": 2025,
    "DOY": 144,
    "T2M": 19.49,
    "TS": 19.39,
    "PRECTOTCORR": 1.03,
    "WS2M": 1.81
  },
  {
    "YEAR": 2025,
    "DOY": 145,
    "T2M": 18.78,
    "TS": 18.63,
    "PRECTOTCORR": 3.28,
    "WS2M": 1.38
  },
  {
    "YEAR": 2025,
    "DOY": 146,
    "T2M": 18.72,
    "TS": 18.71,
    "PRECTOTCORR": 3.42,
    "WS2M": 0.83
  },
  {
    "YEAR": 2025,
    "DOY": 147,
    "T2M": 18.95,
    "TS": 19.15,
    "PRECTOTCORR": 1.69,
    "WS2M": 0.88
  },
  {
    "YEAR": 2025,
    "DOY": 148,
    "T2M": 18.96,
    "TS": 18.92,
    "PRECTOTCORR": 0.13,
    "WS2M": 2.19
  },
  {
    "YEAR": 2025,
    "DOY": 149,
    "T2M": 18.64,
    "TS": 18.35,
    "PRECTOTCORR": 2.55,
    "WS2M": 2.13
  },
  {
    "YEAR": 2025,
    "DOY": 150,
    "T2M": 18.89,
    "TS": 18.85,
    "PRECTOTCORR": 7.04,
    "WS2M": 1.32
  },
  {
    "YEAR": 2025,
    "DOY": 151,
    "T2M": 19.04,
    "TS": 18.96,
    "PRECTOTCORR": 5.91,
    "WS2M": 1.01
  },
  {
    "YEAR": 2025,
    "DOY": 152,
    "T2M": 19.26,
    "TS": 19.08,
    "PRECTOTCORR": 2.16,
    "WS2M": 1.23
  },
  {
    "YEAR": 2025,
    "DOY": 153,
    "T2M": 19.22,
    "TS": 18.91,
    "PRECTOTCORR": 48.56,
    "WS2M": 1.32
  },
  {
    "YEAR": 2025,
    "DOY": 154,
    "T2M": 19.16,
    "TS": 19.02,
    "PRECTOTCORR": 6.32,
    "WS2M": 1.4
  },
  {
    "YEAR": 2025,
    "DOY": 155,
    "T2M": 18.27,
    "TS": 18.08,
    "PRECTOTCORR": 4.25,
    "WS2M": 0.97
  },
  {
    "YEAR": 2025,
    "DOY": 156,
    "T2M": 18.68,
    "TS": 18.6,
    "PRECTOTCORR": 3.06,
    "WS2M": 1.39
  },
  {
    "YEAR": 2025,
    "DOY": 157,
    "T2M": 18.42,
    "TS": 18.32,
    "PRECTOTCORR": 11.76,
    "WS2M": 1.26
  },
  {
    "YEAR": 2025,
    "DOY": 158,
    "T2M": 18.38,
    "TS": 18.1,
    "PRECTOTCORR": 0.72,
    "WS2M": 2.11
  },
  {
    "YEAR": 2025,
    "DOY": 159,
    "T2M": 18.81,
    "TS": 18.54,
    "PRECTOTCORR": 11.92,
    "WS2M": 2.11
  },
  {
    "YEAR": 2025,
    "DOY": 160,
    "T2M": 18.78,
    "TS": 18.81,
    "PRECTOTCORR": 11.65,
    "WS2M": 1.65
  },
  {
    "YEAR": 2025,
    "DOY": 161,
    "T2M": 18.49,
    "TS": 18.55,
    "PRECTOTCORR": 3.29,
    "WS2M": 1.21
  },
  {
    "YEAR": 2025,
    "DOY": 162,
    "T2M": 18.28,
    "TS": 18.34,
    "PRECTOTCORR": 3.0,
    "WS2M": 1.17
  },
  {
    "YEAR": 2025,
    "DOY": 163,
    "T2M": 18.58,
    "TS": 18.7,
    "PRECTOTCORR": 7.22,
    "WS2M": 1.01
  },
  {
    "YEAR": 2025,
    "DOY": 164,
    "T2M": 18.44,
    "TS": 18.76,
    "PRECTOTCORR": 3.93,
    "WS2M": 0.68
  },
  {
    "YEAR": 2025,
    "DOY": 165,
    "T2M": 18.61,
    "TS": 18.85,
    "PRECTOTCORR": 13.2,
    "WS2M": 0.75
  },
  {
    "YEAR": 2025,
    "DOY": 166,
    "T2M": 19.13,
    "TS": 19.16,
    "PRECTOTCORR": 3.82,
    "WS2M": 0.87
  },
  {
    "YEAR": 2025,
    "DOY": 167,
    "T2M": 19.35,
    "TS": 19.39,
    "PRECTOTCORR": 1.39,
    "WS2M": 1.29
  },
  {
    "YEAR": 2025,
    "DOY": 168,
    "T2M": 19.07,
    "TS": 18.75,
    "PRECTOTCORR": 4.22,
    "WS2M": 1.98
  },
  {
    "YEAR": 2025,
    "DOY": 169,
    "T2M": 18.33,
    "TS": 17.93,
    "PRECTOTCORR": 37.88,
    "WS2M": 2.39
  },
  {
    "YEAR": 2025,
    "DOY": 170,
    "T2M": 18.2,
    "TS": 17.86,
    "PRECTOTCORR": 11.77,
    "WS2M": 1.5
  },
  {
    "YEAR": 2025,
    "DOY": 171,
    "T2M": 18.16,
    "TS": 17.82,
    "PRECTOTCORR": 0.93,
    "WS2M": 1.41
  },
  {
    "YEAR": 2025,
    "DOY": 172,
    "T2M": 18.08,
    "TS": 18.02,
    "PRECTOTCORR": 1.67,
    "WS2M": 1.21
  },
  {
    "YEAR": 2025,
    "DOY": 173,
    "T2M": 18.56,
    "TS": 18.78,
    "PRECTOTCORR": 4.63,
    "WS2M": 0.72
  },
  {
    "YEAR": 2025,
    "DOY": 174,
    "T2M": 18.54,
    "TS": 18.55,
    "PRECTOTCORR": 12.46,
    "WS2M": 0.79
  },
  {
    "YEAR": 2025,
    "DOY": 175,
    "T2M": 18.8,
    "TS": 18.6,
    "PRECTOTCORR": 7.23,
    "WS2M": 0.99
  },
  {
    "YEAR": 2025,
    "DOY": 176,
    "T2M": 17.84,
    "TS": 17.58,
    "PRECTOTCORR": 0.47,
    "WS2M": 1.57
  },
  {
    "YEAR": 2025,
    "DOY": 177,
    "T2M": 17.99,
    "TS": 17.84,
    "PRECTOTCORR": 1.53,
    "WS2M": 1.95
  },
  {
    "YEAR": 2025,
    "DOY": 178,
    "T2M": 18.5,
    "TS": 18.4,
    "PRECTOTCORR": 3.97,
    "WS2M": 1.53
  },
  {
    "YEAR": 2025,
    "DOY": 179,
    "T2M": 17.88,
    "TS": 17.87,
    "PRECTOTCORR": 8.68,
    "WS2M": 1.32
  },
  {
    "YEAR": 2025,
    "DOY": 180,
    "T2M": 18.08,
    "TS": 18.04,
    "PRECTOTCORR": 2.52,
    "WS2M": 1.2
  },
  {
    "YEAR": 2025,
    "DOY": 181,
    "T2M": 18.32,
    "TS": 18.25,
    "PRECTOTCORR": 21.2,
    "WS2M": 1.68
  },
  {
    "YEAR": 2025,
    "DOY": 182,
    "T2M": 18.72,
    "TS": 18.47,
    "PRECTOTCORR": 5.21,
    "WS2M": 1.78
  },
  {
    "YEAR": 2025,
    "DOY": 183,
    "T2M": 17.93,
    "TS": 17.51,
    "PRECTOTCORR": 2.17,
    "WS2M": 1.42
  },
  {
    "YEAR": 2025,
    "DOY": 184,
    "T2M": 17.48,
    "TS": 17.02,
    "PRECTOTCORR": 1.38,
    "WS2M": 2.23
  },
  {
    "YEAR": 2025,
    "DOY": 185,
    "T2M": 16.77,
    "TS": 16.56,
    "PRECTOTCORR": 0.96,
    "WS2M": 1.26
  },
  {
    "YEAR": 2025,
    "DOY": 186,
    "T2M": 17.33,
    "TS": 17.26,
    "PRECTOTCORR": 0.11,
    "WS2M": 1.46
  },
  {
    "YEAR": 2025,
    "DOY": 187,
    "T2M": 17.86,
    "TS": 17.92,
    "PRECTOTCORR": 0.75,
    "WS2M": 1.15
  },
  {
    "YEAR": 2025,
    "DOY": 188,
    "T2M": 18.44,
    "TS": 18.34,
    "PRECTOTCORR": 0.1,
    "WS2M": 1.36
  },
  {
    "YEAR": 2025,
    "DOY": 189,
    "T2M": 18.28,
    "TS": 17.99,
    "PRECTOTCORR": 2.21,
    "WS2M": 1.57
  },
  {
    "YEAR": 2025,
    "DOY": 190,
    "T2M": 17.47,
    "TS": 17.43,
    "PRECTOTCORR": 8.34,
    "WS2M": 0.81
  },
  {
    "YEAR": 2025,
    "DOY": 191,
    "T2M": 17.96,
    "TS": 17.83,
    "PRECTOTCORR": 7.28,
    "WS2M": 1.18
  },
  {
    "YEAR": 2025,
    "DOY": 192,
    "T2M": 17.71,
    "TS": 17.34,
    "PRECTOTCORR": 7.4,
    "WS2M": 1.36
  },
  {
    "YEAR": 2025,
    "DOY": 193,
    "T2M": 17.82,
    "TS": 17.86,
    "PRECTOTCORR": 2.38,
    "WS2M": 1.62
  },
  {
    "YEAR": 2025,
    "DOY": 194,
    "T2M": 18.06,
    "TS": 18.04,
    "PRECTOTCORR": 3.66,
    "WS2M": 1.5
  },
  {
    "YEAR": 2025,
    "DOY": 195,
    "T2M": 17.43,
    "TS": 17.22,
    "PRECTOTCORR": 3.42,
    "WS2M": 1.21
  },
  {
    "YEAR": 2025,
    "DOY": 196,
    "T2M": 17.8,
    "TS": 17.82,
    "PRECTOTCORR": 0.07,
    "WS2M": 1.31
  },
  {
    "YEAR": 2025,
    "DOY": 197,
    "T2M": 18.5,
    "TS": 18.31,
    "PRECTOTCORR": 0.0,
    "WS2M": 1.08
  },
  {
    "YEAR": 2025,
    "DOY": 198,
    "T2M": 18.65,
    "TS": 18.4,
    "PRECTOTCORR": 0.52,
    "WS2M": 2.32
  },
  {
    "YEAR": 2025,
    "DOY": 199,
    "T2M": 17.9,
    "TS": 17.52,
    "PRECTOTCORR": 2.67,
    "WS2M": 3.0
  },
  {
    "YEAR": 2025,
    "DOY": 200,
    "T2M": 17.84,
    "TS": 17.73,
    "PRECTOTCORR": 1.66,
    "WS2M": 2.08
  },
  {
    "YEAR": 2025,
    "DOY": 201,
    "T2M": 17.94,
    "TS": 17.87,
    "PRECTOTCORR": 0.34,
    "WS2M": 1.2
  },
  {
    "YEAR": 2025,
    "DOY": 202,
    "T2M": 18.23,
    "TS": 18.08,
    "PRECTOTCORR": 0.29,
    "WS2M": 0.81
  },
  {
    "YEAR": 2025,
    "DOY": 203,
    "T2M": 18.29,
    "TS": 18.12,
    "PRECTOTCORR": 1.92,
    "WS2M": 0.71
  },
  {
    "YEAR": 2025,
    "DOY": 204,
    "T2M": 19.22,
    "TS": 18.98,
    "PRECTOTCORR": 0.42,
    "WS2M": 1.53
  },
  {
    "YEAR": 2025,
    "DOY": 205,
    "T2M": 19.96,
    "TS": 19.7,
    "PRECTOTCORR": 2.73,
    "WS2M": 1.48
  },
  {
    "YEAR": 2025,
    "DOY": 206,
    "T2M": 19.08,
    "TS": 18.93,
    "PRECTOTCORR": 11.45,
    "WS2M": 1.02
  },
  {
    "YEAR": 2025,
    "DOY": 207,
    "T2M": 18.6,
    "TS": 18.44,
    "PRECTOTCORR": 3.91,
    "WS2M": 0.86
  },
  {
    "YEAR": 2025,
    "DOY": 208,
    "T2M": 18.64,
    "TS": 18.4,
    "PRECTOTCORR": 5.05,
    "WS2M": 2.07
  },
  {
    "YEAR": 2025,
    "DOY": 209,
    "T2M": 18.14,
    "TS": 17.99,
    "PRECTOTCORR": 1.19,
    "WS2M": 2.06
  },
  {
    "YEAR": 2025,
    "DOY": 210,
    "T2M": 17.5,
    "TS": 17.35,
    "PRECTOTCORR": 3.93,
    "WS2M": 2.34
  },
  {
    "YEAR": 2025,
    "DOY": 211,
    "T2M": 17.63,
    "TS": 17.57,
    "PRECTOTCORR": 0.03,
    "WS2M": 2.17
  },
  {
    "YEAR": 2025,
    "DOY": 212,
    "T2M": 18.11,
    "TS": 18.17,
    "PRECTOTCORR": 4.75,
    "WS2M": 1.27
  },
  {
    "YEAR": 2025,
    "DOY": 213,
    "T2M": 20.0,
    "TS": 19.76,
    "PRECTOTCORR": 6.92,
    "WS2M": 1.26
  },
  {
    "YEAR": 2025,
    "DOY": 214,
    "T2M": 19.26,
    "TS": 18.79,
    "PRECTOTCORR": 13.66,
    "WS2M": 1.54
  },
  {
    "YEAR": 2025,
    "DOY": 215,
    "T2M": 19.13,
    "TS": 18.92,
    "PRECTOTCORR": 11.01,
    "WS2M": 2.04
  },
  {
    "YEAR": 2025,
    "DOY": 216,
    "T2M": 18.52,
    "TS": 18.41,
    "PRECTOTCORR": 0.07,
    "WS2M": 2.43
  },
  {
    "YEAR": 2025,
    "DOY": 217,
    "T2M": 18.23,
    "TS": 18.04,
    "PRECTOTCORR": 0.0,
    "WS2M": 2.18
  },
  {
    "YEAR": 2025,
    "DOY": 218,
    "T2M": 18.38,
    "TS": 18.04,
    "PRECTOTCORR": 11.16,
    "WS2M": 0.98
  },
  {
    "YEAR": 2025,
    "DOY": 219,
    "T2M": 17.75,
    "TS": 17.82,
    "PRECTOTCORR": 6.42,
    "WS2M": 0.76
  },
  {
    "YEAR": 2025,
    "DOY": 220,
    "T2M": 17.52,
    "TS": 17.57,
    "PRECTOTCORR": 23.24,
    "WS2M": 0.75
  },
  {
    "YEAR": 2025,
    "DOY": 221,
    "T2M": 17.36,
    "TS": 17.41,
    "PRECTOTCORR": 12.83,
    "WS2M": 1.01
  },
  {
    "YEAR": 2025,
    "DOY": 222,
    "T2M": 18.3,
    "TS": 18.52,
    "PRECTOTCORR": 1.37,
    "WS2M": 1.26
  },
  {
    "YEAR": 2025,
    "DOY": 223,
    "T2M": 18.56,
    "TS": 18.36,
    "PRECTOTCORR": 5.05,
    "WS2M": 1.44
  },
  {
    "YEAR": 2025,
    "DOY": 224,
    "T2M": 19.07,
    "TS": 18.83,
    "PRECTOTCORR": 1.19,
    "WS2M": 1.02
  },
  {
    "YEAR": 2025,
    "DOY": 225,
    "T2M": 18.7,
    "TS": 18.17,
    "PRECTOTCORR": 1.63,
    "WS2M": 0.79
  },
  {
    "YEAR": 2025,
    "DOY": 226,
    "T2M": 18.2,
    "TS": 18.08,
    "PRECTOTCORR": 9.31,
    "WS2M": 1.24
  },
  {
    "YEAR": 2025,
    "DOY": 227,
    "T2M": 18.26,
    "TS": 18.38,
    "PRECTOTCORR": 1.3,
    "WS2M": 1.21
  },
  {
    "YEAR": 2025,
    "DOY": 228,
    "T2M": 18.2,
    "TS": 18.4,
    "PRECTOTCORR": 1.24,
    "WS2M": 0.66
  },
  {
    "YEAR": 2025,
    "DOY": 229,
    "T2M": 18.2,
    "TS": 18.49,
    "PRECTOTCORR": 2.73,
    "WS2M": 0.82
  },
  {
    "YEAR": 2025,
    "DOY": 230,
    "T2M": 18.95,
    "TS": 18.96,
    "PRECTOTCORR": 1.38,
    "WS2M": 1.32
  },
  {
    "YEAR": 2025,
    "DOY": 231,
    "T2M": 18.99,
    "TS": 18.96,
    "PRECTOTCORR": 0.71,
    "WS2M": 1.1
  },
  {
    "YEAR": 2025,
    "DOY": 232,
    "T2M": 19.52,
    "TS": 19.59,
    "PRECTOTCORR": 0.08,
    "WS2M": 1.15
  },
  {
    "YEAR": 2025,
    "DOY": 233,
    "T2M": 19.2,
    "TS": 19.08,
    "PRECTOTCORR": 2.52,
    "WS2M": 1.12
  },
  {
    "YEAR": 2025,
    "DOY": 234,
    "T2M": 19.51,
    "TS": 19.68,
    "PRECTOTCORR": 6.5,
    "WS2M": 0.87
  },
  {
    "YEAR": 2025,
    "DOY": 235,
    "T2M": 19.31,
    "TS": 19.28,
    "PRECTOTCORR": 0.61,
    "WS2M": 1.43
  },
  {
    "YEAR": 2025,
    "DOY": 236,
    "T2M": 19.13,
    "TS": 19.08,
    "PRECTOTCORR": 3.0,
    "WS2M": 1.8
  },
  {
    "YEAR": 2025,
    "DOY": 237,
    "T2M": 19.19,
    "TS": 18.75,
    "PRECTOTCORR": 1.47,
    "WS2M": 1.53
  },
  {
    "YEAR": 2025,
    "DOY": 238,
    "T2M": 18.49,
    "TS": 18.39,
    "PRECTOTCORR": 2.41,
    "WS2M": 2.4
  },
  {
    "YEAR": 2025,
    "DOY": 239,
    "T2M": 18.31,
    "TS": 18.41,
    "PRECTOTCORR": 2.86,
    "WS2M": 2.19
  },
  {
    "YEAR": 2025,
    "DOY": 240,
    "T2M": 18.22,
    "TS": 18.09,
    "PRECTOTCORR": 0.16,
    "WS2M": 2.88
  },
  {
    "YEAR": 2025,
    "DOY": 241,
    "T2M": 18.61,
    "TS": 18.7,
    "PRECTOTCORR": 5.78,
    "WS2M": 1.73
  },
  {
    "YEAR": 2025,
    "DOY": 242,
    "T2M": 18.96,
    "TS": 19.07,
    "PRECTOTCORR": 4.96,
    "WS2M": 1.11
  },
  {
    "YEAR": 2025,
    "DOY": 243,
    "T2M": 18.87,
    "TS": 18.89,
    "PRECTOTCORR": 1.57,
    "WS2M": 1.39
  },
  {
    "YEAR": 2025,
    "DOY": 244,
    "T2M": 17.09,
    "TS": 17.13,
    "PRECTOTCORR": 14.06,
    "WS2M": 0.57
  },
  {
    "YEAR": 2025,
    "DOY": 245,
    "T2M": 17.43,
    "TS": 17.31,
    "PRECTOTCORR": 4.85,
    "WS2M": 0.6
  },
  {
    "YEAR": 2025,
    "DOY": 246,
    "T2M": 17.16,
    "TS": 16.92,
    "PRECTOTCORR": 4.2,
    "WS2M": 0.71
  },
  {
    "YEAR": 2025,
    "DOY": 247,
    "T2M": 16.62,
    "TS": 16.2,
    "PRECTOTCORR": 3.97,
    "WS2M": 0.58
  },
  {
    "YEAR": 2025,
    "DOY": 248,
    "T2M": 16.91,
    "TS": 16.71,
    "PRECTOTCORR": 7.74,
    "WS2M": 0.49
  },
  {
    "YEAR": 2025,
    "DOY": 249,
    "T2M": 16.45,
    "TS": 16.08,
    "PRECTOTCORR": 5.55,
    "WS2M": 0.5
  },
  {
    "YEAR": 2025,
    "DOY": 250,
    "T2M": 16.82,
    "TS": 16.58,
    "PRECTOTCORR": 9.79,
    "WS2M": 0.51
  },
  {
    "YEAR": 2025,
    "DOY": 251,
    "T2M": 16.87,
    "TS": 16.7,
    "PRECTOTCORR": 4.56,
    "WS2M": 0.62
  },
  {
    "YEAR": 2025,
    "DOY": 252,
    "T2M": 17.05,
    "TS": 16.86,
    "PRECTOTCORR": 2.64,
    "WS2M": 0.77
  },
  {
    "YEAR": 2025,
    "DOY": 253,
    "T2M": 17.13,
    "TS": 16.95,
    "PRECTOTCORR": 3.03,
    "WS2M": 0.83
  },
  {
    "YEAR": 2025,
    "DOY": 254,
    "T2M": 17.25,
    "TS": 17.08,
    "PRECTOTCORR": 4.13,
    "WS2M": 0.8
  },
  {
    "YEAR": 2025,
    "DOY": 255,
    "T2M": 17.03,
    "TS": 16.92,
    "PRECTOTCORR": 5.44,
    "WS2M": 0.69
  },
  {
    "YEAR": 2025,
    "DOY": 256,
    "T2M": 17.28,
    "TS": 16.98,
    "PRECTOTCORR": 2.94,
    "WS2M": 0.75
  },
  {
    "YEAR": 2025,
    "DOY": 257,
    "T2M": 16.98,
    "TS": 16.57,
    "PRECTOTCORR": 2.92,
    "WS2M": 0.83
  },
  {
    "YEAR": 2025,
    "DOY": 258,
    "T2M": 17.27,
    "TS": 16.99,
    "PRECTOTCORR": 2.57,
    "WS2M": 0.76
  },
  {
    "YEAR": 2025,
    "DOY": 259,
    "T2M": 17.38,
    "TS": 17.02,
    "PRECTOTCORR": 3.17,
    "WS2M": 0.57
  },
  {
    "YEAR": 2025,
    "DOY": 260,
    "T2M": 17.62,
    "TS": 17.5,
    "PRECTOTCORR": 7.72,
    "WS2M": 0.37
  },
  {
    "YEAR": 2025,
    "DOY": 261,
    "T2M": 16.57,
    "TS": 16.12,
    "PRECTOTCORR": 15.2,
    "WS2M": 0.27
  },
  {
    "YEAR": 2025,
    "DOY": 262,
    "T2M": 17.54,
    "TS": 17.41,
    "PRECTOTCORR": 7.76,
    "WS2M": 0.36
  },
  {
    "YEAR": 2025,
    "DOY": 263,
    "T2M": 16.97,
    "TS": 16.66,
    "PRECTOTCORR": 2.99,
    "WS2M": 0.54
  },
  {
    "YEAR": 2025,
    "DOY": 264,
    "T2M": 17.7,
    "TS": 17.4,
    "PRECTOTCORR": 3.23,
    "WS2M": 0.45
  },
  {
    "YEAR": 2025,
    "DOY": 265,
    "T2M": 18.31,
    "TS": 18.02,
    "PRECTOTCORR": 5.31,
    "WS2M": 0.35
  },
  {
    "YEAR": 2025,
    "DOY": 266,
    "T2M": 17.93,
    "TS": 17.61,
    "PRECTOTCORR": 4.66,
    "WS2M": 0.75
  },
  {
    "YEAR": 2025,
    "DOY": 267,
    "T2M": 17.32,
    "TS": 17.35,
    "PRECTOTCORR": 7.54,
    "WS2M": 0.73
  },
  {
    "YEAR": 2025,
    "DOY": 268,
    "T2M": 17.5,
    "TS": 17.44,
    "PRECTOTCORR": 2.29,
    "WS2M": 0.75
  },
  {
    "YEAR": 2025,
    "DOY": 269,
    "T2M": 17.04,
    "TS": 16.81,
    "PRECTOTCORR": 5.33,
    "WS2M": 0.69
  },
  {
    "YEAR": 2025,
    "DOY": 270,
    "T2M": 17.05,
    "TS": 16.85,
    "PRECTOTCORR": 4.79,
    "WS2M": 0.46
  },
  {
    "YEAR": 2025,
    "DOY": 271,
    "T2M": 17.59,
    "TS": 17.5,
    "PRECTOTCORR": 4.17,
    "WS2M": 0.46
  },
  {
    "YEAR": 2025,
    "DOY": 272,
    "T2M": 16.54,
    "TS": 16.22,
    "PRECTOTCORR": 10.79,
    "WS2M": 0.41
  },
  {
    "YEAR": 2025,
    "DOY": 273,
    "T2M": 17.25,
    "TS": 16.93,
    "PRECTOTCORR": 9.56,
    "WS2M": 0.47
  },
  {
    "YEAR": 2025,
    "DOY": 274,
    "T2M": 16.92,
    "TS": 16.73,
    "PRECTOTCORR": 4.79,
    "WS2M": 0.54
  }
];

// Add month and day to each data point
weatherData.forEach(day => {
    const date = new Date(day.YEAR, 0);
    date.setDate(day.DOY);
    day.month = date.getMonth() + 1;
    day.day = date.getDate();
});