// GENERERAD av fetcher/walter_fetch.py – publik marknadsdata, ändra inte här.
window.WALTER_MARKET = {
  "now": {
    "date": "2027-01-02",
    "fetchedAt": "2027-01-02T18:25:34",
    "ready": false,
    "red": 4,
    "mode": null,
    "lamps": [
      {
        "id": "spx",
        "name": "S&P 500",
        "rule": "Under sitt 50-dagarssnitt",
        "status": "red",
        "value": "7 266 (snitt 7 378)",
        "asOf": "2026-12-31"
      },
      {
        "id": "btcTrend",
        "name": "Bitcoin-trend",
        "rule": "Under sitt 200-dagarssnitt",
        "status": "red",
        "value": "$46 939 (snitt $67 839)",
        "asOf": "2027-01-02"
      },
      {
        "id": "btcWeek",
        "name": "Bitcoin, vecka",
        "rule": "Fallit mer än 10 % på 7 dagar",
        "status": "green",
        "value": "−4,8 %",
        "asOf": "2027-01-02"
      },
      {
        "id": "vix",
        "name": "VIX (oro-index)",
        "rule": "Över 20",
        "status": "green",
        "value": "17,69",
        "asOf": "2026-12-31"
      },
      {
        "id": "us10y",
        "name": "10-årig ränta",
        "rule": "Stigit mer än 0,25 %-enheter på en månad",
        "status": "green",
        "value": "5,20 % (+0,15 på en månad)",
        "asOf": "2026-12-31"
      },
      {
        "id": "dxy",
        "name": "Dollarindex",
        "rule": "Över sitt 50-dagarssnitt",
        "status": "red",
        "value": "107,44 (snitt 104,09)",
        "asOf": "2026-12-31"
      },
      {
        "id": "etf",
        "name": "Bitcoin-fonder",
        "rule": "Pengar ut senaste 5 handelsdagarna",
        "status": "green",
        "value": "+$438M på 5 dagar",
        "asOf": "2026-12-31"
      },
      {
        "id": "cpi",
        "name": "Inflation (KPI)",
        "rule": "Högre än väntat",
        "status": null,
        "value": "3,7 % mot 3,6 % – gammal (15 okt)",
        "asOf": "2026-10-15"
      },
      {
        "id": "mvrv",
        "name": "MVRV-Z",
        "rule": "Överhettad värdering (över 3)",
        "status": "green",
        "value": "−0,06 (1 jan)",
        "asOf": "2027-01-01"
      },
      {
        "id": "sopr",
        "name": "SOPR",
        "rule": "Under 1,0 i snitt över 7 dagar",
        "status": "red",
        "value": "0,982 snitt 7 d (26 dec)",
        "asOf": "2026-12-26"
      }
    ],
    "px": {
      "BTC": 497539.31830000004,
      "ETH": 15752.094817378002,
      "GOLD": 37397.86154
    },
    "usdsek": {
      "value": 10.5997,
      "asOf": "2026-12-30",
      "source": "Riksbanken"
    },
    "eursek": {
      "value": 11.2325,
      "asOf": "2026-12-30",
      "source": "Riksbanken"
    },
    "ethBtcAbove30dMa": true,
    "btcLong": false,
    "vix": 17.69,
    "spxBelowMa": true,
    "rules": {
      "strategy": "autopilot",
      "decision": {
        "weekday": "söndag",
        "bandPp": 5
      },
      "parkeraAtRed": 7,
      "wakeAtRed": 5,
      "modes": {
        "buyAtRed": 2,
        "buyLittleAtRed": 4,
        "littleShare": 0.5
      },
      "paper": {
        "minTradePct": 2
      },
      "maxInvested": 0.75,
      "minCash": 0.25,
      "caps": {
        "BTC": 0.35,
        "ETH": 0.2,
        "GOLD": 0.2
      },
      "unlock": {
        "early": {
          "days": 15,
          "gainPct": 20,
          "maxDd": 8,
          "minGreen": 7
        },
        "normal": {
          "days": 30,
          "gainPct": 10,
          "maxDd": 12
        }
      },
      "ethMaxRed": 4,
      "gold": {
        "vixAbove": 20,
        "spxBelowMa": true,
        "allowedWhenParked": true
      },
      "withdrawalFees": {
        "takerPct": 0.4,
        "slippagePct": 0.2,
        "sepaEur": 1,
        "fxPct": 1
      },
      "lampThresholds": {
        "spxMaDays": 50,
        "btcMaDays": 200,
        "btcWeekDropPct": -10,
        "vixAbove": 20,
        "us10yRisePp": 0.25,
        "dxyMaDays": 50,
        "etfDays": 5,
        "mvrvZ": 3,
        "soprAvgDays": 7,
        "sopr": 1
      },
      "lampMaxAgeDays": {
        "default": 4,
        "etf": 6,
        "mvrv": 10,
        "sopr": 10,
        "cpi": 35
      }
    },
    "levels": {
      "1": {
        "asset": "BTC",
        "name": "Bitcoin"
      },
      "2": {
        "asset": "ETH",
        "name": "Ethereum"
      },
      "3": {
        "asset": "GULD",
        "name": "Guld",
        "gainPct": 50,
        "maxDd": 12
      }
    },
    "version": "1.13"
  },
  "log": [
    {
      "date": "2026-10-23",
      "ready": true,
      "red": 3,
      "px": {
        "BTC": 809052.8776,
        "ETH": 23883.240946752,
        "GOLD": 39825.736296
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.45,
      "spxBelowMa": true
    },
    {
      "date": "2026-10-24",
      "ready": true,
      "red": 3,
      "px": {
        "BTC": 798869.6072,
        "ETH": 23007.44468736,
        "GOLD": 39756.52188
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.45,
      "spxBelowMa": true
    },
    {
      "date": "2026-10-25",
      "ready": true,
      "red": 3,
      "px": {
        "BTC": 799346.948,
        "ETH": 23165.074553039994,
        "GOLD": 39870.785334
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.45,
      "spxBelowMa": true
    },
    {
      "date": "2026-10-26",
      "ready": true,
      "red": 3,
      "px": {
        "BTC": 795976.1658,
        "ETH": 22932.073336698,
        "GOLD": 40056.464393999995
      },
      "ethBtcAbove30dMa": false,
      "vix": 18.39,
      "spxBelowMa": true
    },
    {
      "date": "2026-10-27",
      "ready": true,
      "red": 3,
      "px": {
        "BTC": 804095.7927999999,
        "ETH": 23608.252476608002,
        "GOLD": 40358.909408
      },
      "ethBtcAbove30dMa": false,
      "vix": 17.52,
      "spxBelowMa": false
    },
    {
      "date": "2026-10-28",
      "ready": true,
      "red": 2,
      "px": {
        "BTC": 805775.1812,
        "ETH": 23496.404283791995,
        "GOLD": 40349.932788
      },
      "ethBtcAbove30dMa": false,
      "vix": 16.91,
      "spxBelowMa": false
    },
    {
      "date": "2026-10-29",
      "ready": true,
      "red": 3,
      "px": {
        "BTC": 786089.7234,
        "ETH": 22136.286610944,
        "GOLD": 39702.264845
      },
      "ethBtcAbove30dMa": false,
      "vix": 17.2,
      "spxBelowMa": false
    },
    {
      "date": "2026-10-30",
      "ready": true,
      "red": 3,
      "px": {
        "BTC": 754433.8351,
        "ETH": 21712.605774178002,
        "GOLD": 38226.960101
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.42,
      "spxBelowMa": true
    },
    {
      "date": "2026-10-31",
      "ready": true,
      "red": 4,
      "px": {
        "BTC": 760653.883,
        "ETH": 22203.486844770003,
        "GOLD": 38282.675222
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.42,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-01",
      "ready": true,
      "red": 5,
      "px": {
        "BTC": 764938.1498,
        "ETH": 22359.142118654,
        "GOLD": 38257.421631
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.42,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-02",
      "ready": true,
      "red": 5,
      "px": {
        "BTC": 749282.2196000001,
        "ETH": 21579.32792448,
        "GOLD": 38500.6867
      },
      "ethBtcAbove30dMa": false,
      "vix": 21.15,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-03",
      "ready": true,
      "red": 5,
      "px": {
        "BTC": 762873.048,
        "ETH": 22825.161596159996,
        "GOLD": 38497.30605
      },
      "ethBtcAbove30dMa": true,
      "vix": 20.83,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-04",
      "ready": true,
      "red": 4,
      "px": {
        "BTC": 780393.5819999999,
        "ETH": 24363.88763004,
        "GOLD": 39487.39524
      },
      "ethBtcAbove30dMa": true,
      "vix": 16.61,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-05",
      "ready": true,
      "red": 5,
      "px": {
        "BTC": 740287.7838,
        "ETH": 20505.97161126,
        "GOLD": 39922.575246
      },
      "ethBtcAbove30dMa": false,
      "vix": 28.18,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-06",
      "ready": true,
      "red": 6,
      "px": {
        "BTC": 747397.591,
        "ETH": 21898.7494163,
        "GOLD": 39999.52769
      },
      "ethBtcAbove30dMa": false,
      "vix": 25.64,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-07",
      "ready": true,
      "red": 6,
      "px": {
        "BTC": 746113.7760000001,
        "ETH": 21883.51705008,
        "GOLD": 40112.997185
      },
      "ethBtcAbove30dMa": false,
      "vix": 25.64,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-08",
      "ready": true,
      "red": 6,
      "px": {
        "BTC": 747032.1975,
        "ETH": 21932.8653186,
        "GOLD": 40000.712750000006
      },
      "ethBtcAbove30dMa": false,
      "vix": 25.64,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-09",
      "ready": true,
      "red": 5,
      "px": {
        "BTC": 734648.544,
        "ETH": 20893.40459136,
        "GOLD": 40456.410879999996
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.92,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-10",
      "ready": true,
      "red": 5,
      "px": {
        "BTC": 723987.6548,
        "ETH": 19801.06235878,
        "GOLD": 39383.564108
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.46,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-11",
      "ready": true,
      "red": 5,
      "px": {
        "BTC": 738739.7093999999,
        "ETH": 20751.198437045998,
        "GOLD": 39543.460818
      },
      "ethBtcAbove30dMa": false,
      "vix": 17.49,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-12",
      "ready": true,
      "red": 6,
      "px": {
        "BTC": 713997.1211999999,
        "ETH": 19470.701495123998,
        "GOLD": 38651.806908
      },
      "ethBtcAbove30dMa": false,
      "vix": 18.7,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-13",
      "ready": true,
      "red": 7,
      "px": {
        "BTC": 684127.1642,
        "ETH": 18423.544531906,
        "GOLD": 38888.444884000004
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.3,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-14",
      "ready": true,
      "red": 7,
      "px": {
        "BTC": 648197.6992,
        "ETH": 16904.995995136,
        "GOLD": 37936.891948
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.3,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-15",
      "ready": true,
      "red": 7,
      "px": {
        "BTC": 652730.3394,
        "ETH": 18485.323211808,
        "GOLD": 38624.627134
      },
      "ethBtcAbove30dMa": false,
      "vix": 19.3,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-16",
      "ready": true,
      "red": 8,
      "px": {
        "BTC": 657557.786,
        "ETH": 18411.618007999998,
        "GOLD": 38733.111175
      },
      "ethBtcAbove30dMa": false,
      "vix": 22.91,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-17",
      "ready": true,
      "red": 8,
      "px": {
        "BTC": 649796.3472,
        "ETH": 18077.334379104,
        "GOLD": 38826.221434
      },
      "ethBtcAbove30dMa": false,
      "vix": 25.46,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-18",
      "ready": true,
      "red": 8,
      "px": {
        "BTC": 633197.07,
        "ETH": 17210.2963626,
        "GOLD": 37761.20128
      },
      "ethBtcAbove30dMa": false,
      "vix": 24.56,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-19",
      "ready": true,
      "red": 8,
      "px": {
        "BTC": 624056.858,
        "ETH": 17192.7664379,
        "GOLD": 36642.77953
      },
      "ethBtcAbove30dMa": false,
      "vix": 28.44,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-20",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 601916.8925000001,
        "ETH": 15740.126738875,
        "GOLD": 35902.495475
      },
      "ethBtcAbove30dMa": false,
      "vix": 35.89,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-21",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 615343.3825000001,
        "ETH": 17629.587908625,
        "GOLD": 36219.589175
      },
      "ethBtcAbove30dMa": false,
      "vix": 35.89,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-22",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 618771.4225,
        "ETH": 17641.173255475,
        "GOLD": 36156.63975
      },
      "ethBtcAbove30dMa": false,
      "vix": 35.89,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-23",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 631742.2584,
        "ETH": 18017.289209568,
        "GOLD": 37431.571187999994
      },
      "ethBtcAbove30dMa": false,
      "vix": 27.35,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-24",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 614240.8236,
        "ETH": 16885.480240764,
        "GOLD": 36319.245579
      },
      "ethBtcAbove30dMa": false,
      "vix": 26.3,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-25",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 611367.365,
        "ETH": 17130.5135673,
        "GOLD": 36055.525499999996
      },
      "ethBtcAbove30dMa": false,
      "vix": 30.35,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-26",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 617388.5405,
        "ETH": 17317.748561024997,
        "GOLD": 36366.058075
      },
      "ethBtcAbove30dMa": false,
      "vix": 26.8,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-27",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 610227.1896,
        "ETH": 16701.918179352,
        "GOLD": 37306.55061
      },
      "ethBtcAbove30dMa": false,
      "vix": 23.81,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-28",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 605838.9057,
        "ETH": 16630.277961465003,
        "GOLD": 37269.418977
      },
      "ethBtcAbove30dMa": false,
      "vix": 23.81,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-29",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 613295.9196,
        "ETH": 17110.956156840002,
        "GOLD": 37413.546996000005
      },
      "ethBtcAbove30dMa": false,
      "vix": 23.81,
      "spxBelowMa": true
    },
    {
      "date": "2026-11-30",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 598213.9163,
        "ETH": 16169.722157589,
        "GOLD": 37300.706442999995
      },
      "ethBtcAbove30dMa": false,
      "vix": 22.02,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-01",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 630412.9832,
        "ETH": 18099.156747672,
        "GOLD": 37590.013460999995
      },
      "ethBtcAbove30dMa": true,
      "vix": 21.18,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-02",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 615514.7624,
        "ETH": 17185.172166208,
        "GOLD": 37539.86392
      },
      "ethBtcAbove30dMa": false,
      "vix": 18.98,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-03",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 543628.8891,
        "ETH": 14917.176716903998,
        "GOLD": 38626.912368
      },
      "ethBtcAbove30dMa": false,
      "vix": 18.58,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-04",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 499558.4594,
        "ETH": 14147.495570208,
        "GOLD": 39201.638707
      },
      "ethBtcAbove30dMa": true,
      "vix": 21.67,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-05",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 450416.10459999996,
        "ETH": 13179.175220596,
        "GOLD": 38998.265922
      },
      "ethBtcAbove30dMa": true,
      "vix": 21.67,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-06",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 484079.24179999996,
        "ETH": 16265.062524479998,
        "GOLD": 39185.098414
      },
      "ethBtcAbove30dMa": true,
      "vix": 21.67,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-07",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 492383.16719999997,
        "ETH": 15465.755281751997,
        "GOLD": 38755.486727999996
      },
      "ethBtcAbove30dMa": true,
      "vix": 23.57,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-08",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 491881.5,
        "ETH": 14904.00945,
        "GOLD": 38789.982198
      },
      "ethBtcAbove30dMa": true,
      "vix": 21.66,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-09",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 518354.0432,
        "ETH": 16509.576275920004,
        "GOLD": 39355.722272
      },
      "ethBtcAbove30dMa": true,
      "vix": 20.73,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-10",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 492029.278,
        "ETH": 14259.008476439998,
        "GOLD": 38138.60481
      },
      "ethBtcAbove30dMa": true,
      "vix": 26.23,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-11",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 484685.8524,
        "ETH": 14865.315093108,
        "GOLD": 38539.707264000004
      },
      "ethBtcAbove30dMa": true,
      "vix": 23.98,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-12",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 500530.0284,
        "ETH": 15641.5633875,
        "GOLD": 38655.202968
      },
      "ethBtcAbove30dMa": true,
      "vix": 23.25,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-13",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 498195.0972,
        "ETH": 15394.228503479999,
        "GOLD": 38592.764406
      },
      "ethBtcAbove30dMa": true,
      "vix": 23.25,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-14",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 489314.0196,
        "ETH": 15056.192383092,
        "GOLD": 38269.835082
      },
      "ethBtcAbove30dMa": true,
      "vix": 22.86,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-15",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 472962.8124,
        "ETH": 14245.639909488002,
        "GOLD": 38867.967424
      },
      "ethBtcAbove30dMa": true,
      "vix": 24.56,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-16",
      "ready": false,
      "red": 7,
      "px": {
        "BTC": 469301.28959999996,
        "ETH": 14407.549590719998,
        "GOLD": 38652.27744
      },
      "ethBtcAbove30dMa": true,
      "vix": 23.77,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-17",
      "ready": false,
      "red": 6,
      "px": {
        "BTC": 487013.0958,
        "ETH": 16504.873816662002,
        "GOLD": 38956.285269
      },
      "ethBtcAbove30dMa": true,
      "vix": 20.13,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-18",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 480211.78130000003,
        "ETH": 16043.875613233004,
        "GOLD": 38268.948268
      },
      "ethBtcAbove30dMa": true,
      "vix": 17.53,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-19",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 497066.6804,
        "ETH": 16959.915135248,
        "GOLD": 38297.408698
      },
      "ethBtcAbove30dMa": true,
      "vix": 17.39,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-20",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 483953.8008,
        "ETH": 15665.584531896002,
        "GOLD": 38265.258953000004
      },
      "ethBtcAbove30dMa": true,
      "vix": 17.39,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-21",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 469933.98209999996,
        "ETH": 14901.606572391,
        "GOLD": 37726.437474
      },
      "ethBtcAbove30dMa": true,
      "vix": 16.87,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-22",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 512499.075,
        "ETH": 17809.34285625,
        "GOLD": 37783.63237
      },
      "ethBtcAbove30dMa": true,
      "vix": 17.35,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-23",
      "ready": false,
      "red": 5,
      "px": {
        "BTC": 494642.95399999997,
        "ETH": 15670.28878272,
        "GOLD": 37820.635707
      },
      "ethBtcAbove30dMa": true,
      "vix": 15.68,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-24",
      "ready": false,
      "red": 4,
      "px": {
        "BTC": 519238.45999999996,
        "ETH": 17295.833102599998,
        "GOLD": 37957.487625
      },
      "ethBtcAbove30dMa": true,
      "vix": 14.82,
      "spxBelowMa": false
    },
    {
      "date": "2026-12-25",
      "ready": false,
      "red": 3,
      "px": {
        "BTC": 524535.9536,
        "ETH": 16973.983458496,
        "GOLD": 37980.611605
      },
      "ethBtcAbove30dMa": true,
      "vix": 14.82,
      "spxBelowMa": false
    },
    {
      "date": "2026-12-26",
      "ready": false,
      "red": 3,
      "px": {
        "BTC": 519427.65619999997,
        "ETH": 16450.273871854,
        "GOLD": 37979.665624
      },
      "ethBtcAbove30dMa": true,
      "vix": 14.82,
      "spxBelowMa": false
    },
    {
      "date": "2026-12-27",
      "ready": false,
      "red": 3,
      "px": {
        "BTC": 522055.38119999995,
        "ETH": 16815.403828452,
        "GOLD": 38025.177821
      },
      "ethBtcAbove30dMa": true,
      "vix": 14.82,
      "spxBelowMa": false
    },
    {
      "date": "2026-12-28",
      "ready": false,
      "red": 3,
      "px": {
        "BTC": 511004.1628,
        "ETH": 16019.980503780003,
        "GOLD": 37528.06828
      },
      "ethBtcAbove30dMa": true,
      "vix": 15.91,
      "spxBelowMa": false
    },
    {
      "date": "2026-12-29",
      "ready": false,
      "red": 4,
      "px": {
        "BTC": 503884.80120000005,
        "ETH": 15751.438885512001,
        "GOLD": 37158.210276000005
      },
      "ethBtcAbove30dMa": true,
      "vix": 15.73,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-30",
      "ready": false,
      "red": 4,
      "px": {
        "BTC": 513237.47400000005,
        "ETH": 16700.747403960002,
        "GOLD": 37192.545351
      },
      "ethBtcAbove30dMa": true,
      "vix": 16.75,
      "spxBelowMa": true
    },
    {
      "date": "2026-12-31",
      "ready": false,
      "red": 4,
      "px": {
        "BTC": 523042.1965,
        "ETH": 16617.050582805,
        "GOLD": 37668.259887
      },
      "ethBtcAbove30dMa": true,
      "vix": 18.41,
      "spxBelowMa": true
    },
    {
      "date": "2027-01-01",
      "ready": false,
      "red": 4,
      "px": {
        "BTC": 519724.4904,
        "ETH": 16969.00461156,
        "GOLD": 37658.508163
      },
      "ethBtcAbove30dMa": true,
      "vix": 17.69,
      "spxBelowMa": true
    },
    {
      "date": "2027-01-02",
      "ready": false,
      "red": 4,
      "px": {
        "BTC": 497539.31830000004,
        "ETH": 15752.094817378002,
        "GOLD": 37397.86154
      },
      "ethBtcAbove30dMa": true,
      "vix": 17.69,
      "spxBelowMa": true
    }
  ]
};
