// Datos extraídos de las salidas guardadas de los notebooks.
// Edita las cifras aquí: las gráficas utilizan el objeto D.
const D = {
  "monthly": [
    {
      "month": "2010-01",
      "revenue": 535229.0,
      "invoices": 959.0,
      "clients": 701.0
    },
    {
      "month": "2010-02",
      "revenue": 499750.0,
      "invoices": 1093.0,
      "clients": 771.0
    },
    {
      "month": "2010-03",
      "revenue": 668577.0,
      "invoices": 1509.0,
      "clients": 1051.0
    },
    {
      "month": "2010-04",
      "revenue": 587754.0,
      "invoices": 1315.0,
      "clients": 939.0
    },
    {
      "month": "2010-05",
      "revenue": 594887.0,
      "invoices": 1365.0,
      "clients": 965.0
    },
    {
      "month": "2010-06",
      "revenue": 631505.0,
      "invoices": 1479.0,
      "clients": 1034.0
    },
    {
      "month": "2010-07",
      "revenue": 583389.0,
      "invoices": 1362.0,
      "clients": 924.0
    },
    {
      "month": "2010-08",
      "revenue": 596579.0,
      "invoices": 1276.0,
      "clients": 910.0
    },
    {
      "month": "2010-09",
      "revenue": 808145.0,
      "invoices": 1659.0,
      "clients": 1136.0
    },
    {
      "month": "2010-10",
      "revenue": 1015139.0,
      "invoices": 2108.0,
      "clients": 1492.0
    },
    {
      "month": "2010-11",
      "revenue": 1161854.0,
      "invoices": 2570.0,
      "clients": 1606.0
    },
    {
      "month": "2011-01",
      "revenue": 564027.0,
      "invoices": 983.0,
      "clients": 739.0
    },
    {
      "month": "2011-02",
      "revenue": 443346.0,
      "invoices": 992.0,
      "clients": 757.0
    },
    {
      "month": "2011-03",
      "revenue": 584563.0,
      "invoices": 1312.0,
      "clients": 973.0
    },
    {
      "month": "2011-04",
      "revenue": 455267.0,
      "invoices": 1139.0,
      "clients": 853.0
    },
    {
      "month": "2011-05",
      "revenue": 660467.0,
      "invoices": 1544.0,
      "clients": 1054.0
    },
    {
      "month": "2011-06",
      "revenue": 654283.0,
      "invoices": 1390.0,
      "clients": 990.0
    },
    {
      "month": "2011-07",
      "revenue": 592567.0,
      "invoices": 1321.0,
      "clients": 946.0
    },
    {
      "month": "2011-08",
      "revenue": 636672.0,
      "invoices": 1267.0,
      "clients": 933.0
    },
    {
      "month": "2011-09",
      "revenue": 940811.0,
      "invoices": 1739.0,
      "clients": 1259.0
    },
    {
      "month": "2011-10",
      "revenue": 1005523.0,
      "invoices": 1903.0,
      "clients": 1361.0
    },
    {
      "month": "2011-11",
      "revenue": 1141771.0,
      "invoices": 2642.0,
      "clients": 1660.0
    }
  ],
  "sensitivity": [
    {
      "scenario": "S1 - 1/1",
      "short": "1/1",
      "history": 1,
      "horizon": 1,
      "prevalence": 0.374,
      "LR": {
        "roc": 0.667759449715243,
        "ap": 0.6055666299640322,
        "lift": 1.6193425202380805
      },
      "RF": {
        "roc": 0.6647460566856744,
        "ap": 0.6082919765265246,
        "lift": 1.6266303550570016
      }
    },
    {
      "scenario": "S2 - 2/1",
      "short": "2/1",
      "history": 2,
      "horizon": 1,
      "prevalence": 0.3444,
      "LR": {
        "roc": 0.6982501012082167,
        "ap": 0.6119013099050064,
        "lift": 1.7765639835257465
      },
      "RF": {
        "roc": 0.699820791657651,
        "ap": 0.6130810970384537,
        "lift": 1.7799893191077785
      }
    },
    {
      "scenario": "S3 - 3/1",
      "short": "3/1",
      "history": 3,
      "horizon": 1,
      "prevalence": 0.3222,
      "LR": {
        "roc": 0.7182307200988739,
        "ap": 0.6073337421051973,
        "lift": 1.8852094186382142
      },
      "RF": {
        "roc": 0.7187065855629738,
        "ap": 0.609586567141512,
        "lift": 1.8922023562647046
      }
    },
    {
      "scenario": "S4 - 2/2",
      "short": "2/2",
      "history": 2,
      "horizon": 2,
      "prevalence": 0.526,
      "LR": {
        "roc": 0.6998656742363185,
        "ap": 0.7477790697014512,
        "lift": 1.4217267882171896
      },
      "RF": {
        "roc": 0.7043416852352281,
        "ap": 0.7501164617642779,
        "lift": 1.4261707918606903
      }
    }
  ],
  "algorithms": [
    {
      "name": "Dummy mayoritario",
      "f1": 0.0,
      "precision": 0.0,
      "recall": 0.0,
      "roc": 0.5,
      "ap": 0.3344
    },
    {
      "name": "Dummy positivo",
      "f1": 0.4975,
      "precision": 0.3344,
      "recall": 1.0,
      "roc": 0.5,
      "ap": 0.3344
    },
    {
      "name": "Baseline frecuencia",
      "f1": 0.5159,
      "precision": 0.4939,
      "recall": 0.5619,
      "roc": 0.6636,
      "ap": 0.5081
    },
    {
      "name": "Regresión logística",
      "f1": 0.4303,
      "precision": 0.6316,
      "recall": 0.3517,
      "roc": 0.6906,
      "ap": 0.5812
    },
    {
      "name": "KNN",
      "f1": 0.4408,
      "precision": 0.6025,
      "recall": 0.3657,
      "roc": 0.6813,
      "ap": 0.5649
    },
    {
      "name": "SVM lineal",
      "f1": 0.4263,
      "precision": 0.6362,
      "recall": 0.3454,
      "roc": 0.6907,
      "ap": 0.5811
    },
    {
      "name": "Árbol de decisión",
      "f1": 0.4503,
      "precision": 0.6049,
      "recall": 0.3819,
      "roc": 0.6796,
      "ap": 0.5599
    },
    {
      "name": "Random Forest",
      "f1": 0.4431,
      "precision": 0.6295,
      "recall": 0.3554,
      "roc": 0.6948,
      "ap": 0.5826
    }
  ],
  "test_metrics": [
    {
      "name": "Regresión logística",
      "accuracy": 0.6015,
      "f1": 0.5859,
      "precision": 0.5087,
      "recall": 0.6907,
      "roc": 0.682,
      "ap": 0.6339
    },
    {
      "name": "Baseline frecuencia",
      "accuracy": 0.6558,
      "f1": 0.5438,
      "precision": 0.5923,
      "recall": 0.5027,
      "roc": 0.6505,
      "ap": 0.5644
    },
    {
      "name": "Dummy mayoritario",
      "accuracy": 0.5918,
      "f1": 0.0,
      "precision": 0.0,
      "recall": 0.0,
      "roc": 0.5,
      "ap": 0.4082
    },
    {
      "name": "Dummy positivo",
      "accuracy": 0.4082,
      "f1": 0.5797,
      "precision": 0.4082,
      "recall": 1.0,
      "roc": 0.5,
      "ap": 0.4082
    }
  ],
  "importance": [
    {
      "name": "DiasCompra",
      "apdrop": 0.2123,
      "sd": 0.0074
    },
    {
      "name": "Gasto",
      "apdrop": 0.1001,
      "sd": 0.0056
    },
    {
      "name": "TicketPromedio",
      "apdrop": 0.0129,
      "sd": 0.0011
    },
    {
      "name": "Recencia",
      "apdrop": 0.0047,
      "sd": 0.0006
    },
    {
      "name": "Frecuencia",
      "apdrop": 0.0034,
      "sd": 0.0016
    },
    {
      "name": "TieneDevolucion",
      "apdrop": 0.0027,
      "sd": 0.0009
    },
    {
      "name": "Unidades",
      "apdrop": 0.0002,
      "sd": 0.0002
    },
    {
      "name": "ProductosDistintos",
      "apdrop": -0.0,
      "sd": 0.0001
    },
    {
      "name": "Trimestre",
      "apdrop": -0.0,
      "sd": 0.0
    }
  ],
  "profiles": [
    {
      "name": "Ocasional",
      "count": 3526,
      "observed": 0.3106,
      "predicted": 0.3372,
      "f1": 0.3783,
      "precision": 0.3633,
      "recall": 0.3945,
      "fp": 757,
      "fn": 663,
      "fpr": 0.3114,
      "fnr": 0.6055
    },
    {
      "name": "Recurrente",
      "count": 1493,
      "observed": 0.5318,
      "predicted": 0.9545,
      "f1": 0.6994,
      "precision": 0.5446,
      "recall": 0.9773,
      "fp": 649,
      "fn": 18,
      "fpr": 0.9285,
      "fnr": 0.0227
    },
    {
      "name": "Frecuente",
      "count": 376,
      "observed": 0.8324,
      "predicted": 1.0,
      "f1": 0.9086,
      "precision": 0.8324,
      "recall": 1.0,
      "fp": 63,
      "fn": 0,
      "fpr": 1.0,
      "fnr": 0.0
    }
  ],
  "quarters": [
    {
      "label": "Q1",
      "n": 5797,
      "rate": 0.3002
    },
    {
      "label": "Q2",
      "n": 4685,
      "rate": 0.3415
    },
    {
      "label": "Q3",
      "n": 4684,
      "rate": 0.3506
    },
    {
      "label": "Q4",
      "n": 6295,
      "rate": 0.3547
    }
  ],
  "monthly_test": [
    {
      "month": "2011-09",
      "name": "Regresión logística",
      "n": 1493,
      "prev": 0.3999,
      "f1": 0.5971,
      "precision": 0.5133,
      "recall": 0.7136,
      "roc": 0.7008,
      "ap": 0.6462
    },
    {
      "month": "2011-09",
      "name": "Baseline frecuencia",
      "n": 1493,
      "prev": 0.3999,
      "f1": 0.5611,
      "precision": 0.5907,
      "recall": 0.5343,
      "roc": 0.6644,
      "ap": 0.571
    },
    {
      "month": "2011-10",
      "name": "Regresión logística",
      "n": 1769,
      "prev": 0.3714,
      "f1": 0.5403,
      "precision": 0.4556,
      "recall": 0.6636,
      "roc": 0.6653,
      "ap": 0.5901
    },
    {
      "month": "2011-10",
      "name": "Baseline frecuencia",
      "n": 1769,
      "prev": 0.3714,
      "f1": 0.512,
      "precision": 0.5396,
      "recall": 0.4871,
      "roc": 0.6392,
      "ap": 0.5216
    },
    {
      "month": "2011-11",
      "name": "Regresión logística",
      "n": 2133,
      "prev": 0.4444,
      "f1": 0.6127,
      "precision": 0.5478,
      "recall": 0.6951,
      "roc": 0.6814,
      "ap": 0.6628
    },
    {
      "month": "2011-11",
      "name": "Baseline frecuencia",
      "n": 2133,
      "prev": 0.4444,
      "f1": 0.5558,
      "precision": 0.6359,
      "recall": 0.4937,
      "roc": 0.6512,
      "ap": 0.5967
    }
  ],
  "calibration_month": [
    {
      "month": "2010-02",
      "split": "Entrenamiento",
      "n": 1320,
      "actual": 30.0,
      "predicted": 30.39
    },
    {
      "month": "2010-03",
      "split": "Entrenamiento",
      "n": 1211,
      "actual": 39.55,
      "predicted": 27.73
    },
    {
      "month": "2010-04",
      "split": "Entrenamiento",
      "n": 1510,
      "actual": 33.97,
      "predicted": 33.74
    },
    {
      "month": "2010-05",
      "split": "Entrenamiento",
      "n": 1614,
      "actual": 32.96,
      "predicted": 34.35
    },
    {
      "month": "2010-06",
      "split": "Entrenamiento",
      "n": 1561,
      "actual": 35.55,
      "predicted": 34.17
    },
    {
      "month": "2010-07",
      "split": "Entrenamiento",
      "n": 1632,
      "actual": 33.64,
      "predicted": 34.45
    },
    {
      "month": "2010-08",
      "split": "Entrenamiento",
      "n": 1568,
      "actual": 33.42,
      "predicted": 35.5
    },
    {
      "month": "2010-09",
      "split": "Entrenamiento",
      "n": 1484,
      "actual": 38.34,
      "predicted": 35.08
    },
    {
      "month": "2010-10",
      "split": "Entrenamiento",
      "n": 1684,
      "actual": 40.02,
      "predicted": 34.23
    },
    {
      "month": "2010-11",
      "split": "Entrenamiento",
      "n": 2168,
      "actual": 41.37,
      "predicted": 34.51
    },
    {
      "month": "2010-12",
      "split": "Entrenamiento",
      "n": 2443,
      "actual": 27.1,
      "predicted": 37.02
    },
    {
      "month": "2011-01",
      "split": "Entrenamiento",
      "n": 1966,
      "actual": 24.82,
      "predicted": 31.79
    },
    {
      "month": "2011-02",
      "split": "Entrenamiento",
      "n": 1300,
      "actual": 29.0,
      "predicted": 29.86
    },
    {
      "month": "2011-04",
      "split": "Validación",
      "n": 1440,
      "actual": 29.24,
      "predicted": 33.26
    },
    {
      "month": "2011-05",
      "split": "Validación",
      "n": 1525,
      "actual": 38.56,
      "predicted": 33.52
    },
    {
      "month": "2011-06",
      "split": "Validación",
      "n": 1541,
      "actual": 35.24,
      "predicted": 34.3
    },
    {
      "month": "2011-07",
      "split": "Validación",
      "n": 1634,
      "actual": 34.03,
      "predicted": 34.77
    },
    {
      "month": "2011-09",
      "split": "Prueba",
      "n": 1493,
      "actual": 39.99,
      "predicted": 34.99
    },
    {
      "month": "2011-10",
      "split": "Prueba",
      "n": 1769,
      "actual": 37.14,
      "predicted": 34.73
    },
    {
      "month": "2011-11",
      "split": "Prueba",
      "n": 2133,
      "actual": 44.44,
      "predicted": 34.84
    }
  ],
  "confusions": [
    {
      "name": "Regresión logística",
      "tp": 1521,
      "fn": 681,
      "fp": 1469,
      "tn": 1724
    },
    {
      "name": "Baseline frecuencia",
      "tp": 1107,
      "fn": 1095,
      "fp": 762,
      "tn": 2431
    }
  ]
};
