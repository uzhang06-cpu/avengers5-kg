"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/Main.tsx
var Main_exports = {};
__export(Main_exports, {
  BEAT_INT: () => BEAT_INT,
  BGM_SOURCE_START_F: () => BGM_SOURCE_START_F,
  BGM_START: () => BGM_START,
  BGM_VOLUME: () => BGM_VOLUME,
  CAPTIONS: () => CAPTIONS,
  CaptionUnit: () => CaptionUnit,
  FPS: () => FPS,
  Main: () => Main,
  OUTPUT_AUDIO_OFFSET_F: () => OUTPUT_AUDIO_OFFSET_F,
  SFX: () => SFX,
  SHOTS: () => SHOTS,
  SOURCE_BEAT0: () => SOURCE_BEAT0,
  SOURCE_PEAK_LAG_F: () => SOURCE_PEAK_LAG_F,
  TITLE_CARDS: () => TITLE_CARDS,
  TitleCardUnit: () => TitleCardUnit,
  beatF: () => beatF,
  bgmVolume: () => bgmVolume,
  parseCaption: () => parseCaption,
  sfxFrom: () => sfxFrom
});
module.exports = __toCommonJS(Main_exports);
var import_remotion12 = require("remotion");

// src/layout.json
var layout_default = {
  viewport: {
    width: 1920,
    height: 1080
  },
  pageH: 1080,
  dsf: 2,
  url: "file://...",
  default: {
    boxes: {
      brand: {
        x: 170,
        y: 18,
        w: 265.97,
        h: 54
      },
      searchPill: {
        x: 662.55,
        y: 21,
        w: 500,
        h: 48
      },
      searchInput: {
        x: 705.55,
        y: 22,
        w: 413.55,
        h: 46
      },
      searchClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchKbd: {
        x: 1128.09,
        y: 34.75,
        w: 22.45,
        h: 20.5
      },
      stats: {
        x: 1603.7,
        y: 25,
        w: 146.3,
        h: 40
      },
      filterRail: {
        x: 677.67,
        y: 82,
        w: 564.64,
        h: 46
      },
      filterMore: {
        x: 683.67,
        y: 88,
        w: 99.5,
        h: 34
      },
      controls: {
        x: 1699,
        y: 1004,
        w: 201,
        h: 56
      },
      hint: {
        x: 667.38,
        y: 1028.81,
        w: 585.25,
        h: 39.19
      },
      dataNote: {
        x: 24,
        y: 1027.47,
        w: 380,
        h: 32.53
      },
      drawer: {
        x: 1942,
        y: 18,
        w: 432,
        h: 1044
      },
      filterPanel: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterDone: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterResult: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchResults: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchItem0: null,
      drawerScroll: {
        x: 1943,
        y: 19,
        w: 430,
        h: 1042
      },
      dHero: null,
      dBadges: null,
      dFacts: null,
      dActor: null,
      dQuote: null,
      dCard: null,
      edgeTitle: null,
      edgePeople: null,
      edgeDetail: null
    },
    nodes: {
      steve: {
        shortName: "\u7F8E\u56FD\u961F\u957F",
        cx: 344.5,
        cy: 259,
        r: 38.4,
        haloR: 76.6,
        labelBox: {
          x: 309.5,
          y: 308.9,
          w: 69.9,
          h: 22
        },
        faction: "founders",
        color: "#F59E0B"
      },
      peggy: {
        shortName: "\u4F69\u59EC\xB7\u5361\u7279",
        cx: 458.8,
        cy: 201.5,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 423.1,
          y: 243.3,
          w: 71,
          h: 21
        },
        faction: "shield",
        color: "#94A3B8"
      },
      thor: {
        shortName: "\u96F7\u795E",
        cx: 558.9,
        cy: 290,
        r: 38.4,
        haloR: 76.6,
        labelBox: {
          x: 541.9,
          y: 339.9,
          w: 34,
          h: 22
        },
        faction: "founders",
        color: "#F59E0B"
      },
      tony: {
        shortName: "\u94A2\u94C1\u4FA0",
        cx: 361.4,
        cy: 391,
        r: 35.8,
        haloR: 73.1,
        labelBox: {
          x: 335.9,
          y: 438,
          w: 50.6,
          h: 21
        },
        faction: "founders",
        color: "#F59E0B"
      },
      hulk: {
        shortName: "\u6D69\u514B",
        cx: 518.1,
        cy: 418.1,
        r: 37.1,
        haloR: 75.8,
        labelBox: {
          x: 500.8,
          y: 466.4,
          w: 33.6,
          h: 21
        },
        faction: "founders",
        color: "#F59E0B"
      },
      sam: {
        shortName: "\u730E\u9E70",
        cx: 413,
        cy: 703.2,
        r: 37.1,
        haloR: 74.1,
        labelBox: {
          x: 395,
          y: 751.8,
          w: 35,
          h: 22
        },
        faction: "avengers",
        color: "#34D399"
      },
      bucky: {
        shortName: "\u51AC\u5175",
        cx: 534.3,
        cy: 655,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 517,
          y: 700.7,
          w: 33.6,
          h: 21
        },
        faction: "newavengers",
        color: "#A3E635"
      },
      yelena: {
        shortName: "\u4E8C\u4EE3\u9ED1\u5BE1\u5987",
        cx: 676.2,
        cy: 644.7,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 635.4,
          y: 690.5,
          w: 81.6,
          h: 21
        },
        faction: "newavengers",
        color: "#A3E635"
      },
      scott: {
        shortName: "\u8681\u4EBA",
        cx: 320.1,
        cy: 803.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 302.8,
          y: 846.4,
          w: 34.3,
          h: 21
        },
        faction: "avengers",
        color: "#34D399"
      },
      shang: {
        shortName: "\u5C1A\u6C14",
        cx: 501.8,
        cy: 797.2,
        r: 33.3,
        haloR: 67.8,
        labelBox: {
          x: 485.5,
          y: 841.6,
          w: 33.3,
          h: 21
        },
        faction: "avengers",
        color: "#34D399"
      },
      shuri: {
        shortName: "\u9ED1\u8C79",
        cx: 624.3,
        cy: 769.9,
        r: 33.3,
        haloR: 67.8,
        labelBox: {
          x: 608,
          y: 814.3,
          w: 32.6,
          h: 21
        },
        faction: "wakanda",
        color: "#8B5CF6"
      },
      mbaku: {
        shortName: "\u59C6\u5DF4\u5E93",
        cx: 768.2,
        cy: 829.3,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 742.7,
          y: 872.4,
          w: 50,
          h: 21
        },
        faction: "wakanda",
        color: "#8B5CF6"
      },
      sentry: {
        shortName: "\u54E8\u5175",
        cx: 565.4,
        cy: 908.2,
        r: 35.8,
        haloR: 73.1,
        labelBox: {
          x: 549.1,
          y: 955.2,
          w: 32.6,
          h: 21
        },
        faction: "newavengers",
        color: "#A3E635"
      },
      strange: {
        shortName: "\u5947\u5F02\u535A\u58EB",
        cx: 244.7,
        cy: 449.6,
        r: 35.8,
        haloR: 71.5,
        labelBox: {
          x: 210.7,
          y: 496.9,
          w: 67.9,
          h: 22
        },
        faction: "mystic",
        color: "#D946EF"
      },
      wanda: {
        shortName: "\u7EEF\u7EA2\u5973\u5DEB",
        cx: 300,
        cy: 567.9,
        r: 35.8,
        haloR: 71.5,
        labelBox: {
          x: 265,
          y: 615.2,
          w: 69.9,
          h: 22
        },
        faction: "mystic",
        color: "#D946EF"
      },
      loki: {
        shortName: "\u6D1B\u57FA",
        cx: 857.1,
        cy: 204.3,
        r: 38.4,
        haloR: 76.6,
        labelBox: {
          x: 839.1,
          y: 254.1,
          w: 36,
          h: 22
        },
        faction: "multiverse",
        color: "#06B6D4"
      },
      mobius: {
        shortName: "\u83AB\u6BD4\u4E4C\u65AF",
        cx: 1046,
        cy: 245.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1013.3,
          y: 286.9,
          w: 66,
          h: 21
        },
        faction: "multiverse",
        color: "#06B6D4"
      },
      quill: {
        shortName: "\u661F\u7235",
        cx: 1448.5,
        cy: 246.6,
        r: 34.6,
        haloR: 69,
        labelBox: {
          x: 1430.6,
          y: 292.6,
          w: 35,
          h: 22
        },
        faction: "cosmic",
        color: "#F472B6"
      },
      gamora: {
        shortName: "\u5361\u9B54\u62C9",
        cx: 1610,
        cy: 196.9,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1585.5,
          y: 240,
          w: 49.6,
          h: 21
        },
        faction: "cosmic",
        color: "#F472B6"
      },
      rocket: {
        shortName: "\u706B\u7BAD\u6D63\u718A",
        cx: 1675.2,
        cy: 299.5,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1642.6,
          y: 341.4,
          w: 65.3,
          h: 21
        },
        faction: "cosmic",
        color: "#F472B6"
      },
      nebula: {
        shortName: "\u661F\u4E91",
        cx: 1574.4,
        cy: 365.2,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1557.1,
          y: 407.1,
          w: 33.6,
          h: 21
        },
        faction: "cosmic",
        color: "#F472B6"
      },
      carol: {
        shortName: "\u60CA\u5947\u961F\u957F",
        cx: 1355.1,
        cy: 375.9,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1321.4,
          y: 421.6,
          w: 67,
          h: 21
        },
        faction: "cosmic",
        color: "#F472B6"
      },
      reed: {
        shortName: "\u795E\u5947\u5148\u751F",
        cx: 1400.3,
        cy: 625.5,
        r: 38.4,
        haloR: 76.6,
        labelBox: {
          x: 1365.4,
          y: 675.3,
          w: 68.9,
          h: 22
        },
        faction: "f4",
        color: "#38BDF8"
      },
      sue: {
        shortName: "\u9690\u5F62\u5973",
        cx: 1548.7,
        cy: 617.7,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1524.3,
          y: 663.4,
          w: 49,
          h: 21
        },
        faction: "f4",
        color: "#38BDF8"
      },
      johnny: {
        shortName: "\u9739\u96F3\u706B",
        cx: 1678,
        cy: 666.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1652.5,
          y: 709.4,
          w: 50,
          h: 21
        },
        faction: "f4",
        color: "#38BDF8"
      },
      ben: {
        shortName: "\u77F3\u5934\u4EBA",
        cx: 1592.7,
        cy: 754.6,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1568.2,
          y: 797.7,
          w: 49.6,
          h: 21
        },
        faction: "f4",
        color: "#38BDF8"
      },
      xavier: {
        shortName: "X\u6559\u6388",
        cx: 1210.8,
        cy: 845.2,
        r: 37.1,
        haloR: 74.1,
        labelBox: {
          x: 1187.1,
          y: 893.8,
          w: 47.3,
          h: 22
        },
        faction: "xmen",
        color: "#3B82F6"
      },
      magneto: {
        shortName: "\u4E07\u78C1\u738B",
        cx: 1122.4,
        cy: 745.7,
        r: 37.1,
        haloR: 74.1,
        labelBox: {
          x: 1095.9,
          y: 794.2,
          w: 51.9,
          h: 22
        },
        faction: "xmen",
        color: "#3B82F6"
      },
      cyclops: {
        shortName: "\u956D\u5C04\u773C",
        cx: 1306.5,
        cy: 752.7,
        r: 37.1,
        haloR: 74.1,
        labelBox: {
          x: 1280,
          y: 801.2,
          w: 52.9,
          h: 22
        },
        faction: "xmen",
        color: "#3B82F6"
      },
      mystique: {
        shortName: "\u9B54\u5F62\u5973",
        cx: 1328.4,
        cy: 892.4,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1302.9,
          y: 934.3,
          w: 50,
          h: 21
        },
        faction: "xmen",
        color: "#3B82F6"
      },
      nightcrawler: {
        shortName: "\u84DD\u9B54\u9B3C",
        cx: 1448.7,
        cy: 890.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1424.2,
          y: 932,
          w: 49.6,
          h: 21
        },
        faction: "xmen",
        color: "#3B82F6"
      },
      beast: {
        shortName: "\u91CE\u517D",
        cx: 1680.4,
        cy: 838.8,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1664,
          y: 880.7,
          w: 32.6,
          h: 21
        },
        faction: "xmen",
        color: "#3B82F6"
      },
      gambit: {
        shortName: "\u724C\u7687",
        cx: 1570.2,
        cy: 890.3,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1552.9,
          y: 933.5,
          w: 33.6,
          h: 21
        },
        faction: "xmen",
        color: "#3B82F6"
      },
      doom: {
        shortName: "\u6BC1\u706D\u535A\u58EB",
        cx: 1017.3,
        cy: 516,
        r: 44.8,
        haloR: 89.4,
        labelBox: {
          x: 983.3,
          y: 572.2,
          w: 67.9,
          h: 22
        },
        faction: "villains",
        color: "#EF4444"
      },
      namor: {
        shortName: "\u7EB3\u6469",
        cx: 988.2,
        cy: 676.9,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 970.9,
          y: 722.6,
          w: 34.3,
          h: 21
        },
        faction: "villains",
        color: "#EF4444"
      }
    },
    edge10: {
      pts: [
        [
          558.9,
          290
        ],
        [
          563.6,
          287.8
        ],
        [
          568.2,
          285.5
        ],
        [
          572.9,
          283.3
        ],
        [
          577.7,
          281.1
        ],
        [
          582.4,
          279
        ],
        [
          587.1,
          276.8
        ],
        [
          591.9,
          274.7
        ],
        [
          596.6,
          272.6
        ],
        [
          601.4,
          270.6
        ],
        [
          606.2,
          268.6
        ],
        [
          611,
          266.6
        ],
        [
          615.8,
          264.6
        ],
        [
          620.6,
          262.7
        ],
        [
          625.5,
          260.7
        ],
        [
          630.3,
          258.9
        ],
        [
          635.2,
          257
        ],
        [
          640.1,
          255.2
        ],
        [
          644.9,
          253.4
        ],
        [
          649.8,
          251.6
        ],
        [
          654.7,
          249.9
        ],
        [
          659.6,
          248.1
        ],
        [
          664.5,
          246.5
        ],
        [
          669.5,
          244.8
        ],
        [
          674.4,
          243.2
        ],
        [
          679.4,
          241.6
        ],
        [
          684.3,
          240
        ],
        [
          689.3,
          238.5
        ],
        [
          694.3,
          237
        ],
        [
          699.2,
          235.5
        ],
        [
          704.2,
          234
        ],
        [
          709.2,
          232.6
        ],
        [
          714.2,
          231.2
        ],
        [
          719.3,
          229.9
        ],
        [
          724.3,
          228.5
        ],
        [
          729.3,
          227.2
        ],
        [
          734.4,
          225.9
        ],
        [
          739.4,
          224.7
        ],
        [
          744.5,
          223.5
        ],
        [
          749.5,
          222.3
        ],
        [
          754.6,
          221.2
        ],
        [
          759.7,
          220
        ],
        [
          764.7,
          218.9
        ],
        [
          769.8,
          217.9
        ],
        [
          774.9,
          216.8
        ],
        [
          780,
          215.8
        ],
        [
          785.1,
          214.8
        ],
        [
          790.2,
          213.9
        ],
        [
          795.4,
          213
        ],
        [
          800.5,
          212.1
        ],
        [
          805.6,
          211.2
        ],
        [
          810.7,
          210.4
        ],
        [
          815.9,
          209.6
        ],
        [
          821,
          208.8
        ],
        [
          826.2,
          208.1
        ],
        [
          831.3,
          207.4
        ],
        [
          836.5,
          206.7
        ],
        [
          841.6,
          206.1
        ],
        [
          846.8,
          205.4
        ],
        [
          852,
          204.8
        ],
        [
          857.1,
          204.3
        ]
      ],
      label: {
        x: 890.39,
        y: 514.43,
        w: 107.52,
        h: 30.72
      }
    },
    statsText: "35 \u4EBA\u7269 \xB7 86 \u6761\u5173\u7CFB",
    searchValue: "",
    searchMatches: [],
    filterResult: "\u547D\u4E2D 35 / 35 \u4EBA \xB7 86 \u6761\u5173\u7CFB",
    chips: [
      {
        facet: "factions",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "founders",
        label: "\u521D\u4EE3\u590D\u4EC7\u80054",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "avengers",
        label: "\u73B0\u5F79\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "newavengers",
        label: "\u65B0\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "xmen",
        label: "X\u6218\u8B667",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "f4",
        label: "\u795E\u5947\u56DB\u4FA04",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "cosmic",
        label: "\u592A\u7A7A\u7EBF5",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "mystic",
        label: "\u9B54\u6CD5\u7EBF2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "multiverse",
        label: "\u591A\u5143\u5B87\u5B99 / TVA2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "wakanda",
        label: "\u74E6\u574E\u8FBE2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "villains",
        label: "\u53CD\u6D3E / \u5854\u6D1B\u574E2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "shield",
        label: "\u795E\u76FE\u5C40 / \u9000\u4F11\u7EBF1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "alive",
        label: "\u5B58\u6D3B33",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "dead",
        label: "\u5DF2\u727A\u72721",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "variant",
        label: "\u53D8\u4F53\u5B58\u6D3B1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "classic",
        label: "2000-2011\u5F00\u5C71\u671F13",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "saga",
        label: "2012-2019\u65E0\u9650\u4F20\u594711",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "modern",
        label: "2021-2026\u591A\u5143\u5B87\u5B99\u65B0\u7AE011",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "confirmed",
        label: "\u5B98\u5BA3\u4E3B\u6F1426",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "teased",
        label: "\u5F69\u86CB\u7EBF\u7D224",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "unannounced",
        label: "\u672A\u5B98\u5BA35",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      }
    ],
    visibleNodes: [
      "steve",
      "peggy",
      "thor",
      "tony",
      "hulk",
      "sam",
      "bucky",
      "yelena",
      "scott",
      "shang",
      "shuri",
      "mbaku",
      "sentry",
      "strange",
      "wanda",
      "loki",
      "mobius",
      "quill",
      "gamora",
      "rocket",
      "nebula",
      "carol",
      "reed",
      "sue",
      "johnny",
      "ben",
      "xavier",
      "magneto",
      "cyclops",
      "mystique",
      "nightcrawler",
      "beast",
      "gambit",
      "doom",
      "namor"
    ],
    drawerText: "",
    drawerOpen: false,
    filterRailChips: [],
    bodyClasses: ""
  },
  searchbase: {
    boxes: {
      searchPill: {
        x: 662.55,
        y: 21,
        w: 500,
        h: 48
      },
      searchInput: {
        x: 705.55,
        y: 22,
        w: 413.55,
        h: 46
      },
      searchClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchKbd: {
        x: 1128.09,
        y: 34.75,
        w: 22.45,
        h: 20.5
      }
    }
  },
  search: {
    boxes: {
      brand: {
        x: 170,
        y: 18,
        w: 265.97,
        h: 54
      },
      searchPill: {
        x: 662.55,
        y: 21,
        w: 500,
        h: 48
      },
      searchInput: {
        x: 705.55,
        y: 22,
        w: 376.55,
        h: 46
      },
      searchClear: {
        x: 1091.09,
        y: 31,
        w: 28,
        h: 28
      },
      searchKbd: {
        x: 1128.09,
        y: 34.75,
        w: 22.45,
        h: 20.5
      },
      stats: {
        x: 1603.7,
        y: 25,
        w: 146.3,
        h: 40
      },
      filterRail: {
        x: 677.67,
        y: 82,
        w: 564.64,
        h: 46
      },
      filterMore: {
        x: 683.67,
        y: 88,
        w: 99.5,
        h: 34
      },
      controls: {
        x: 1699,
        y: 1004,
        w: 201,
        h: 56
      },
      hint: {
        x: 667.38,
        y: 1028.81,
        w: 585.25,
        h: 39.19
      },
      dataNote: {
        x: 24,
        y: 1027.47,
        w: 380,
        h: 32.53
      },
      drawer: {
        x: 1942,
        y: 18,
        w: 432,
        h: 1044
      },
      filterPanel: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterDone: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterResult: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchResults: {
        x: 662.55,
        y: 79,
        w: 500,
        h: 76.27
      },
      searchItem0: {
        x: 671.55,
        y: 88,
        w: 482,
        h: 58.27
      },
      drawerScroll: {
        x: 1943,
        y: 19,
        w: 430,
        h: 1042
      },
      dHero: null,
      dBadges: null,
      dFacts: null,
      dActor: null,
      dQuote: null,
      dCard: null,
      edgeTitle: null,
      edgePeople: null,
      edgeDetail: null
    },
    nodes: {
      steve: {
        shortName: "\u7F8E\u56FD\u961F\u957F",
        cx: 344.5,
        cy: 259,
        r: 38.4,
        haloR: 76.4,
        labelBox: {
          x: 309.5,
          y: 308.9,
          w: 69.9,
          h: 22
        },
        faction: ""
      },
      peggy: {
        shortName: "\u4F69\u59EC\xB7\u5361\u7279",
        cx: 458.8,
        cy: 201.5,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 423.1,
          y: 243.3,
          w: 71,
          h: 21
        },
        faction: ""
      },
      thor: {
        shortName: "\u96F7\u795E",
        cx: 558.9,
        cy: 290,
        r: 38.4,
        haloR: 76.4,
        labelBox: {
          x: 541.9,
          y: 339.9,
          w: 34,
          h: 22
        },
        faction: ""
      },
      tony: {
        shortName: "\u94A2\u94C1\u4FA0",
        cx: 361.4,
        cy: 391,
        r: 35.8,
        haloR: 73.1,
        labelBox: {
          x: 335.9,
          y: 438,
          w: 50.6,
          h: 21
        },
        faction: ""
      },
      hulk: {
        shortName: "\u6D69\u514B",
        cx: 518.1,
        cy: 418.1,
        r: 37.1,
        haloR: 75.8,
        labelBox: {
          x: 500.8,
          y: 466.4,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      sam: {
        shortName: "\u730E\u9E70",
        cx: 413,
        cy: 703.2,
        r: 37.1,
        haloR: 73.9,
        labelBox: {
          x: 395,
          y: 751.8,
          w: 35,
          h: 22
        },
        faction: ""
      },
      bucky: {
        shortName: "\u51AC\u5175",
        cx: 534.3,
        cy: 655,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 517,
          y: 700.7,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      yelena: {
        shortName: "\u4E8C\u4EE3\u9ED1\u5BE1\u5987",
        cx: 676.2,
        cy: 644.7,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 635.4,
          y: 690.5,
          w: 81.6,
          h: 21
        },
        faction: ""
      },
      scott: {
        shortName: "\u8681\u4EBA",
        cx: 320.1,
        cy: 803.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 302.8,
          y: 846.4,
          w: 34.3,
          h: 21
        },
        faction: ""
      },
      shang: {
        shortName: "\u5C1A\u6C14",
        cx: 501.8,
        cy: 797.2,
        r: 33.3,
        haloR: 67.8,
        labelBox: {
          x: 485.5,
          y: 841.6,
          w: 33.3,
          h: 21
        },
        faction: ""
      },
      shuri: {
        shortName: "\u9ED1\u8C79",
        cx: 624.3,
        cy: 769.9,
        r: 33.3,
        haloR: 67.8,
        labelBox: {
          x: 608,
          y: 814.3,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      mbaku: {
        shortName: "\u59C6\u5DF4\u5E93",
        cx: 768.2,
        cy: 829.3,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 742.7,
          y: 872.4,
          w: 50,
          h: 21
        },
        faction: ""
      },
      sentry: {
        shortName: "\u54E8\u5175",
        cx: 565.4,
        cy: 908.2,
        r: 35.8,
        haloR: 73.1,
        labelBox: {
          x: 549.1,
          y: 955.2,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      strange: {
        shortName: "\u5947\u5F02\u535A\u58EB",
        cx: 244.7,
        cy: 449.6,
        r: 35.8,
        haloR: 71.3,
        labelBox: {
          x: 210.7,
          y: 496.9,
          w: 67.9,
          h: 22
        },
        faction: ""
      },
      wanda: {
        shortName: "\u7EEF\u7EA2\u5973\u5DEB",
        cx: 300,
        cy: 567.9,
        r: 35.8,
        haloR: 71.3,
        labelBox: {
          x: 265,
          y: 615.2,
          w: 69.9,
          h: 22
        },
        faction: ""
      },
      loki: {
        shortName: "\u6D1B\u57FA",
        cx: 857.1,
        cy: 204.3,
        r: 38.4,
        haloR: 76.4,
        labelBox: {
          x: 839.1,
          y: 254.1,
          w: 36,
          h: 22
        },
        faction: ""
      },
      mobius: {
        shortName: "\u83AB\u6BD4\u4E4C\u65AF",
        cx: 1046,
        cy: 245.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1013.3,
          y: 286.9,
          w: 66,
          h: 21
        },
        faction: ""
      },
      quill: {
        shortName: "\u661F\u7235",
        cx: 1448.5,
        cy: 246.6,
        r: 34.6,
        haloR: 68.8,
        labelBox: {
          x: 1430.6,
          y: 292.6,
          w: 35,
          h: 22
        },
        faction: ""
      },
      gamora: {
        shortName: "\u5361\u9B54\u62C9",
        cx: 1610,
        cy: 196.9,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1585.5,
          y: 240,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      rocket: {
        shortName: "\u706B\u7BAD\u6D63\u718A",
        cx: 1675.2,
        cy: 299.5,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1642.6,
          y: 341.4,
          w: 65.3,
          h: 21
        },
        faction: ""
      },
      nebula: {
        shortName: "\u661F\u4E91",
        cx: 1574.4,
        cy: 365.2,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1557.1,
          y: 407.1,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      carol: {
        shortName: "\u60CA\u5947\u961F\u957F",
        cx: 1355.1,
        cy: 375.9,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1321.4,
          y: 421.6,
          w: 67,
          h: 21
        },
        faction: ""
      },
      reed: {
        shortName: "\u795E\u5947\u5148\u751F",
        cx: 1400.3,
        cy: 625.5,
        r: 38.4,
        haloR: 76.4,
        labelBox: {
          x: 1365.4,
          y: 675.3,
          w: 68.9,
          h: 22
        },
        faction: ""
      },
      sue: {
        shortName: "\u9690\u5F62\u5973",
        cx: 1548.7,
        cy: 617.7,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1524.3,
          y: 663.4,
          w: 49,
          h: 21
        },
        faction: ""
      },
      johnny: {
        shortName: "\u9739\u96F3\u706B",
        cx: 1678,
        cy: 666.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1652.5,
          y: 709.4,
          w: 50,
          h: 21
        },
        faction: ""
      },
      ben: {
        shortName: "\u77F3\u5934\u4EBA",
        cx: 1592.7,
        cy: 754.6,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1568.2,
          y: 797.7,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      xavier: {
        shortName: "X\u6559\u6388",
        cx: 1210.8,
        cy: 845.2,
        r: 37.1,
        haloR: 73.9,
        labelBox: {
          x: 1187.1,
          y: 893.8,
          w: 47.3,
          h: 22
        },
        faction: ""
      },
      magneto: {
        shortName: "\u4E07\u78C1\u738B",
        cx: 1122.4,
        cy: 745.7,
        r: 37.1,
        haloR: 73.9,
        labelBox: {
          x: 1095.9,
          y: 794.2,
          w: 51.9,
          h: 22
        },
        faction: ""
      },
      cyclops: {
        shortName: "\u956D\u5C04\u773C",
        cx: 1306.5,
        cy: 752.7,
        r: 37.1,
        haloR: 73.9,
        labelBox: {
          x: 1280,
          y: 801.2,
          w: 52.9,
          h: 22
        },
        faction: ""
      },
      mystique: {
        shortName: "\u9B54\u5F62\u5973",
        cx: 1328.4,
        cy: 892.4,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1302.9,
          y: 934.3,
          w: 50,
          h: 21
        },
        faction: ""
      },
      nightcrawler: {
        shortName: "\u84DD\u9B54\u9B3C",
        cx: 1448.7,
        cy: 890.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1424.2,
          y: 932,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      beast: {
        shortName: "\u91CE\u517D",
        cx: 1680.4,
        cy: 838.8,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1664,
          y: 880.7,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      gambit: {
        shortName: "\u724C\u7687",
        cx: 1570.2,
        cy: 890.3,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1552.9,
          y: 933.5,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      doom: {
        shortName: "\u6BC1\u706D\u535A\u58EB",
        cx: 1017.3,
        cy: 516,
        r: 44.8,
        haloR: 89.1,
        labelBox: {
          x: 983.3,
          y: 572.2,
          w: 67.9,
          h: 22
        },
        faction: ""
      },
      namor: {
        shortName: "\u7EB3\u6469",
        cx: 988.2,
        cy: 676.9,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 970.9,
          y: 722.6,
          w: 34.3,
          h: 21
        },
        faction: ""
      }
    },
    edge10: {
      pts: [
        [
          558.9,
          290
        ],
        [
          563.6,
          287.8
        ],
        [
          568.2,
          285.5
        ],
        [
          572.9,
          283.3
        ],
        [
          577.7,
          281.1
        ],
        [
          582.4,
          279
        ],
        [
          587.1,
          276.8
        ],
        [
          591.9,
          274.7
        ],
        [
          596.6,
          272.6
        ],
        [
          601.4,
          270.6
        ],
        [
          606.2,
          268.6
        ],
        [
          611,
          266.6
        ],
        [
          615.8,
          264.6
        ],
        [
          620.6,
          262.7
        ],
        [
          625.5,
          260.7
        ],
        [
          630.3,
          258.9
        ],
        [
          635.2,
          257
        ],
        [
          640.1,
          255.2
        ],
        [
          644.9,
          253.4
        ],
        [
          649.8,
          251.6
        ],
        [
          654.7,
          249.9
        ],
        [
          659.6,
          248.1
        ],
        [
          664.5,
          246.5
        ],
        [
          669.5,
          244.8
        ],
        [
          674.4,
          243.2
        ],
        [
          679.4,
          241.6
        ],
        [
          684.3,
          240
        ],
        [
          689.3,
          238.5
        ],
        [
          694.3,
          237
        ],
        [
          699.2,
          235.5
        ],
        [
          704.2,
          234
        ],
        [
          709.2,
          232.6
        ],
        [
          714.2,
          231.2
        ],
        [
          719.3,
          229.9
        ],
        [
          724.3,
          228.5
        ],
        [
          729.3,
          227.2
        ],
        [
          734.4,
          225.9
        ],
        [
          739.4,
          224.7
        ],
        [
          744.5,
          223.5
        ],
        [
          749.5,
          222.3
        ],
        [
          754.6,
          221.2
        ],
        [
          759.7,
          220
        ],
        [
          764.7,
          218.9
        ],
        [
          769.8,
          217.9
        ],
        [
          774.9,
          216.8
        ],
        [
          780,
          215.8
        ],
        [
          785.1,
          214.8
        ],
        [
          790.2,
          213.9
        ],
        [
          795.4,
          213
        ],
        [
          800.5,
          212.1
        ],
        [
          805.6,
          211.2
        ],
        [
          810.7,
          210.4
        ],
        [
          815.9,
          209.6
        ],
        [
          821,
          208.8
        ],
        [
          826.2,
          208.1
        ],
        [
          831.3,
          207.4
        ],
        [
          836.5,
          206.7
        ],
        [
          841.6,
          206.1
        ],
        [
          846.8,
          205.4
        ],
        [
          852,
          204.8
        ],
        [
          857.1,
          204.3
        ]
      ],
      label: {
        x: 890.39,
        y: 514.43,
        w: 107.52,
        h: 30.72
      }
    },
    statsText: "35 \u4EBA\u7269 \xB7 86 \u6761\u5173\u7CFB",
    searchValue: "\u94A2\u94C1\u4FA0",
    searchMatches: [
      {
        id: "tony",
        text: "\u94A2\u94C1\u4FA0 | \u521D\u4EE3\u6838\u5FC3 \xB7 \u5929\u624D\u5DE5\u7A0B\u5E08 | \u6863\u6848 \xB7 \u521D\u767B\u573A\u300A\u94A2\u94C1\u4FA0\u300B2008 \xB7 \u5DF2\u727A\u7272 | \u521D\u4EE3\u590D\u4EC7\u8005",
        box: {
          x: 671.55,
          y: 88,
          w: 482,
          h: 58.27
        }
      }
    ],
    filterResult: "\u547D\u4E2D 35 / 35 \u4EBA \xB7 86 \u6761\u5173\u7CFB",
    chips: [
      {
        facet: "factions",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "founders",
        label: "\u521D\u4EE3\u590D\u4EC7\u80054",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "avengers",
        label: "\u73B0\u5F79\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "newavengers",
        label: "\u65B0\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "xmen",
        label: "X\u6218\u8B667",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "f4",
        label: "\u795E\u5947\u56DB\u4FA04",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "cosmic",
        label: "\u592A\u7A7A\u7EBF5",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "mystic",
        label: "\u9B54\u6CD5\u7EBF2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "multiverse",
        label: "\u591A\u5143\u5B87\u5B99 / TVA2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "wakanda",
        label: "\u74E6\u574E\u8FBE2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "villains",
        label: "\u53CD\u6D3E / \u5854\u6D1B\u574E2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "shield",
        label: "\u795E\u76FE\u5C40 / \u9000\u4F11\u7EBF1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "alive",
        label: "\u5B58\u6D3B33",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "dead",
        label: "\u5DF2\u727A\u72721",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "variant",
        label: "\u53D8\u4F53\u5B58\u6D3B1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "classic",
        label: "2000-2011\u5F00\u5C71\u671F13",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "saga",
        label: "2012-2019\u65E0\u9650\u4F20\u594711",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "modern",
        label: "2021-2026\u591A\u5143\u5B87\u5B99\u65B0\u7AE011",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "confirmed",
        label: "\u5B98\u5BA3\u4E3B\u6F1426",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "teased",
        label: "\u5F69\u86CB\u7EBF\u7D224",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "unannounced",
        label: "\u672A\u5B98\u5BA35",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      }
    ],
    visibleNodes: [
      "steve",
      "peggy",
      "thor",
      "tony",
      "hulk",
      "sam",
      "bucky",
      "yelena",
      "scott",
      "shang",
      "shuri",
      "mbaku",
      "sentry",
      "strange",
      "wanda",
      "loki",
      "mobius",
      "quill",
      "gamora",
      "rocket",
      "nebula",
      "carol",
      "reed",
      "sue",
      "johnny",
      "ben",
      "xavier",
      "magneto",
      "cyclops",
      "mystique",
      "nightcrawler",
      "beast",
      "gambit",
      "doom",
      "namor"
    ],
    drawerText: "",
    drawerOpen: false,
    filterRailChips: [],
    bodyClasses: ""
  },
  tony: {
    boxes: {
      brand: {
        x: 22,
        y: 18,
        w: 265.97,
        h: 54
      },
      searchPill: {
        x: 465.22,
        y: 21,
        w: 500,
        h: 48
      },
      searchInput: {
        x: 508.22,
        y: 22,
        w: 376.55,
        h: 46
      },
      searchClear: {
        x: 893.77,
        y: 31,
        w: 28,
        h: 28
      },
      searchKbd: {
        x: 930.77,
        y: 34.75,
        w: 22.45,
        h: 20.5
      },
      stats: {
        x: 1307.7,
        y: 25,
        w: 146.3,
        h: 40
      },
      filterRail: {
        x: 455.67,
        y: 82,
        w: 564.64,
        h: 46
      },
      filterMore: {
        x: 461.67,
        y: 88,
        w: 99.5,
        h: 34
      },
      controls: {
        x: 1233,
        y: 1004,
        w: 201,
        h: 56
      },
      hint: {
        x: 667.38,
        y: 1028.81,
        w: 585.25,
        h: 39.19
      },
      dataNote: {
        x: 24,
        y: 1027.47,
        w: 380,
        h: 32.53
      },
      drawer: {
        x: 1470,
        y: 18,
        w: 432,
        h: 1044
      },
      filterPanel: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterDone: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterResult: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchResults: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchItem0: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      drawerScroll: {
        x: 1471,
        y: 19,
        w: 430,
        h: 1042
      },
      dHero: {
        x: 1497,
        y: 47,
        w: 378,
        h: 82
      },
      dBadges: {
        x: 1497,
        y: 144,
        w: 378,
        h: 26.5
      },
      dFacts: {
        x: 1497,
        y: 181.5,
        w: 378,
        h: 232.25
      },
      dActor: {
        x: 1497,
        y: 426.75,
        w: 378,
        h: 17.81
      },
      dQuote: {
        x: 1497,
        y: 489.25,
        w: 378,
        h: 81.03
      },
      dCard: {
        x: 1497,
        y: 616.97,
        w: 378,
        h: 154.81
      },
      edgeTitle: null,
      edgePeople: null,
      edgeDetail: null
    },
    nodes: {
      steve: {
        shortName: "\u7F8E\u56FD\u961F\u957F",
        cx: 873,
        cy: 445,
        r: 38.4,
        haloR: 82.2,
        labelBox: {
          x: 838,
          y: 494.8,
          w: 69.9,
          h: 22
        },
        faction: ""
      },
      peggy: {
        shortName: "\u4F69\u59EC\xB7\u5361\u7279",
        cx: 987.3,
        cy: 387.4,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 951.6,
          y: 429.3,
          w: 71,
          h: 21
        },
        faction: ""
      },
      thor: {
        shortName: "\u96F7\u795E",
        cx: 1087.4,
        cy: 476,
        r: 38.4,
        haloR: 82.2,
        labelBox: {
          x: 1070.4,
          y: 525.8,
          w: 34,
          h: 22
        },
        faction: ""
      },
      tony: {
        shortName: "\u94A2\u94C1\u4FA0",
        cx: 889.9,
        cy: 577,
        r: 41.6,
        haloR: 84.8,
        labelBox: {
          x: 864.4,
          y: 624,
          w: 50.6,
          h: 21
        },
        faction: ""
      },
      hulk: {
        shortName: "\u6D69\u514B",
        cx: 1046.6,
        cy: 604,
        r: 37.1,
        haloR: 75.8,
        labelBox: {
          x: 1029.3,
          y: 652.3,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      sam: {
        shortName: "\u730E\u9E70",
        cx: 941.5,
        cy: 889.2,
        r: 37.1,
        haloR: 79.5,
        labelBox: {
          x: 923.5,
          y: 937.7,
          w: 35,
          h: 22
        },
        faction: ""
      },
      bucky: {
        shortName: "\u51AC\u5175",
        cx: 1062.8,
        cy: 841,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1045.5,
          y: 886.7,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      yelena: {
        shortName: "\u4E8C\u4EE3\u9ED1\u5BE1\u5987",
        cx: 1204.7,
        cy: 830.7,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1163.9,
          y: 876.4,
          w: 81.6,
          h: 21
        },
        faction: ""
      },
      scott: {
        shortName: "\u8681\u4EBA",
        cx: 848.6,
        cy: 989.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 831.3,
          y: 1032.4,
          w: 34.3,
          h: 21
        },
        faction: ""
      },
      shang: {
        shortName: "\u5C1A\u6C14",
        cx: 1030.3,
        cy: 983.1,
        r: 33.3,
        haloR: 67.8,
        labelBox: {
          x: 1014,
          y: 1027.6,
          w: 33.3,
          h: 21
        },
        faction: ""
      },
      shuri: {
        shortName: "\u9ED1\u8C79",
        cx: 1152.8,
        cy: 955.9,
        r: 33.3,
        haloR: 67.8,
        labelBox: {
          x: 1136.5,
          y: 1000.3,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      mbaku: {
        shortName: "\u59C6\u5DF4\u5E93",
        cx: 1296.7,
        cy: 1015.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1271.2,
          y: 1058.4,
          w: 50,
          h: 21
        },
        faction: ""
      },
      sentry: {
        shortName: "\u54E8\u5175",
        cx: 1093.9,
        cy: 1094.2,
        r: 35.8,
        haloR: 73.1,
        labelBox: {
          x: 1077.6,
          y: 1141.2,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      strange: {
        shortName: "\u5947\u5F02\u535A\u58EB",
        cx: 773.2,
        cy: 635.6,
        r: 35.8,
        haloR: 76.7,
        labelBox: {
          x: 739.2,
          y: 682.9,
          w: 67.9,
          h: 22
        },
        faction: ""
      },
      wanda: {
        shortName: "\u7EEF\u7EA2\u5973\u5DEB",
        cx: 828.4,
        cy: 753.8,
        r: 35.8,
        haloR: 76.7,
        labelBox: {
          x: 793.5,
          y: 801.1,
          w: 69.9,
          h: 22
        },
        faction: ""
      },
      loki: {
        shortName: "\u6D1B\u57FA",
        cx: 1385.6,
        cy: 390.2,
        r: 38.4,
        haloR: 82.2,
        labelBox: {
          x: 1367.6,
          y: 440.1,
          w: 36,
          h: 22
        },
        faction: ""
      },
      mobius: {
        shortName: "\u83AB\u6BD4\u4E4C\u65AF",
        cx: 1574.5,
        cy: 431,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1541.8,
          y: 472.9,
          w: 66,
          h: 21
        },
        faction: ""
      },
      quill: {
        shortName: "\u661F\u7235",
        cx: 1977,
        cy: 432.5,
        r: 34.6,
        haloR: 74,
        labelBox: {
          x: 1959,
          y: 478.5,
          w: 35,
          h: 22
        },
        faction: ""
      },
      gamora: {
        shortName: "\u5361\u9B54\u62C9",
        cx: 2138.5,
        cy: 382.8,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 2114,
          y: 426,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      rocket: {
        shortName: "\u706B\u7BAD\u6D63\u718A",
        cx: 2203.7,
        cy: 485.5,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 2171,
          y: 527.4,
          w: 65.3,
          h: 21
        },
        faction: ""
      },
      nebula: {
        shortName: "\u661F\u4E91",
        cx: 2102.9,
        cy: 551.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 2085.5,
          y: 593,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      carol: {
        shortName: "\u60CA\u5947\u961F\u957F",
        cx: 1883.6,
        cy: 561.8,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1849.9,
          y: 607.5,
          w: 67,
          h: 21
        },
        faction: ""
      },
      reed: {
        shortName: "\u795E\u5947\u5148\u751F",
        cx: 1928.8,
        cy: 811.4,
        r: 38.4,
        haloR: 82.2,
        labelBox: {
          x: 1893.9,
          y: 861.3,
          w: 68.9,
          h: 22
        },
        faction: ""
      },
      sue: {
        shortName: "\u9690\u5F62\u5973",
        cx: 2077.2,
        cy: 803.6,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 2052.7,
          y: 849.4,
          w: 49,
          h: 21
        },
        faction: ""
      },
      johnny: {
        shortName: "\u9739\u96F3\u706B",
        cx: 2206.5,
        cy: 852.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 2181,
          y: 895.3,
          w: 50,
          h: 21
        },
        faction: ""
      },
      ben: {
        shortName: "\u77F3\u5934\u4EBA",
        cx: 2121.1,
        cy: 940.5,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 2096.7,
          y: 983.7,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      xavier: {
        shortName: "X\u6559\u6388",
        cx: 1739.2,
        cy: 1031.2,
        r: 37.1,
        haloR: 79.5,
        labelBox: {
          x: 1715.6,
          y: 1079.7,
          w: 47.3,
          h: 22
        },
        faction: ""
      },
      magneto: {
        shortName: "\u4E07\u78C1\u738B",
        cx: 1650.9,
        cy: 931.6,
        r: 37.1,
        haloR: 79.5,
        labelBox: {
          x: 1624.4,
          y: 980.2,
          w: 51.9,
          h: 22
        },
        faction: ""
      },
      cyclops: {
        shortName: "\u956D\u5C04\u773C",
        cx: 1835,
        cy: 938.6,
        r: 37.1,
        haloR: 79.5,
        labelBox: {
          x: 1808.5,
          y: 987.2,
          w: 52.9,
          h: 22
        },
        faction: ""
      },
      mystique: {
        shortName: "\u9B54\u5F62\u5973",
        cx: 1856.8,
        cy: 1078.4,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1831.4,
          y: 1120.3,
          w: 50,
          h: 21
        },
        faction: ""
      },
      nightcrawler: {
        shortName: "\u84DD\u9B54\u9B3C",
        cx: 1977.1,
        cy: 1076.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1952.7,
          y: 1117.9,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      beast: {
        shortName: "\u91CE\u517D",
        cx: 2208.9,
        cy: 1024.8,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 2192.5,
          y: 1066.6,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      gambit: {
        shortName: "\u724C\u7687",
        cx: 2098.7,
        cy: 1076.3,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 2081.4,
          y: 1119.5,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      doom: {
        shortName: "\u6BC1\u706D\u535A\u58EB",
        cx: 1545.8,
        cy: 702,
        r: 44.8,
        haloR: 95.9,
        labelBox: {
          x: 1511.8,
          y: 758.2,
          w: 67.9,
          h: 22
        },
        faction: ""
      },
      namor: {
        shortName: "\u7EB3\u6469",
        cx: 1516.7,
        cy: 862.9,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1499.4,
          y: 908.6,
          w: 34.3,
          h: 21
        },
        faction: ""
      }
    },
    edge10: {
      pts: [
        [
          1087.4,
          476
        ],
        [
          1092,
          473.7
        ],
        [
          1096.7,
          471.5
        ],
        [
          1101.4,
          469.3
        ],
        [
          1106.1,
          467.1
        ],
        [
          1110.9,
          464.9
        ],
        [
          1115.6,
          462.8
        ],
        [
          1120.4,
          460.7
        ],
        [
          1125.1,
          458.6
        ],
        [
          1129.9,
          456.5
        ],
        [
          1134.7,
          454.5
        ],
        [
          1139.5,
          452.5
        ],
        [
          1144.3,
          450.6
        ],
        [
          1149.1,
          448.6
        ],
        [
          1154,
          446.7
        ],
        [
          1158.8,
          444.8
        ],
        [
          1163.7,
          443
        ],
        [
          1168.5,
          441.1
        ],
        [
          1173.4,
          439.3
        ],
        [
          1178.3,
          437.6
        ],
        [
          1183.2,
          435.8
        ],
        [
          1188.1,
          434.1
        ],
        [
          1193,
          432.4
        ],
        [
          1198,
          430.8
        ],
        [
          1202.9,
          429.1
        ],
        [
          1207.8,
          427.5
        ],
        [
          1212.8,
          426
        ],
        [
          1217.8,
          424.4
        ],
        [
          1222.7,
          422.9
        ],
        [
          1227.7,
          421.4
        ],
        [
          1232.7,
          420
        ],
        [
          1237.7,
          418.6
        ],
        [
          1242.7,
          417.2
        ],
        [
          1247.7,
          415.8
        ],
        [
          1252.8,
          414.5
        ],
        [
          1257.8,
          413.2
        ],
        [
          1262.8,
          411.9
        ],
        [
          1267.9,
          410.7
        ],
        [
          1272.9,
          409.4
        ],
        [
          1278,
          408.3
        ],
        [
          1283.1,
          407.1
        ],
        [
          1288.1,
          406
        ],
        [
          1293.2,
          404.9
        ],
        [
          1298.3,
          403.8
        ],
        [
          1303.4,
          402.8
        ],
        [
          1308.5,
          401.8
        ],
        [
          1313.6,
          400.8
        ],
        [
          1318.7,
          399.9
        ],
        [
          1323.8,
          398.9
        ],
        [
          1329,
          398.1
        ],
        [
          1334.1,
          397.2
        ],
        [
          1339.2,
          396.4
        ],
        [
          1344.4,
          395.6
        ],
        [
          1349.5,
          394.8
        ],
        [
          1354.7,
          394.1
        ],
        [
          1359.8,
          393.4
        ],
        [
          1365,
          392.7
        ],
        [
          1370.1,
          392
        ],
        [
          1375.3,
          391.4
        ],
        [
          1380.4,
          390.8
        ],
        [
          1385.6,
          390.2
        ]
      ],
      label: {
        x: 1418.88,
        y: 700.39,
        w: 107.52,
        h: 30.72
      }
    },
    statsText: "35 \u4EBA\u7269 \xB7 86 \u6761\u5173\u7CFB",
    searchValue: "\u94A2\u94C1\u4FA0",
    searchMatches: [
      {
        id: "tony",
        text: " |          |          |           \u94A2\u94C1\u4FA0\u521D\u4EE3\u6838\u5FC3 \xB7 \u5929\u624D\u5DE5\u7A0B\u5E08 |           \u6863\u6848 \xB7 \u521D\u767B\u573A\u300A\u94A2\u94C1\u4FA0\u300B2008 \xB7 \u5DF2\u727A\u7272 |          |         \u521D\u4EE3\u590D\u4EC7\u8005 |       ",
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      }
    ],
    filterResult: "\u547D\u4E2D 35 / 35 \u4EBA \xB7 86 \u6761\u5173\u7CFB",
    chips: [
      {
        facet: "factions",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "founders",
        label: "\u521D\u4EE3\u590D\u4EC7\u80054",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "avengers",
        label: "\u73B0\u5F79\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "newavengers",
        label: "\u65B0\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "xmen",
        label: "X\u6218\u8B667",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "f4",
        label: "\u795E\u5947\u56DB\u4FA04",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "cosmic",
        label: "\u592A\u7A7A\u7EBF5",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "mystic",
        label: "\u9B54\u6CD5\u7EBF2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "multiverse",
        label: "\u591A\u5143\u5B87\u5B99 / TVA2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "wakanda",
        label: "\u74E6\u574E\u8FBE2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "villains",
        label: "\u53CD\u6D3E / \u5854\u6D1B\u574E2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "shield",
        label: "\u795E\u76FE\u5C40 / \u9000\u4F11\u7EBF1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "alive",
        label: "\u5B58\u6D3B33",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "dead",
        label: "\u5DF2\u727A\u72721",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "variant",
        label: "\u53D8\u4F53\u5B58\u6D3B1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "classic",
        label: "2000-2011\u5F00\u5C71\u671F13",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "saga",
        label: "2012-2019\u65E0\u9650\u4F20\u594711",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "modern",
        label: "2021-2026\u591A\u5143\u5B87\u5B99\u65B0\u7AE011",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "confirmed",
        label: "\u5B98\u5BA3\u4E3B\u6F1426",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "teased",
        label: "\u5F69\u86CB\u7EBF\u7D224",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "unannounced",
        label: "\u672A\u5B98\u5BA35",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      }
    ],
    visibleNodes: [
      "steve",
      "peggy",
      "thor",
      "tony",
      "hulk",
      "strange",
      "wanda"
    ],
    drawerText: "CHARACTER FILE\nNO.04\n\u94A2\u94C1\u4FA0\nTony Stark \xB7 \u6258\u5C3C\xB7\u65AF\u5854\u514B / \u5DF2\u727A\u7272\u7684\u521D\u4EE3\u6838\u5FC3\n\u521D\u4EE3\u590D\u4EC7\u8005\n\u5DF2\u727A\u7272\n\u672A\u53C2\u6F14 \xB7 \u4E0E Doom \u5171\u7528\u4E00\u5F20\u8138\n\u521D\u767B\u573A\n\u300A\u94A2\u94C1\u4FA0\u300B2008\n2000-2011 \xB7 \u5F00\u5C71\u671F\n\u751F\u6B7B\n\u5DF2\u727A\u7272\n\u300A\u590D\u80544\u300B\u6253\u54CD\u6307\u727A\u7272\uFF1B\u300A\u590D\u80545\u300B\u7684\u6BC1\u706D\u535A\u58EB\u662F\u53E6\u4E00\u4E2A\u4EBA\uFF0C\u4E0D\u662F\u4ED6\u590D\u6D3B\n\u9635\u8425\n\u521D\u4EE3\u590D\u4EC7\u8005\n2012\u300A\u590D\u80541\u300B\u521D\u4EE3\u516D\u4EBA\u4E2D\u7684\u56DB\u4F4D\uFF08\u5A1C\u5854\u838E\u3001\u9E70\u773C\u4E0D\u5728\u672C\u7247\u9635\u5BB9\uFF09\n\n\u6F14\u5458 \xB7 \u5C0F\u7F57\u4F2F\u7279\xB7\u5510\u5C3C\n\n\u4E00\u53E5\u8BDD\u8BA4\u8BC6 TA\n\u5634\u6B20\u3001\u5929\u624D\u3001\u63A7\u5236\u6B32\u7206\u68DA\uFF0C\u6700\u540E\u6253\u4E86\u4E2A\u54CD\u6307\u628A\u547D\u642D\u8FDB\u53BB\u7684\u94A2\u94C1\u4FA0\uFF1B\u4E5F\u662F\u672C\u7247\u6700\u5927\u7684\u201C\u8138\u76F2\u9677\u9631\u201D\u3002\n\u300A\u590D\u80545\u300B\u5FC5\u770B\u91CD\u70B9\n\n\u6258\u5C3C\u672C\u4EBA\u5728\u300A\u590D\u80544\u300B\u5DF2\u7ECF\u727A\u7272\uFF0C\u76EE\u524D\u6CA1\u6709\u4EFB\u4F55\u5B98\u65B9\u6D88\u606F\u8BF4\u4ED6\u4F1A\u590D\u6D3B\u3002\u4F46\u5C0F\u7F57\u4F2F\u7279\xB7\u5510\u5C3C\u56DE\u6765\u4E86\uFF0C\u6F14\u7684\u662F\u5B8C\u5168\u4E0D\u540C\u7684\u6BC1\u706D\u535A\u58EB\uFF1A\u5B98\u65B9\u660E\u786E\u8BF4 Doom \u4E0D\u662F\u6258\u5C3C\u7684\u53D8\u4F53\uFF0C\u53EA\u662F\u957F\u7740\u540C\u4E00\u5F20\u8138\u3002\u770B\u300A\u590D\u80545\u300B\u524D\u4E00\u5B9A\u8981\u628A\u8FD9\u4E2A\u6982\u5FF5\u63B0\u6E05\u695A\uFF1A\u4F60\u770B\u5230\u7684\u662F\u53E6\u4E00\u4E2A\u4EBA\u3001\u53E6\u4E00\u6BB5\u4EBA\u751F\uFF0C\u4E0D\u662F\u201C\u94A2\u94C1\u4FA0\u9ED1\u5316\u201D\u3002\n\n\u5173\u952E\u5173\u7CFB\n6\n\u7F8E\u56FD\u961F\u957F\n\u8001\u6218\u53CB\n\u4E24\u4EBA\u662F\u590D\u8054\u7684\u5E76\u80A9\u6218\u53CB\uFF0C\u4E5F\u662F\u300A\u5185\u6218\u300B\u91CC\u4E3A\u4E86\u5DF4\u57FA\u548C\u76D1\u7BA1\u6CD5\u6848\u6253\u5230\u76FE\u724C\u788E\u4E00\u5730\u7684\u5BF9\u5934\u3002\u6258\u5C3C\u5728\u300A\u590D\u80544\u300B\u91CC\u628A\u76FE\u724C\u8FD8\u7ED9\u53F2\u8482\u592B\uFF0C\u4E24\u4EBA\u603B\u7B97\u548C\u89E3\uFF1B\u5982\u4ECA\u53F2\u8482\u592B\u5374\u8981\u9762\u5BF9\u957F\u7740\u6258\u5C3C\u8138\u7684 Doom\uFF0C\u8FD9\u5C42\u65E7\u60C5\u66F4\u62E7\u5DF4\u4E86\u3002\n\u4F69\u59EC\xB7\u5361\u7279\n\u6545\u4EBA\u4E4B\u5B50\n\u4F69\u59EC\u548C\u970D\u534E\u5FB7\xB7\u65AF\u5854\u514B\u4E00\u8D77\u521B\u7ACB\u4E86\u795E\u76FE\u5C40\uFF0C\u662F\u65AF\u5854\u514B\u5BB6\u7684\u6545\u4EBA\uFF1B\u300A\u5185\u6218\u300B\u5F00\u573A\uFF0C\u6258\u5C3C\u8FD8\u5728\u4F69\u59EC\u7684\u846C\u793C\u4E0A\u81F4\u60BC\u8BCD\u3002\u5982\u4ECA\u4F69\u59EC\u5728\u53E6\u4E00\u4E2A\u5B87\u5B99\u5B89\u7A33\u517B\u8001\uFF0C\u6258\u5C3C\u7684\u8138\u5374\u6210\u4E86\u6BC1\u706D\u535A\u58EB\u7684\u8138\uFF0C\u8FD9\u79CD\u8DE8\u65F6\u7A7A\u7684\u9519\u4F4D\u611F\u5F88\u6F2B\u5A01\u3002\n\u96F7\u795E\n\u590D\u8054\u6218\u53CB\n\u6258\u5C3C\u7ED9\u7D22\u5C14\u8D77\u5916\u53F7\u3001\u62FF\u4ED6\u5F1F\u5F1F\u5F00\u6DAE\uFF0C\u4E24\u4EBA\u4ECE\u4E92\u770B\u4E0D\u987A\u773C\u5230\u628A\u540E\u80CC\u4EA4\u7ED9\u5BF9\u65B9\u3002\u53EF\u60DC\u300A\u7EC8\u5C40\u4E4B\u6218\u300B\u540E\u7D22\u5C14\u8FDE\u4E00\u53E5\u6B63\u7ECF\u544A\u522B\u90FD\u6CA1\u6765\u5F97\u53CA\u8DDF\u6258\u5C3C\u8BF4\uFF1B\u73B0\u5728\u4ED6\u8981\u9762\u5BF9\u957F\u7740\u6258\u5C3C\u8138\u7684\u6B7B\u654C Doom\uFF0C\u6D77\u59C6\u65AF\u6C83\u65AF\u8BF4\u8FD9\u79CD\u719F\u6089\u611F\u8BA9\u4ED6\u5934\u76AE\u53D1\u9EBB\u3002\n\u6D69\u514B\n\u79D1\u5B66\u7EC4\u642D\u6863\n\u6258\u5C3C\u548C\u73ED\u7EB3\u662F\u590D\u8054\u7684\u201C\u79D1\u5B66\u7EC4\u201D\uFF0C\u4E00\u4E2A\u9020\u88C5\u7532\u4E00\u4E2A\u53D8\u5DE8\u4EBA\uFF1B\u300A\u5965\u521B\u7EAA\u5143\u300B\u91CC\u4E24\u4EBA\u4E00\u8D77\u9F13\u6363\u51FA\u5965\u521B\u8FD9\u4E2A\u70C2\u644A\u5B50\uFF0C\u540E\u6765\u6258\u5C3C\u8FD8\u4E13\u95E8\u9020\u4E86\u53CD\u6D69\u514B\u88C5\u7532\u3002\u5230\u4E86\u300A\u590D\u80544\u300B\uFF0C\u73ED\u7EB3\u5DF2\u7ECF\u548C\u5C0F\u6D69\u514B\u5408\u4E8C\u4E3A\u4E00\uFF0C\u6210\u4E86\u80FD\u6253\u54CD\u6307\u7684\u4EBA\uFF1B\u800C\u6258\u5C3C\u7684\u8138\u5374\u6210\u4E86 Doom \u7684\u8138\u3002\n\u5947\u5F02\u535A\u58EB\n\u5E76\u80A9\u6253\u706D\u9738\n\u300A\u65E0\u9650\u6218\u4E89\u300B\u91CC\uFF0C\u5947\u5F02\u535A\u58EB\u7528\u65F6\u95F4\u5B9D\u77F3\u770B\u4E86\u4E00\u5343\u56DB\u767E\u4E07\u96F6\u516D\u79CD\u7ED3\u5C40\uFF0C\u6700\u540E\u4E3B\u52A8\u628A\u5B9D\u77F3\u4EA4\u7ED9\u706D\u9738\uFF0C",
    drawerOpen: true,
    filterRailChips: [],
    bodyClasses: "drawer-open"
  },
  filterOpen: {
    boxes: {
      brand: {
        x: 170,
        y: 18,
        w: 265.97,
        h: 54
      },
      searchPill: {
        x: 662.55,
        y: 21,
        w: 500,
        h: 48
      },
      searchInput: {
        x: 705.55,
        y: 22,
        w: 413.55,
        h: 46
      },
      searchClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchKbd: {
        x: 1128.09,
        y: 34.75,
        w: 22.45,
        h: 20.5
      },
      stats: {
        x: 1603.7,
        y: 25,
        w: 146.3,
        h: 40
      },
      filterRail: {
        x: 677.67,
        y: 82,
        w: 564.64,
        h: 46
      },
      filterMore: {
        x: 683.67,
        y: 88,
        w: 99.5,
        h: 34
      },
      controls: {
        x: 1699,
        y: 1004,
        w: 201,
        h: 56
      },
      hint: {
        x: 667.38,
        y: 1028.81,
        w: 585.25,
        h: 39.19
      },
      dataNote: {
        x: 24,
        y: 1027.47,
        w: 380,
        h: 32.53
      },
      drawer: {
        x: 1942,
        y: 18,
        w: 432,
        h: 1044
      },
      filterPanel: {
        x: 1458,
        y: 142,
        w: 440,
        h: 729.3
      },
      filterDone: {
        x: 1831,
        y: 824.3,
        w: 52,
        h: 34
      },
      filterClear: {
        x: 1749,
        y: 824.3,
        w: 76,
        h: 34
      },
      filterResult: {
        x: 1477,
        y: 833.25,
        w: 133.05,
        h: 16.09
      },
      searchResults: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchItem0: null,
      drawerScroll: {
        x: 1943,
        y: 19,
        w: 430,
        h: 1042
      },
      dHero: null,
      dBadges: null,
      dFacts: null,
      dActor: null,
      dQuote: null,
      dCard: null,
      edgeTitle: null,
      edgePeople: null,
      edgeDetail: null
    },
    nodes: {
      steve: {
        shortName: "\u7F8E\u56FD\u961F\u957F",
        cx: 344.5,
        cy: 259,
        r: 38.4,
        haloR: 80,
        labelBox: {
          x: 309.5,
          y: 308.9,
          w: 69.9,
          h: 22
        },
        faction: ""
      },
      peggy: {
        shortName: "\u4F69\u59EC\xB7\u5361\u7279",
        cx: 458.8,
        cy: 201.5,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 423.1,
          y: 243.3,
          w: 71,
          h: 21
        },
        faction: ""
      },
      thor: {
        shortName: "\u96F7\u795E",
        cx: 558.9,
        cy: 290,
        r: 38.4,
        haloR: 80,
        labelBox: {
          x: 541.9,
          y: 339.9,
          w: 34,
          h: 22
        },
        faction: ""
      },
      tony: {
        shortName: "\u94A2\u94C1\u4FA0",
        cx: 361.4,
        cy: 391,
        r: 35.8,
        haloR: 73.1,
        labelBox: {
          x: 335.9,
          y: 438,
          w: 50.6,
          h: 21
        },
        faction: ""
      },
      hulk: {
        shortName: "\u6D69\u514B",
        cx: 518.1,
        cy: 418.1,
        r: 37.1,
        haloR: 75.8,
        labelBox: {
          x: 500.8,
          y: 466.4,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      sam: {
        shortName: "\u730E\u9E70",
        cx: 413,
        cy: 703.2,
        r: 37.1,
        haloR: 77.4,
        labelBox: {
          x: 395,
          y: 751.8,
          w: 35,
          h: 22
        },
        faction: ""
      },
      bucky: {
        shortName: "\u51AC\u5175",
        cx: 534.3,
        cy: 655,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 517,
          y: 700.7,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      yelena: {
        shortName: "\u4E8C\u4EE3\u9ED1\u5BE1\u5987",
        cx: 676.2,
        cy: 644.7,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 635.4,
          y: 690.5,
          w: 81.6,
          h: 21
        },
        faction: ""
      },
      scott: {
        shortName: "\u8681\u4EBA",
        cx: 320.1,
        cy: 803.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 302.8,
          y: 846.4,
          w: 34.3,
          h: 21
        },
        faction: ""
      },
      shang: {
        shortName: "\u5C1A\u6C14",
        cx: 501.8,
        cy: 797.2,
        r: 33.3,
        haloR: 67.8,
        labelBox: {
          x: 485.5,
          y: 841.6,
          w: 33.3,
          h: 21
        },
        faction: ""
      },
      shuri: {
        shortName: "\u9ED1\u8C79",
        cx: 624.3,
        cy: 769.9,
        r: 33.3,
        haloR: 67.8,
        labelBox: {
          x: 608,
          y: 814.3,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      mbaku: {
        shortName: "\u59C6\u5DF4\u5E93",
        cx: 768.2,
        cy: 829.3,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 742.7,
          y: 872.4,
          w: 50,
          h: 21
        },
        faction: ""
      },
      sentry: {
        shortName: "\u54E8\u5175",
        cx: 565.4,
        cy: 908.2,
        r: 35.8,
        haloR: 73.1,
        labelBox: {
          x: 549.1,
          y: 955.2,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      strange: {
        shortName: "\u5947\u5F02\u535A\u58EB",
        cx: 244.7,
        cy: 449.6,
        r: 35.8,
        haloR: 74.6,
        labelBox: {
          x: 210.7,
          y: 496.9,
          w: 67.9,
          h: 22
        },
        faction: ""
      },
      wanda: {
        shortName: "\u7EEF\u7EA2\u5973\u5DEB",
        cx: 300,
        cy: 567.9,
        r: 35.8,
        haloR: 74.6,
        labelBox: {
          x: 265,
          y: 615.2,
          w: 69.9,
          h: 22
        },
        faction: ""
      },
      loki: {
        shortName: "\u6D1B\u57FA",
        cx: 857.1,
        cy: 204.3,
        r: 38.4,
        haloR: 80,
        labelBox: {
          x: 839.1,
          y: 254.1,
          w: 36,
          h: 22
        },
        faction: ""
      },
      mobius: {
        shortName: "\u83AB\u6BD4\u4E4C\u65AF",
        cx: 1046,
        cy: 245.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1013.3,
          y: 286.9,
          w: 66,
          h: 21
        },
        faction: ""
      },
      quill: {
        shortName: "\u661F\u7235",
        cx: 1448.5,
        cy: 246.6,
        r: 34.6,
        haloR: 72,
        labelBox: {
          x: 1430.6,
          y: 292.6,
          w: 35,
          h: 22
        },
        faction: ""
      },
      gamora: {
        shortName: "\u5361\u9B54\u62C9",
        cx: 1610,
        cy: 196.9,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1585.5,
          y: 240,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      rocket: {
        shortName: "\u706B\u7BAD\u6D63\u718A",
        cx: 1675.2,
        cy: 299.5,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1642.6,
          y: 341.4,
          w: 65.3,
          h: 21
        },
        faction: ""
      },
      nebula: {
        shortName: "\u661F\u4E91",
        cx: 1574.4,
        cy: 365.2,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1557.1,
          y: 407.1,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      carol: {
        shortName: "\u60CA\u5947\u961F\u957F",
        cx: 1355.1,
        cy: 375.9,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1321.4,
          y: 421.6,
          w: 67,
          h: 21
        },
        faction: ""
      },
      reed: {
        shortName: "\u795E\u5947\u5148\u751F",
        cx: 1400.3,
        cy: 625.5,
        r: 38.4,
        haloR: 80,
        labelBox: {
          x: 1365.4,
          y: 675.3,
          w: 68.9,
          h: 22
        },
        faction: ""
      },
      sue: {
        shortName: "\u9690\u5F62\u5973",
        cx: 1548.7,
        cy: 617.7,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 1524.3,
          y: 663.4,
          w: 49,
          h: 21
        },
        faction: ""
      },
      johnny: {
        shortName: "\u9739\u96F3\u706B",
        cx: 1678,
        cy: 666.2,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1652.5,
          y: 709.4,
          w: 50,
          h: 21
        },
        faction: ""
      },
      ben: {
        shortName: "\u77F3\u5934\u4EBA",
        cx: 1592.7,
        cy: 754.6,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1568.2,
          y: 797.7,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      xavier: {
        shortName: "X\u6559\u6388",
        cx: 1210.8,
        cy: 845.2,
        r: 37.1,
        haloR: 77.4,
        labelBox: {
          x: 1187.1,
          y: 893.8,
          w: 47.3,
          h: 22
        },
        faction: ""
      },
      magneto: {
        shortName: "\u4E07\u78C1\u738B",
        cx: 1122.4,
        cy: 745.7,
        r: 37.1,
        haloR: 77.4,
        labelBox: {
          x: 1095.9,
          y: 794.2,
          w: 51.9,
          h: 22
        },
        faction: ""
      },
      cyclops: {
        shortName: "\u956D\u5C04\u773C",
        cx: 1306.5,
        cy: 752.7,
        r: 37.1,
        haloR: 77.4,
        labelBox: {
          x: 1280,
          y: 801.2,
          w: 52.9,
          h: 22
        },
        faction: ""
      },
      mystique: {
        shortName: "\u9B54\u5F62\u5973",
        cx: 1328.4,
        cy: 892.4,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1302.9,
          y: 934.3,
          w: 50,
          h: 21
        },
        faction: ""
      },
      nightcrawler: {
        shortName: "\u84DD\u9B54\u9B3C",
        cx: 1448.7,
        cy: 890.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1424.2,
          y: 932,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      beast: {
        shortName: "\u91CE\u517D",
        cx: 1680.4,
        cy: 838.8,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1664,
          y: 880.7,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      gambit: {
        shortName: "\u724C\u7687",
        cx: 1570.2,
        cy: 890.3,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1552.9,
          y: 933.5,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      doom: {
        shortName: "\u6BC1\u706D\u535A\u58EB",
        cx: 1017.3,
        cy: 516,
        r: 44.8,
        haloR: 93.3,
        labelBox: {
          x: 983.3,
          y: 572.2,
          w: 67.9,
          h: 22
        },
        faction: ""
      },
      namor: {
        shortName: "\u7EB3\u6469",
        cx: 988.2,
        cy: 676.9,
        r: 34.6,
        haloR: 70.5,
        labelBox: {
          x: 970.9,
          y: 722.6,
          w: 34.3,
          h: 21
        },
        faction: ""
      }
    },
    edge10: {
      pts: [
        [
          558.9,
          290
        ],
        [
          563.6,
          287.8
        ],
        [
          568.2,
          285.5
        ],
        [
          572.9,
          283.3
        ],
        [
          577.7,
          281.1
        ],
        [
          582.4,
          279
        ],
        [
          587.1,
          276.8
        ],
        [
          591.9,
          274.7
        ],
        [
          596.6,
          272.6
        ],
        [
          601.4,
          270.6
        ],
        [
          606.2,
          268.6
        ],
        [
          611,
          266.6
        ],
        [
          615.8,
          264.6
        ],
        [
          620.6,
          262.7
        ],
        [
          625.5,
          260.7
        ],
        [
          630.3,
          258.9
        ],
        [
          635.2,
          257
        ],
        [
          640.1,
          255.2
        ],
        [
          644.9,
          253.4
        ],
        [
          649.8,
          251.6
        ],
        [
          654.7,
          249.9
        ],
        [
          659.6,
          248.1
        ],
        [
          664.5,
          246.5
        ],
        [
          669.5,
          244.8
        ],
        [
          674.4,
          243.2
        ],
        [
          679.4,
          241.6
        ],
        [
          684.3,
          240
        ],
        [
          689.3,
          238.5
        ],
        [
          694.3,
          237
        ],
        [
          699.2,
          235.5
        ],
        [
          704.2,
          234
        ],
        [
          709.2,
          232.6
        ],
        [
          714.2,
          231.2
        ],
        [
          719.3,
          229.9
        ],
        [
          724.3,
          228.5
        ],
        [
          729.3,
          227.2
        ],
        [
          734.4,
          225.9
        ],
        [
          739.4,
          224.7
        ],
        [
          744.5,
          223.5
        ],
        [
          749.5,
          222.3
        ],
        [
          754.6,
          221.2
        ],
        [
          759.7,
          220
        ],
        [
          764.7,
          218.9
        ],
        [
          769.8,
          217.9
        ],
        [
          774.9,
          216.8
        ],
        [
          780,
          215.8
        ],
        [
          785.1,
          214.8
        ],
        [
          790.2,
          213.9
        ],
        [
          795.4,
          213
        ],
        [
          800.5,
          212.1
        ],
        [
          805.6,
          211.2
        ],
        [
          810.7,
          210.4
        ],
        [
          815.9,
          209.6
        ],
        [
          821,
          208.8
        ],
        [
          826.2,
          208.1
        ],
        [
          831.3,
          207.4
        ],
        [
          836.5,
          206.7
        ],
        [
          841.6,
          206.1
        ],
        [
          846.8,
          205.4
        ],
        [
          852,
          204.8
        ],
        [
          857.1,
          204.3
        ]
      ],
      label: {
        x: 890.39,
        y: 514.43,
        w: 107.52,
        h: 30.72
      }
    },
    statsText: "35 \u4EBA\u7269 \xB7 86 \u6761\u5173\u7CFB",
    searchValue: "",
    searchMatches: [],
    filterResult: "\u547D\u4E2D 35 / 35 \u4EBA \xB7 86 \u6761\u5173\u7CFB",
    chips: [
      {
        facet: "factions",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 1477,
          y: 271.48,
          w: 50,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "founders",
        label: "\u521D\u4EE3\u590D\u4EC7\u80054",
        on: false,
        box: {
          x: 1533,
          y: 271.48,
          w: 109.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "avengers",
        label: "\u73B0\u5F79\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 1648.56,
          y: 271.48,
          w: 109.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "newavengers",
        label: "\u65B0\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 1764.13,
          y: 271.48,
          w: 97.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "xmen",
        label: "X\u6218\u8B667",
        on: false,
        box: {
          x: 1477,
          y: 309.48,
          w: 80.95,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "f4",
        label: "\u795E\u5947\u56DB\u4FA04",
        on: false,
        box: {
          x: 1563.95,
          y: 309.48,
          w: 97.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "cosmic",
        label: "\u592A\u7A7A\u7EBF5",
        on: false,
        box: {
          x: 1667.52,
          y: 309.48,
          w: 85.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "mystic",
        label: "\u9B54\u6CD5\u7EBF2",
        on: false,
        box: {
          x: 1759.08,
          y: 309.48,
          w: 85.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "multiverse",
        label: "\u591A\u5143\u5B87\u5B99 / TVA2",
        on: false,
        box: {
          x: 1477,
          y: 347.48,
          w: 130.14,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "wakanda",
        label: "\u74E6\u574E\u8FBE2",
        on: false,
        box: {
          x: 1613.14,
          y: 347.48,
          w: 85.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "villains",
        label: "\u53CD\u6D3E / \u5854\u6D1B\u574E2",
        on: false,
        box: {
          x: 1704.7,
          y: 347.48,
          w: 120.38,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "shield",
        label: "\u795E\u76FE\u5C40 / \u9000\u4F11\u7EBF1",
        on: false,
        box: {
          x: 1477,
          y: 385.48,
          w: 132.38,
          h: 32
        }
      },
      {
        facet: "life",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 1477,
          y: 526.42,
          w: 50,
          h: 32
        }
      },
      {
        facet: "life",
        value: "alive",
        label: "\u5B58\u6D3B33",
        on: false,
        box: {
          x: 1533,
          y: 526.42,
          w: 79.11,
          h: 32
        }
      },
      {
        facet: "life",
        value: "dead",
        label: "\u5DF2\u727A\u72721",
        on: false,
        box: {
          x: 1618.11,
          y: 526.42,
          w: 85.56,
          h: 32
        }
      },
      {
        facet: "life",
        value: "variant",
        label: "\u53D8\u4F53\u5B58\u6D3B1",
        on: false,
        box: {
          x: 1709.67,
          y: 526.42,
          w: 97.56,
          h: 32
        }
      },
      {
        facet: "era",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 1477,
          y: 649.11,
          w: 50,
          h: 32
        }
      },
      {
        facet: "era",
        value: "classic",
        label: "2000-2011\u5F00\u5C71\u671F13",
        on: false,
        box: {
          x: 1533,
          y: 649.11,
          w: 146.36,
          h: 32
        }
      },
      {
        facet: "era",
        value: "saga",
        label: "2012-2019\u65E0\u9650\u4F20\u594711",
        on: false,
        box: {
          x: 1685.36,
          y: 649.11,
          w: 158.36,
          h: 32
        }
      },
      {
        facet: "era",
        value: "modern",
        label: "2021-2026\u591A\u5143\u5B87\u5B99\u65B0\u7AE011",
        on: false,
        box: {
          x: 1477,
          y: 687.11,
          w: 182.36,
          h: 32
        }
      },
      {
        facet: "release",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 1477,
          y: 766.3,
          w: 50,
          h: 32
        }
      },
      {
        facet: "release",
        value: "confirmed",
        label: "\u5B98\u5BA3\u4E3B\u6F1426",
        on: false,
        box: {
          x: 1533,
          y: 766.3,
          w: 103.11,
          h: 32
        }
      },
      {
        facet: "release",
        value: "teased",
        label: "\u5F69\u86CB\u7EBF\u7D224",
        on: false,
        box: {
          x: 1642.11,
          y: 766.3,
          w: 97.56,
          h: 32
        }
      },
      {
        facet: "release",
        value: "unannounced",
        label: "\u672A\u5B98\u5BA35",
        on: false,
        box: {
          x: 1745.67,
          y: 766.3,
          w: 85.56,
          h: 32
        }
      }
    ],
    visibleNodes: [
      "steve",
      "peggy",
      "thor",
      "tony",
      "hulk",
      "sam",
      "bucky",
      "yelena",
      "scott",
      "shang",
      "shuri",
      "mbaku",
      "sentry",
      "strange",
      "wanda",
      "loki",
      "mobius",
      "quill",
      "gamora",
      "rocket",
      "nebula",
      "carol",
      "reed",
      "sue",
      "johnny",
      "ben",
      "xavier",
      "magneto",
      "cyclops",
      "mystique",
      "nightcrawler",
      "beast",
      "gambit",
      "doom",
      "namor"
    ],
    drawerText: "",
    drawerOpen: false,
    filterRailChips: [],
    bodyClasses: "filter-open"
  },
  filterXmenPanel: {
    boxes: {
      brand: {
        x: 170,
        y: 18,
        w: 265.97,
        h: 54
      },
      searchPill: {
        x: 656.7,
        y: 21,
        w: 500,
        h: 48
      },
      searchInput: {
        x: 699.7,
        y: 22,
        w: 413.55,
        h: 46
      },
      searchClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchKbd: {
        x: 1122.25,
        y: 34.75,
        w: 22.45,
        h: 20.5
      },
      stats: {
        x: 1586.17,
        y: 25,
        w: 163.83,
        h: 40
      },
      filterRail: {
        x: 799.84,
        y: 82,
        w: 320.31,
        h: 46
      },
      filterMore: {
        x: 805.84,
        y: 88,
        w: 122.5,
        h: 34
      },
      controls: {
        x: 1699,
        y: 1004,
        w: 201,
        h: 56
      },
      hint: {
        x: 667.38,
        y: 1028.81,
        w: 585.25,
        h: 39.19
      },
      dataNote: {
        x: 24,
        y: 1027.47,
        w: 380,
        h: 32.53
      },
      drawer: {
        x: 1942,
        y: 18,
        w: 432,
        h: 1044
      },
      filterPanel: {
        x: 1458,
        y: 142,
        w: 440,
        h: 729.3
      },
      filterDone: {
        x: 1831,
        y: 824.3,
        w: 52,
        h: 34
      },
      filterClear: {
        x: 1749,
        y: 824.3,
        w: 76,
        h: 34
      },
      filterResult: {
        x: 1477,
        y: 833.25,
        w: 126.44,
        h: 16.09
      },
      searchResults: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchItem0: null,
      drawerScroll: {
        x: 1943,
        y: 19,
        w: 430,
        h: 1042
      },
      dHero: null,
      dBadges: null,
      dFacts: null,
      dActor: null,
      dQuote: null,
      dCard: null,
      edgeTitle: null,
      edgePeople: null,
      edgeDetail: null
    },
    nodes: {
      steve: {
        shortName: "\u7F8E\u56FD\u961F\u957F",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      peggy: {
        shortName: "\u4F69\u59EC\xB7\u5361\u7279",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      thor: {
        shortName: "\u96F7\u795E",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      tony: {
        shortName: "\u94A2\u94C1\u4FA0",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      hulk: {
        shortName: "\u6D69\u514B",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      sam: {
        shortName: "\u730E\u9E70",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      bucky: {
        shortName: "\u51AC\u5175",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      yelena: {
        shortName: "\u4E8C\u4EE3\u9ED1\u5BE1\u5987",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      scott: {
        shortName: "\u8681\u4EBA",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      shang: {
        shortName: "\u5C1A\u6C14",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      shuri: {
        shortName: "\u9ED1\u8C79",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      mbaku: {
        shortName: "\u59C6\u5DF4\u5E93",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      sentry: {
        shortName: "\u54E8\u5175",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      strange: {
        shortName: "\u5947\u5F02\u535A\u58EB",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      wanda: {
        shortName: "\u7EEF\u7EA2\u5973\u5DEB",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      loki: {
        shortName: "\u6D1B\u57FA",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      mobius: {
        shortName: "\u83AB\u6BD4\u4E4C\u65AF",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      quill: {
        shortName: "\u661F\u7235",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      gamora: {
        shortName: "\u5361\u9B54\u62C9",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      rocket: {
        shortName: "\u706B\u7BAD\u6D63\u718A",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      nebula: {
        shortName: "\u661F\u4E91",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      carol: {
        shortName: "\u60CA\u5947\u961F\u957F",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      reed: {
        shortName: "\u795E\u5947\u5148\u751F",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      sue: {
        shortName: "\u9690\u5F62\u5973",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      johnny: {
        shortName: "\u9739\u96F3\u706B",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      ben: {
        shortName: "\u77F3\u5934\u4EBA",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      xavier: {
        shortName: "X\u6559\u6388",
        cx: 534.6,
        cy: 580.8,
        r: 37.1,
        haloR: 73.7,
        labelBox: {
          x: 510.9,
          y: 629.4,
          w: 47.3,
          h: 22
        },
        faction: ""
      },
      magneto: {
        shortName: "\u4E07\u78C1\u738B",
        cx: 446.2,
        cy: 481.3,
        r: 37.1,
        haloR: 73.7,
        labelBox: {
          x: 419.8,
          y: 529.9,
          w: 51.9,
          h: 22
        },
        faction: ""
      },
      cyclops: {
        shortName: "\u956D\u5C04\u773C",
        cx: 630.3,
        cy: 488.3,
        r: 37.1,
        haloR: 73.7,
        labelBox: {
          x: 603.8,
          y: 536.9,
          w: 52.9,
          h: 22
        },
        faction: ""
      },
      mystique: {
        shortName: "\u9B54\u5F62\u5973",
        cx: 652.2,
        cy: 628.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 626.7,
          y: 669.9,
          w: 50,
          h: 21
        },
        faction: ""
      },
      nightcrawler: {
        shortName: "\u84DD\u9B54\u9B3C",
        cx: 772.5,
        cy: 625.7,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 748,
          y: 667.6,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      beast: {
        shortName: "\u91CE\u517D",
        cx: 1004.2,
        cy: 574.4,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 987.9,
          y: 616.3,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      gambit: {
        shortName: "\u724C\u7687",
        cx: 894.1,
        cy: 626,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 876.7,
          y: 669.1,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      doom: {
        shortName: "\u6BC1\u706D\u535A\u58EB",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      namor: {
        shortName: "\u7EB3\u6469",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      }
    },
    edge10: {
      pts: [
        [
          -117.3,
          25.7
        ],
        [
          -112.6,
          23.4
        ],
        [
          -107.9,
          21.2
        ],
        [
          -103.2,
          18.9
        ],
        [
          -98.5,
          16.7
        ],
        [
          -93.8,
          14.6
        ],
        [
          -89,
          12.5
        ],
        [
          -84.3,
          10.3
        ],
        [
          -79.5,
          8.3
        ],
        [
          -74.8,
          6.2
        ],
        [
          -70,
          4.2
        ],
        [
          -65.2,
          2.2
        ],
        [
          -60.4,
          0.2
        ],
        [
          -55.5,
          -1.7
        ],
        [
          -50.7,
          -3.6
        ],
        [
          -45.9,
          -5.5
        ],
        [
          -41,
          -7.4
        ],
        [
          -36.1,
          -9.2
        ],
        [
          -31.3,
          -11
        ],
        [
          -26.4,
          -12.8
        ],
        [
          -21.5,
          -14.5
        ],
        [
          -16.6,
          -16.2
        ],
        [
          -11.6,
          -17.9
        ],
        [
          -6.7,
          -19.6
        ],
        [
          -1.8,
          -21.2
        ],
        [
          3.2,
          -22.8
        ],
        [
          8.1,
          -24.3
        ],
        [
          13.1,
          -25.9
        ],
        [
          18.1,
          -27.4
        ],
        [
          23.1,
          -28.9
        ],
        [
          28,
          -30.3
        ],
        [
          33,
          -31.8
        ],
        [
          38.1,
          -33.1
        ],
        [
          43.1,
          -34.5
        ],
        [
          48.1,
          -35.8
        ],
        [
          53.1,
          -37.1
        ],
        [
          58.2,
          -38.4
        ],
        [
          63.2,
          -39.7
        ],
        [
          68.3,
          -40.9
        ],
        [
          73.3,
          -42.1
        ],
        [
          78.4,
          -43.2
        ],
        [
          83.5,
          -44.3
        ],
        [
          88.6,
          -45.4
        ],
        [
          93.7,
          -46.5
        ],
        [
          98.7,
          -47.5
        ],
        [
          103.8,
          -48.5
        ],
        [
          109,
          -49.5
        ],
        [
          114.1,
          -50.5
        ],
        [
          119.2,
          -51.4
        ],
        [
          124.3,
          -52.3
        ],
        [
          129.4,
          -53.1
        ],
        [
          134.6,
          -54
        ],
        [
          139.7,
          -54.8
        ],
        [
          144.8,
          -55.5
        ],
        [
          150,
          -56.3
        ],
        [
          155.1,
          -57
        ],
        [
          160.3,
          -57.6
        ],
        [
          165.5,
          -58.3
        ],
        [
          170.6,
          -58.9
        ],
        [
          175.8,
          -59.5
        ],
        [
          180.9,
          -60.1
        ]
      ],
      label: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      }
    },
    statsText: "7 / 35 \u4EBA\u7269 \xB7 13 \u6761\u5173\u7CFB",
    searchValue: "",
    searchMatches: [],
    filterResult: "\u547D\u4E2D 7 / 35 \u4EBA \xB7 13 \u6761\u5173\u7CFB",
    chips: [
      {
        facet: "factions",
        value: "__all",
        label: "\u4E0D\u9650",
        on: false,
        box: {
          x: 1477,
          y: 271.48,
          w: 50,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "founders",
        label: "\u521D\u4EE3\u590D\u4EC7\u80054",
        on: false,
        box: {
          x: 1533,
          y: 271.48,
          w: 109.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "avengers",
        label: "\u73B0\u5F79\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 1648.56,
          y: 271.48,
          w: 109.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "newavengers",
        label: "\u65B0\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 1764.13,
          y: 271.48,
          w: 97.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "xmen",
        label: "X\u6218\u8B667",
        on: true,
        box: {
          x: 1477,
          y: 309.48,
          w: 80.95,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "f4",
        label: "\u795E\u5947\u56DB\u4FA04",
        on: false,
        box: {
          x: 1563.95,
          y: 309.48,
          w: 97.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "cosmic",
        label: "\u592A\u7A7A\u7EBF5",
        on: false,
        box: {
          x: 1667.52,
          y: 309.48,
          w: 85.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "mystic",
        label: "\u9B54\u6CD5\u7EBF2",
        on: false,
        box: {
          x: 1759.08,
          y: 309.48,
          w: 85.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "multiverse",
        label: "\u591A\u5143\u5B87\u5B99 / TVA2",
        on: false,
        box: {
          x: 1477,
          y: 347.48,
          w: 130.14,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "wakanda",
        label: "\u74E6\u574E\u8FBE2",
        on: false,
        box: {
          x: 1613.14,
          y: 347.48,
          w: 85.56,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "villains",
        label: "\u53CD\u6D3E / \u5854\u6D1B\u574E2",
        on: false,
        box: {
          x: 1704.7,
          y: 347.48,
          w: 120.38,
          h: 32
        }
      },
      {
        facet: "factions",
        value: "shield",
        label: "\u795E\u76FE\u5C40 / \u9000\u4F11\u7EBF1",
        on: false,
        box: {
          x: 1477,
          y: 385.48,
          w: 132.38,
          h: 32
        }
      },
      {
        facet: "life",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 1477,
          y: 526.42,
          w: 50,
          h: 32
        }
      },
      {
        facet: "life",
        value: "alive",
        label: "\u5B58\u6D3B33",
        on: false,
        box: {
          x: 1533,
          y: 526.42,
          w: 79.11,
          h: 32
        }
      },
      {
        facet: "life",
        value: "dead",
        label: "\u5DF2\u727A\u72721",
        on: false,
        box: {
          x: 1618.11,
          y: 526.42,
          w: 85.56,
          h: 32
        }
      },
      {
        facet: "life",
        value: "variant",
        label: "\u53D8\u4F53\u5B58\u6D3B1",
        on: false,
        box: {
          x: 1709.67,
          y: 526.42,
          w: 97.56,
          h: 32
        }
      },
      {
        facet: "era",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 1477,
          y: 649.11,
          w: 50,
          h: 32
        }
      },
      {
        facet: "era",
        value: "classic",
        label: "2000-2011\u5F00\u5C71\u671F13",
        on: false,
        box: {
          x: 1533,
          y: 649.11,
          w: 146.36,
          h: 32
        }
      },
      {
        facet: "era",
        value: "saga",
        label: "2012-2019\u65E0\u9650\u4F20\u594711",
        on: false,
        box: {
          x: 1685.36,
          y: 649.11,
          w: 158.36,
          h: 32
        }
      },
      {
        facet: "era",
        value: "modern",
        label: "2021-2026\u591A\u5143\u5B87\u5B99\u65B0\u7AE011",
        on: false,
        box: {
          x: 1477,
          y: 687.11,
          w: 182.36,
          h: 32
        }
      },
      {
        facet: "release",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 1477,
          y: 766.3,
          w: 50,
          h: 32
        }
      },
      {
        facet: "release",
        value: "confirmed",
        label: "\u5B98\u5BA3\u4E3B\u6F1426",
        on: false,
        box: {
          x: 1533,
          y: 766.3,
          w: 103.11,
          h: 32
        }
      },
      {
        facet: "release",
        value: "teased",
        label: "\u5F69\u86CB\u7EBF\u7D224",
        on: false,
        box: {
          x: 1642.11,
          y: 766.3,
          w: 97.56,
          h: 32
        }
      },
      {
        facet: "release",
        value: "unannounced",
        label: "\u672A\u5B98\u5BA35",
        on: false,
        box: {
          x: 1745.67,
          y: 766.3,
          w: 85.56,
          h: 32
        }
      }
    ],
    visibleNodes: [
      "xavier",
      "magneto",
      "cyclops",
      "mystique",
      "nightcrawler",
      "beast",
      "gambit"
    ],
    drawerText: "",
    drawerOpen: false,
    filterRailChips: [
      "\u9635\u8425 X\u6218\u8B66 \xD7"
    ],
    bodyClasses: "filter-open"
  },
  filteredXmen: {
    boxes: {
      brand: {
        x: 170,
        y: 18,
        w: 265.97,
        h: 54
      },
      searchPill: {
        x: 656.7,
        y: 21,
        w: 500,
        h: 48
      },
      searchInput: {
        x: 699.7,
        y: 22,
        w: 413.55,
        h: 46
      },
      searchClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchKbd: {
        x: 1122.25,
        y: 34.75,
        w: 22.45,
        h: 20.5
      },
      stats: {
        x: 1586.17,
        y: 25,
        w: 163.83,
        h: 40
      },
      filterRail: {
        x: 799.84,
        y: 82,
        w: 320.31,
        h: 46
      },
      filterMore: {
        x: 805.84,
        y: 88,
        w: 122.5,
        h: 34
      },
      controls: {
        x: 1699,
        y: 1004,
        w: 201,
        h: 56
      },
      hint: {
        x: 667.38,
        y: 1028.81,
        w: 585.25,
        h: 39.19
      },
      dataNote: {
        x: 24,
        y: 1027.47,
        w: 380,
        h: 32.53
      },
      drawer: {
        x: 1942,
        y: 18,
        w: 432,
        h: 1044
      },
      filterPanel: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterDone: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterResult: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchResults: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchItem0: null,
      drawerScroll: {
        x: 1943,
        y: 19,
        w: 430,
        h: 1042
      },
      dHero: null,
      dBadges: null,
      dFacts: null,
      dActor: null,
      dQuote: null,
      dCard: null,
      edgeTitle: null,
      edgePeople: null,
      edgeDetail: null
    },
    nodes: {
      steve: {
        shortName: "\u7F8E\u56FD\u961F\u957F",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      peggy: {
        shortName: "\u4F69\u59EC\xB7\u5361\u7279",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      thor: {
        shortName: "\u96F7\u795E",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      tony: {
        shortName: "\u94A2\u94C1\u4FA0",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      hulk: {
        shortName: "\u6D69\u514B",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      sam: {
        shortName: "\u730E\u9E70",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      bucky: {
        shortName: "\u51AC\u5175",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      yelena: {
        shortName: "\u4E8C\u4EE3\u9ED1\u5BE1\u5987",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      scott: {
        shortName: "\u8681\u4EBA",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      shang: {
        shortName: "\u5C1A\u6C14",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      shuri: {
        shortName: "\u9ED1\u8C79",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      mbaku: {
        shortName: "\u59C6\u5DF4\u5E93",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      sentry: {
        shortName: "\u54E8\u5175",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      strange: {
        shortName: "\u5947\u5F02\u535A\u58EB",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      wanda: {
        shortName: "\u7EEF\u7EA2\u5973\u5DEB",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      loki: {
        shortName: "\u6D1B\u57FA",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      mobius: {
        shortName: "\u83AB\u6BD4\u4E4C\u65AF",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      quill: {
        shortName: "\u661F\u7235",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      gamora: {
        shortName: "\u5361\u9B54\u62C9",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      rocket: {
        shortName: "\u706B\u7BAD\u6D63\u718A",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      nebula: {
        shortName: "\u661F\u4E91",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      carol: {
        shortName: "\u60CA\u5947\u961F\u957F",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      reed: {
        shortName: "\u795E\u5947\u5148\u751F",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      sue: {
        shortName: "\u9690\u5F62\u5973",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      johnny: {
        shortName: "\u9739\u96F3\u706B",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      ben: {
        shortName: "\u77F3\u5934\u4EBA",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      xavier: {
        shortName: "X\u6559\u6388",
        cx: 772.6,
        cy: 583.8,
        r: 37.1,
        haloR: 77.3,
        labelBox: {
          x: 748.9,
          y: 632.4,
          w: 47.3,
          h: 22
        },
        faction: ""
      },
      magneto: {
        shortName: "\u4E07\u78C1\u738B",
        cx: 684.2,
        cy: 484.3,
        r: 37.1,
        haloR: 77.3,
        labelBox: {
          x: 657.8,
          y: 532.9,
          w: 51.9,
          h: 22
        },
        faction: ""
      },
      cyclops: {
        shortName: "\u956D\u5C04\u773C",
        cx: 868.3,
        cy: 491.3,
        r: 37.1,
        haloR: 77.3,
        labelBox: {
          x: 841.8,
          y: 539.9,
          w: 52.9,
          h: 22
        },
        faction: ""
      },
      mystique: {
        shortName: "\u9B54\u5F62\u5973",
        cx: 890.2,
        cy: 631.1,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 864.7,
          y: 672.9,
          w: 50,
          h: 21
        },
        faction: ""
      },
      nightcrawler: {
        shortName: "\u84DD\u9B54\u9B3C",
        cx: 1010.5,
        cy: 628.7,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 986,
          y: 670.6,
          w: 49.6,
          h: 21
        },
        faction: ""
      },
      beast: {
        shortName: "\u91CE\u517D",
        cx: 1242.2,
        cy: 577.4,
        r: 30.7,
        haloR: 62.7,
        labelBox: {
          x: 1225.9,
          y: 619.3,
          w: 32.6,
          h: 21
        },
        faction: ""
      },
      gambit: {
        shortName: "\u724C\u7687",
        cx: 1132.1,
        cy: 629,
        r: 32,
        haloR: 65.3,
        labelBox: {
          x: 1114.7,
          y: 672.1,
          w: 33.6,
          h: 21
        },
        faction: ""
      },
      doom: {
        shortName: "\u6BC1\u706D\u535A\u58EB",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      },
      namor: {
        shortName: "\u7EB3\u6469",
        cx: 0,
        cy: 0,
        r: 0,
        haloR: 0,
        labelBox: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        },
        faction: ""
      }
    },
    edge10: {
      pts: [
        [
          120.7,
          28.7
        ],
        [
          125.4,
          26.4
        ],
        [
          130.1,
          24.2
        ],
        [
          134.8,
          21.9
        ],
        [
          139.5,
          19.7
        ],
        [
          144.2,
          17.6
        ],
        [
          149,
          15.5
        ],
        [
          153.7,
          13.3
        ],
        [
          158.5,
          11.3
        ],
        [
          163.2,
          9.2
        ],
        [
          168,
          7.2
        ],
        [
          172.8,
          5.2
        ],
        [
          177.6,
          3.2
        ],
        [
          182.5,
          1.3
        ],
        [
          187.3,
          -0.6
        ],
        [
          192.1,
          -2.5
        ],
        [
          197,
          -4.4
        ],
        [
          201.9,
          -6.2
        ],
        [
          206.7,
          -8
        ],
        [
          211.6,
          -9.8
        ],
        [
          216.5,
          -11.5
        ],
        [
          221.4,
          -13.2
        ],
        [
          226.4,
          -14.9
        ],
        [
          231.3,
          -16.6
        ],
        [
          236.2,
          -18.2
        ],
        [
          241.2,
          -19.8
        ],
        [
          246.1,
          -21.3
        ],
        [
          251.1,
          -22.9
        ],
        [
          256.1,
          -24.4
        ],
        [
          261.1,
          -25.9
        ],
        [
          266,
          -27.3
        ],
        [
          271,
          -28.8
        ],
        [
          276.1,
          -30.1
        ],
        [
          281.1,
          -31.5
        ],
        [
          286.1,
          -32.8
        ],
        [
          291.1,
          -34.1
        ],
        [
          296.2,
          -35.4
        ],
        [
          301.2,
          -36.7
        ],
        [
          306.3,
          -37.9
        ],
        [
          311.3,
          -39.1
        ],
        [
          316.4,
          -40.2
        ],
        [
          321.5,
          -41.3
        ],
        [
          326.6,
          -42.4
        ],
        [
          331.7,
          -43.5
        ],
        [
          336.7,
          -44.5
        ],
        [
          341.8,
          -45.5
        ],
        [
          347,
          -46.5
        ],
        [
          352.1,
          -47.5
        ],
        [
          357.2,
          -48.4
        ],
        [
          362.3,
          -49.3
        ],
        [
          367.4,
          -50.1
        ],
        [
          372.6,
          -51
        ],
        [
          377.7,
          -51.8
        ],
        [
          382.8,
          -52.5
        ],
        [
          388,
          -53.3
        ],
        [
          393.1,
          -54
        ],
        [
          398.3,
          -54.6
        ],
        [
          403.5,
          -55.3
        ],
        [
          408.6,
          -55.9
        ],
        [
          413.8,
          -56.5
        ],
        [
          418.9,
          -57.1
        ]
      ],
      label: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      }
    },
    statsText: "7 / 35 \u4EBA\u7269 \xB7 13 \u6761\u5173\u7CFB",
    searchValue: "",
    searchMatches: [],
    filterResult: "\u547D\u4E2D 7 / 35 \u4EBA \xB7 13 \u6761\u5173\u7CFB",
    chips: [
      {
        facet: "factions",
        value: "__all",
        label: "\u4E0D\u9650",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "founders",
        label: "\u521D\u4EE3\u590D\u4EC7\u80054",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "avengers",
        label: "\u73B0\u5F79\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "newavengers",
        label: "\u65B0\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "xmen",
        label: "X\u6218\u8B667",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "f4",
        label: "\u795E\u5947\u56DB\u4FA04",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "cosmic",
        label: "\u592A\u7A7A\u7EBF5",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "mystic",
        label: "\u9B54\u6CD5\u7EBF2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "multiverse",
        label: "\u591A\u5143\u5B87\u5B99 / TVA2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "wakanda",
        label: "\u74E6\u574E\u8FBE2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "villains",
        label: "\u53CD\u6D3E / \u5854\u6D1B\u574E2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "shield",
        label: "\u795E\u76FE\u5C40 / \u9000\u4F11\u7EBF1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "alive",
        label: "\u5B58\u6D3B33",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "dead",
        label: "\u5DF2\u727A\u72721",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "variant",
        label: "\u53D8\u4F53\u5B58\u6D3B1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "classic",
        label: "2000-2011\u5F00\u5C71\u671F13",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "saga",
        label: "2012-2019\u65E0\u9650\u4F20\u594711",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "modern",
        label: "2021-2026\u591A\u5143\u5B87\u5B99\u65B0\u7AE011",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "confirmed",
        label: "\u5B98\u5BA3\u4E3B\u6F1426",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "teased",
        label: "\u5F69\u86CB\u7EBF\u7D224",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "unannounced",
        label: "\u672A\u5B98\u5BA35",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      }
    ],
    visibleNodes: [
      "xavier",
      "magneto",
      "cyclops",
      "mystique",
      "nightcrawler",
      "beast",
      "gambit"
    ],
    drawerText: "",
    drawerOpen: false,
    filterRailChips: [
      "\u9635\u8425 X\u6218\u8B66 \xD7"
    ],
    bodyClasses: ""
  },
  edge: {
    boxes: {
      brand: {
        x: 22,
        y: 18,
        w: 265.97,
        h: 54
      },
      searchPill: {
        x: 465.22,
        y: 21,
        w: 500,
        h: 48
      },
      searchInput: {
        x: 508.22,
        y: 22,
        w: 413.55,
        h: 46
      },
      searchClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchKbd: {
        x: 930.77,
        y: 34.75,
        w: 22.45,
        h: 20.5
      },
      stats: {
        x: 1307.7,
        y: 25,
        w: 146.3,
        h: 40
      },
      filterRail: {
        x: 455.67,
        y: 82,
        w: 564.64,
        h: 46
      },
      filterMore: {
        x: 461.67,
        y: 88,
        w: 99.5,
        h: 34
      },
      controls: {
        x: 1233,
        y: 1004,
        w: 201,
        h: 56
      },
      hint: {
        x: 667.38,
        y: 1028.81,
        w: 585.25,
        h: 39.19
      },
      dataNote: {
        x: 24,
        y: 1027.47,
        w: 380,
        h: 32.53
      },
      drawer: {
        x: 1470,
        y: 18,
        w: 432,
        h: 1044
      },
      filterPanel: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterDone: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterClear: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      filterResult: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchResults: {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      searchItem0: null,
      drawerScroll: {
        x: 1471,
        y: 19,
        w: 430,
        h: 1042
      },
      dHero: null,
      dBadges: null,
      dFacts: null,
      dActor: null,
      dQuote: null,
      dCard: {
        x: 1497,
        y: 307.33,
        w: 378,
        h: 188.19
      },
      edgeTitle: {
        x: 1497,
        y: 69,
        w: 340,
        h: 34.72
      },
      edgePeople: {
        x: 1497,
        y: 158.22,
        w: 378,
        h: 120.42
      },
      edgeDetail: {
        x: 1497,
        y: 307.33,
        w: 378,
        h: 188.19
      }
    },
    nodes: {
      steve: {
        shortName: "\u7F8E\u56FD\u961F\u957F",
        cx: 583.2,
        cy: 587,
        r: 32.4,
        haloR: 62.9,
        labelBox: {
          x: 553.5,
          y: 629.3,
          w: 59,
          h: 19
        },
        faction: ""
      },
      peggy: {
        shortName: "\u4F69\u59EC\xB7\u5361\u7279",
        cx: 679.7,
        cy: 538.4,
        r: 25.9,
        haloR: 52.9,
        labelBox: {
          x: 649.4,
          y: 573.1,
          w: 60.7,
          h: 18
        },
        faction: ""
      },
      thor: {
        shortName: "\u96F7\u795E",
        cx: 764.1,
        cy: 613.2,
        r: 36.6,
        haloR: 71.1,
        labelBox: {
          x: 749.8,
          y: 655.4,
          w: 28.7,
          h: 19
        },
        faction: ""
      },
      tony: {
        shortName: "\u94A2\u94C1\u4FA0",
        cx: 597.5,
        cy: 698.4,
        r: 30.2,
        haloR: 61.7,
        labelBox: {
          x: 575.8,
          y: 737.4,
          w: 43.5,
          h: 18
        },
        faction: ""
      },
      hulk: {
        shortName: "\u6D69\u514B",
        cx: 729.7,
        cy: 721.2,
        r: 31.3,
        haloR: 63.9,
        labelBox: {
          x: 714.9,
          y: 761.3,
          w: 29.8,
          h: 18
        },
        faction: ""
      },
      sam: {
        shortName: "\u730E\u9E70",
        cx: 641,
        cy: 961.8,
        r: 31.3,
        haloR: 60.8,
        labelBox: {
          x: 625.7,
          y: 1003,
          w: 29.7,
          h: 19
        },
        faction: ""
      },
      bucky: {
        shortName: "\u51AC\u5175",
        cx: 743.4,
        cy: 921.1,
        r: 29.2,
        haloR: 59.5,
        labelBox: {
          x: 728.6,
          y: 959,
          w: 28.8,
          h: 18
        },
        faction: ""
      },
      yelena: {
        shortName: "\u4E8C\u4EE3\u9ED1\u5BE1\u5987",
        cx: 863.1,
        cy: 912.5,
        r: 29.2,
        haloR: 59.5,
        labelBox: {
          x: 828.7,
          y: 950.4,
          w: 69.1,
          h: 18
        },
        faction: ""
      },
      scott: {
        shortName: "\u8681\u4EBA",
        cx: 562.7,
        cy: 1046.2,
        r: 27,
        haloR: 55.1,
        labelBox: {
          x: 547.9,
          y: 1082,
          w: 29.8,
          h: 18
        },
        faction: ""
      },
      shang: {
        shortName: "\u5C1A\u6C14",
        cx: 716,
        cy: 1041.1,
        r: 28.1,
        haloR: 57.2,
        labelBox: {
          x: 702.2,
          y: 1077.9,
          w: 28.8,
          h: 18
        },
        faction: ""
      },
      shuri: {
        shortName: "\u9ED1\u8C79",
        cx: 819.3,
        cy: 1018.1,
        r: 28.1,
        haloR: 57.2,
        labelBox: {
          x: 805.5,
          y: 1054.9,
          w: 27.8,
          h: 18
        },
        faction: ""
      },
      mbaku: {
        shortName: "\u59C6\u5DF4\u5E93",
        cx: 940.7,
        cy: 1068.2,
        r: 27,
        haloR: 55.1,
        labelBox: {
          x: 919.1,
          y: 1103.9,
          w: 42.5,
          h: 18
        },
        faction: ""
      },
      sentry: {
        shortName: "\u54E8\u5175",
        cx: 769.6,
        cy: 1134.8,
        r: 30.2,
        haloR: 61.7,
        labelBox: {
          x: 755.9,
          y: 1173.8,
          w: 27.8,
          h: 18
        },
        faction: ""
      },
      strange: {
        shortName: "\u5947\u5F02\u535A\u58EB",
        cx: 499,
        cy: 747.8,
        r: 30.2,
        haloR: 58.7,
        labelBox: {
          x: 470.3,
          y: 787.9,
          w: 57.3,
          h: 19
        },
        faction: ""
      },
      wanda: {
        shortName: "\u7EEF\u7EA2\u5973\u5DEB",
        cx: 545.6,
        cy: 847.6,
        r: 30.2,
        haloR: 58.7,
        labelBox: {
          x: 516,
          y: 887.7,
          w: 59,
          h: 19
        },
        faction: ""
      },
      loki: {
        shortName: "\u6D1B\u57FA",
        cx: 1015.7,
        cy: 540.8,
        r: 36.6,
        haloR: 71.1,
        labelBox: {
          x: 1000.4,
          y: 583.1,
          w: 30.3,
          h: 19
        },
        faction: ""
      },
      mobius: {
        shortName: "\u83AB\u6BD4\u4E4C\u65AF",
        cx: 1175.1,
        cy: 575.2,
        r: 25.9,
        haloR: 52.9,
        labelBox: {
          x: 1147.5,
          y: 609.9,
          w: 56.3,
          h: 18
        },
        faction: ""
      },
      quill: {
        shortName: "\u661F\u7235",
        cx: 1514.7,
        cy: 576.5,
        r: 29.2,
        haloR: 56.6,
        labelBox: {
          x: 1499.4,
          y: 615.5,
          w: 29.7,
          h: 19
        },
        faction: ""
      },
      gamora: {
        shortName: "\u5361\u9B54\u62C9",
        cx: 1651,
        cy: 534.6,
        r: 27,
        haloR: 55.1,
        labelBox: {
          x: 1630.3,
          y: 570.4,
          w: 42.5,
          h: 18
        },
        faction: ""
      },
      rocket: {
        shortName: "\u706B\u7BAD\u6D63\u718A",
        cx: 1706,
        cy: 621.2,
        r: 25.9,
        haloR: 52.9,
        labelBox: {
          x: 1677.4,
          y: 655.9,
          w: 57.3,
          h: 18
        },
        faction: ""
      },
      nebula: {
        shortName: "\u661F\u4E91",
        cx: 1620.9,
        cy: 676.6,
        r: 25.9,
        haloR: 52.9,
        labelBox: {
          x: 1606.1,
          y: 711.3,
          w: 28.8,
          h: 18
        },
        faction: ""
      },
      carol: {
        shortName: "\u60CA\u5947\u961F\u957F",
        cx: 1435.9,
        cy: 685.6,
        r: 29.2,
        haloR: 59.5,
        labelBox: {
          x: 1407.3,
          y: 723.5,
          w: 57.3,
          h: 18
        },
        faction: ""
      },
      reed: {
        shortName: "\u795E\u5947\u5148\u751F",
        cx: 1474.1,
        cy: 896.2,
        r: 32.4,
        haloR: 62.9,
        labelBox: {
          x: 1444.4,
          y: 938.4,
          w: 58.3,
          h: 19
        },
        faction: ""
      },
      sue: {
        shortName: "\u9690\u5F62\u5973",
        cx: 1599.3,
        cy: 889.6,
        r: 29.2,
        haloR: 59.5,
        labelBox: {
          x: 1578.6,
          y: 927.6,
          w: 41.5,
          h: 18
        },
        faction: ""
      },
      johnny: {
        shortName: "\u9739\u96F3\u706B",
        cx: 1708.4,
        cy: 930.6,
        r: 27,
        haloR: 55.1,
        labelBox: {
          x: 1686.7,
          y: 966.3,
          w: 43.5,
          h: 18
        },
        faction: ""
      },
      ben: {
        shortName: "\u77F3\u5934\u4EBA",
        cx: 1636.4,
        cy: 1005.1,
        r: 27,
        haloR: 55.1,
        labelBox: {
          x: 1615.7,
          y: 1040.9,
          w: 42.5,
          h: 18
        },
        faction: ""
      },
      xavier: {
        shortName: "X\u6559\u6388",
        cx: 1314.1,
        cy: 1081.6,
        r: 31.3,
        haloR: 60.8,
        labelBox: {
          x: 1294,
          y: 1122.8,
          w: 39.9,
          h: 19
        },
        faction: ""
      },
      magneto: {
        shortName: "\u4E07\u78C1\u738B",
        cx: 1239.6,
        cy: 997.6,
        r: 31.3,
        haloR: 60.8,
        labelBox: {
          x: 1217.1,
          y: 1038.8,
          w: 44,
          h: 19
        },
        faction: ""
      },
      cyclops: {
        shortName: "\u956D\u5C04\u773C",
        cx: 1394.9,
        cy: 1003.5,
        r: 31.3,
        haloR: 60.8,
        labelBox: {
          x: 1372.4,
          y: 1044.7,
          w: 44.6,
          h: 19
        },
        faction: ""
      },
      mystique: {
        shortName: "\u9B54\u5F62\u5973",
        cx: 1413.3,
        cy: 1121.5,
        r: 25.9,
        haloR: 52.9,
        labelBox: {
          x: 1391.7,
          y: 1156.1,
          w: 42.5,
          h: 18
        },
        faction: ""
      },
      nightcrawler: {
        shortName: "\u84DD\u9B54\u9B3C",
        cx: 1514.8,
        cy: 1119.5,
        r: 25.9,
        haloR: 52.9,
        labelBox: {
          x: 1493.2,
          y: 1154.2,
          w: 43.5,
          h: 18
        },
        faction: ""
      },
      beast: {
        shortName: "\u91CE\u517D",
        cx: 1710.4,
        cy: 1076.2,
        r: 25.9,
        haloR: 52.9,
        labelBox: {
          x: 1695.6,
          y: 1110.9,
          w: 29.8,
          h: 18
        },
        faction: ""
      },
      gambit: {
        shortName: "\u724C\u7687",
        cx: 1617.4,
        cy: 1119.7,
        r: 27,
        haloR: 55.1,
        labelBox: {
          x: 1602.7,
          y: 1155.5,
          w: 28.8,
          h: 18
        },
        faction: ""
      },
      doom: {
        shortName: "\u6BC1\u706D\u535A\u58EB",
        cx: 1150.9,
        cy: 803.8,
        r: 37.8,
        haloR: 73.4,
        labelBox: {
          x: 1122.2,
          y: 851.5,
          w: 57.3,
          h: 19
        },
        faction: ""
      },
      namor: {
        shortName: "\u7EB3\u6469",
        cx: 1126.3,
        cy: 939.6,
        r: 29.2,
        haloR: 59.5,
        labelBox: {
          x: 1111.6,
          y: 977.5,
          w: 29.8,
          h: 18
        },
        faction: ""
      }
    },
    edge10: {
      pts: [
        [
          764.1,
          613.2
        ],
        [
          768,
          611.3
        ],
        [
          772,
          609.4
        ],
        [
          776,
          607.5
        ],
        [
          779.9,
          605.7
        ],
        [
          783.9,
          603.8
        ],
        [
          787.9,
          602
        ],
        [
          791.9,
          600.3
        ],
        [
          796,
          598.5
        ],
        [
          800,
          596.8
        ],
        [
          804,
          595.1
        ],
        [
          808.1,
          593.4
        ],
        [
          812.1,
          591.7
        ],
        [
          816.2,
          590.1
        ],
        [
          820.3,
          588.5
        ],
        [
          824.4,
          586.9
        ],
        [
          828.5,
          585.3
        ],
        [
          832.6,
          583.8
        ],
        [
          836.7,
          582.2
        ],
        [
          840.8,
          580.8
        ],
        [
          845,
          579.3
        ],
        [
          849.1,
          577.8
        ],
        [
          853.3,
          576.4
        ],
        [
          857.4,
          575
        ],
        [
          861.6,
          573.6
        ],
        [
          865.7,
          572.3
        ],
        [
          869.9,
          571
        ],
        [
          874.1,
          569.7
        ],
        [
          878.3,
          568.4
        ],
        [
          882.5,
          567.2
        ],
        [
          886.7,
          565.9
        ],
        [
          891,
          564.7
        ],
        [
          895.2,
          563.6
        ],
        [
          899.4,
          562.4
        ],
        [
          903.7,
          561.3
        ],
        [
          907.9,
          560.2
        ],
        [
          912.2,
          559.1
        ],
        [
          916.4,
          558.1
        ],
        [
          920.7,
          557
        ],
        [
          924.9,
          556
        ],
        [
          929.2,
          555.1
        ],
        [
          933.5,
          554.1
        ],
        [
          937.8,
          553.2
        ],
        [
          942.1,
          552.3
        ],
        [
          946.4,
          551.4
        ],
        [
          950.7,
          550.6
        ],
        [
          955,
          549.7
        ],
        [
          959.3,
          548.9
        ],
        [
          963.6,
          548.2
        ],
        [
          968,
          547.4
        ],
        [
          972.3,
          546.7
        ],
        [
          976.6,
          546
        ],
        [
          980.9,
          545.3
        ],
        [
          985.3,
          544.7
        ],
        [
          989.6,
          544.1
        ],
        [
          994,
          543.5
        ],
        [
          998.3,
          542.9
        ],
        [
          1002.7,
          542.3
        ],
        [
          1007,
          541.8
        ],
        [
          1011.4,
          541.3
        ],
        [
          1015.7,
          540.8
        ]
      ],
      label: {
        x: 841.42,
        y: 552.93,
        w: 90.72,
        h: 25.92
      }
    },
    statsText: "35 \u4EBA\u7269 \xB7 86 \u6761\u5173\u7CFB",
    searchValue: "",
    searchMatches: [],
    filterResult: "\u547D\u4E2D 35 / 35 \u4EBA \xB7 86 \u6761\u5173\u7CFB",
    chips: [
      {
        facet: "factions",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "founders",
        label: "\u521D\u4EE3\u590D\u4EC7\u80054",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "avengers",
        label: "\u73B0\u5F79\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "newavengers",
        label: "\u65B0\u590D\u4EC7\u80053",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "xmen",
        label: "X\u6218\u8B667",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "f4",
        label: "\u795E\u5947\u56DB\u4FA04",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "cosmic",
        label: "\u592A\u7A7A\u7EBF5",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "mystic",
        label: "\u9B54\u6CD5\u7EBF2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "multiverse",
        label: "\u591A\u5143\u5B87\u5B99 / TVA2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "wakanda",
        label: "\u74E6\u574E\u8FBE2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "villains",
        label: "\u53CD\u6D3E / \u5854\u6D1B\u574E2",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "factions",
        value: "shield",
        label: "\u795E\u76FE\u5C40 / \u9000\u4F11\u7EBF1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "alive",
        label: "\u5B58\u6D3B33",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "dead",
        label: "\u5DF2\u727A\u72721",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "life",
        value: "variant",
        label: "\u53D8\u4F53\u5B58\u6D3B1",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "classic",
        label: "2000-2011\u5F00\u5C71\u671F13",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "saga",
        label: "2012-2019\u65E0\u9650\u4F20\u594711",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "era",
        value: "modern",
        label: "2021-2026\u591A\u5143\u5B87\u5B99\u65B0\u7AE011",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "__all",
        label: "\u4E0D\u9650",
        on: true,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "confirmed",
        label: "\u5B98\u5BA3\u4E3B\u6F1426",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "teased",
        label: "\u5F69\u86CB\u7EBF\u7D224",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      },
      {
        facet: "release",
        value: "unannounced",
        label: "\u672A\u5B98\u5BA35",
        on: false,
        box: {
          x: 0,
          y: 0,
          w: 0,
          h: 0
        }
      }
    ],
    visibleNodes: [
      "thor",
      "loki"
    ],
    drawerText: "RELATIONSHIP FILE\n\u4EB2\u60C5 / \u7231\u60C5 / \u53CB\u60C5\n\u51A4\u79CD\u5144\u5F1F\n\u4EB2\u60C5 / \u7231\u60C5 / \u53CB\u60C5\n\u70B9\u51FB\u4EBA\u7269\u53EF\u8DF3\u8F6C\u6863\u6848\n\u96F7\u795E\n\u963F\u65AF\u52A0\u5FB7\u795E\u660E \xB7 \u590D\u4EC7\u8005\n\u6D1B\u57FA\n\u6545\u4E8B\u4E4B\u795E\n\u5927\u767D\u8BDD\u8BB2\u6E05\u8FD9\u6BB5\u5173\u7CFB\n\n\u5965\u4E01\u517B\u5927\u7684\u4E24\u4E2A\u513F\u5B50\uFF0C\u4E00\u4E2A\u61A8\u76F4\u4E00\u4E2A\u6EE1\u809A\u5B50\u574F\u6C34\uFF0C\u6597\u4E86\u4E00\u5343\u591A\u5E74\u8FD8\u662F\u4E92\u76F8\u653E\u4E0D\u4E0B\uFF1A\u6D1B\u57FA\u6345\u8FC7\u7D22\u5C14\u3001\u4E5F\u6551\u8FC7\u7D22\u5C14\uFF0C\u7D22\u5C14\u5634\u4E0A\u9A82\u4ED6\uFF0C\u5FC3\u91CC\u4E00\u76F4\u558A\u4ED6\u5F1F\u5F1F\u3002\u5982\u4ECA\u6D1B\u57FA\u6210\u4E86\u6491\u4F4F\u65F6\u95F4\u7EBF\u7684\u6545\u4E8B\u4E4B\u795E\uFF0C\u516C\u5F00\u7247\u6BB5\u91CC\u7D22\u5C14\u8FD8\u8BF4\u81EA\u5DF1\u662F\u4E3A\u5F1F\u5F1F\u800C\u6218\uFF0C\u770B\u70B9\u662F\u8FD9\u5BF9\u5144\u5F1F\u80FD\u4E0D\u80FD\u5728\u591A\u5143\u5B87\u5B99\u5371\u673A\u91CC\u771F\u6B63\u5E76\u80A9\u3002\n\n\u8865\u8BFE\u5F71\u89C6\n\u590D\u4EC7\u8005\u8054\u76DF\n2012\n\u96F7\u795E3\uFF1A\u8BF8\u795E\u9EC4\u660F\n2017\n\u590D\u4EC7\u8005\u8054\u76DF3\uFF1A\u65E0\u9650\u6218\u4E89\n2018\n\u6D1B\u57FA\n2021-2023\n\u590D\u4EC7\u8005\u8054\u76DF5\uFF1A\u6BC1\u706D\u4E4B\u65E5\n2026\n\u8FD9\u6BB5\u5173\u7CFB\u5728\u300A\u590D\u80545\u300B\u91CC\u4F1A\u600E\u4E48\u53D1\u5C55\uFF0C\u6B63\u7247\u89C1\u5206\u6653\u3002\u672C\u9875\u53EA\u6574\u7406\u5B98\u65B9\u5DF2\u516C\u5F00\u7684\u9884\u544A\u3001\u8BBF\u8C08\u3001\u5F69\u86CB\u4E0E\u5DF2\u4E0A\u6620\u4F5C\u54C1\uFF0C\u4E0D\u5305\u542B\u5267\u900F\u3002\u5934\u50CF\u4E3A\u516C\u5F00\u5BA3\u4F20\u7D20\u6750\u88C1\u5207\uFF0C\u4EC5\u4F5C\u5F71\u8FF7\u4EA4\u6D41\uFF0C\u7248\u6743\u5F52\u6F2B\u5A01\u53CA\u539F\u4F5C\u8005\u6240\u6709\u3002",
    drawerOpen: true,
    filterRailChips: [],
    bodyClasses: "drawer-open"
  },
  mobile: {
    w: 390,
    h: 844,
    dsf: 3
  },
  factions: {
    founders: {
      name: "\u521D\u4EE3\u590D\u4EC7\u8005",
      filter: "\u521D\u4EE3\u590D\u4EC7\u8005",
      desc: "2012\u300A\u590D\u80541\u300B\u521D\u4EE3\u516D\u4EBA\u4E2D\u7684\u56DB\u4F4D\uFF08\u5A1C\u5854\u838E\u3001\u9E70\u773C\u4E0D\u5728\u672C\u7247\u9635\u5BB9\uFF09",
      color: "#F59E0B"
    },
    avengers: {
      name: "\u73B0\u5F79\u590D\u4EC7\u8005",
      filter: "\u73B0\u5F79\u590D\u4EC7\u8005",
      desc: "\u5C71\u59C6\u63A5\u76FE\u540E\u91CD\u65B0\u62C9\u8D77\u6765\u7684\u590D\u4EC7\u8005\u961F\u4F0D",
      color: "#34D399"
    },
    newavengers: {
      name: "\u65B0\u590D\u4EC7\u8005",
      filter: "\u65B0\u590D\u4EC7\u8005",
      desc: "\u300A\u96F7\u9706\u7279\u653B\u961F*\u300B\u7ED3\u5C3E\u6210\u519B\u7684\u4E00\u7FA4\u201C\u95EE\u9898\u5458\u5DE5\u201D\uFF0C\u5DF4\u57FA\u5E26\u961F",
      color: "#A3E635"
    },
    xmen: {
      name: "X\u6218\u8B66",
      filter: "X\u6218\u8B66",
      desc: "Earth-10005 \u7684\u53D8\u79CD\u4EBA\u961F\u4F0D\uFF0CX \u6559\u6388\u4E0E\u4E07\u78C1\u738B\u7684\u8001\u73ED\u5E95",
      color: "#3B82F6"
    },
    f4: {
      name: "\u795E\u5947\u56DB\u4FA0",
      filter: "\u795E\u5947\u56DB\u4FA0",
      desc: "Earth-828 \u7684\u91CC\u5FB7\u4E00\u5BB6\u56DB\u53E3",
      color: "#38BDF8"
    },
    cosmic: {
      name: "\u592A\u7A7A\u7EBF",
      filter: "\u592A\u7A7A\u7EBF",
      desc: "\u94F6\u6CB3\u62A4\u536B\u961F + \u60CA\u5947\u961F\u957F\uFF08\u672C\u7247\u591A\u6570\u8FD8\u6CA1\u5B98\u5BA3\uFF09",
      color: "#F472B6"
    },
    mystic: {
      name: "\u9B54\u6CD5\u7EBF",
      filter: "\u9B54\u6CD5\u7EBF",
      desc: "\u81F3\u5C0A\u6CD5\u5E08\u4E0E\u7EEF\u7EA2\u5973\u5DEB",
      color: "#D946EF"
    },
    multiverse: {
      name: "\u591A\u5143\u5B87\u5B99 / TVA",
      filter: "\u591A\u5143\u5B87\u5B99",
      desc: "\u6545\u4E8B\u4E4B\u795E\u6D1B\u57FA\u4E0E TVA \u63A2\u5458\u83AB\u6BD4\u4E4C\u65AF",
      color: "#06B6D4"
    },
    wakanda: {
      name: "\u74E6\u574E\u8FBE",
      filter: "\u74E6\u574E\u8FBE",
      desc: "\u9ED1\u8C79\u8212\u8389\u4E0E\u74E6\u574E\u8FBE\u56FD\u738B\u59C6\u5DF4\u5E93",
      color: "#8B5CF6"
    },
    villains: {
      name: "\u53CD\u6D3E / \u5854\u6D1B\u574E",
      filter: "\u53CD\u6D3E",
      desc: "\u5934\u53F7\u53CD\u6D3E\u6BC1\u706D\u535A\u58EB\uFF0C\u548C\u8DDF\u74E6\u574E\u8FBE\u6709\u6740\u6BCD\u4E4B\u4EC7\u7684\u7EB3\u6469",
      color: "#EF4444"
    },
    shield: {
      name: "\u795E\u76FE\u5C40 / \u9000\u4F11\u7EBF",
      filter: "\u795E\u76FE\u5C40",
      desc: "\u4F69\u59EC\uFF1A\u795E\u76FE\u5C40\u521B\u59CB\u4EBA\u3001\u7F8E\u961F\u59BB\u5B50\uFF0C\u4E0D\u662F\u590D\u4EC7\u8005",
      color: "#94A3B8"
    }
  },
  counts: {
    nodes: 35,
    edges: 86,
    factions: 11,
    confirmed: 26,
    teased: 4,
    unannounced: 5
  }
};

// src/theme.ts
var layoutData = layout_default;
var TOTAL = 900;
var C = {
  // surfaces (product tokens)
  bg0: "#090B10",
  bg1: "#0D111B",
  bg2: "#111625",
  // text ramp
  text: "#F1F5F9",
  textBright: "#F8FAFC",
  text2: "#A8B3C7",
  text3: "#738096",
  text4: "#4C586E",
  // glass
  glass: "rgba(13,17,27,0.62)",
  glassStrong: "rgba(11,15,24,0.9)",
  // brand gradient (#FDE68A -> #F59E0B -> #EF4444) + warm highlight
  goldHi: "#FDE68A",
  gold: "#F59E0B",
  goldBar: "#FBBF24",
  red: "#EF4444",
  // faction colours used in annotations
  xmen: "#3B82F6",
  cyan: "#22D3EE",
  emerald: "#34D399",
  // dark ink for text on gold
  ink: "#14110C"
};
var FONT_SANS = '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif';
var FONT_MONO = '"Promo Mono", "Consolas", "Noto Sans SC", monospace';

// src/lib/polish.tsx
var import_react = __toESM(require("react"));
var import_remotion = require("remotion");
var import_jsx_runtime = require("react/jsx-runtime");
var clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
var bezier = (x1, y1, x2, y2) => {
  if (x1 === y1 && x2 === y2) return (t) => clamp01(t);
  const ax = 1 - 3 * x2 + 3 * x1;
  const bx = 3 * x2 - 6 * x1;
  const cx = 3 * x1;
  const ay = 1 - 3 * y2 + 3 * y1;
  const by = 3 * y2 - 6 * y1;
  const cy = 3 * y1;
  const sx = (u) => ((ax * u + bx) * u + cx) * u;
  const sy = (u) => ((ay * u + by) * u + cy) * u;
  const dx = (u) => (3 * ax * u + 2 * bx) * u + cx;
  const solve = (x) => {
    let u = x;
    for (let i = 0; i < 8; i++) {
      const err = sx(u) - x;
      if (Math.abs(err) < 1e-7) return u;
      const d = dx(u);
      if (Math.abs(d) < 1e-6) break;
      u -= err / d;
    }
    let lo = 0;
    let hi = 1;
    u = x;
    for (let i = 0; i < 40; i++) {
      const v = sx(u);
      if (Math.abs(v - x) < 1e-7) break;
      if (v < x) lo = u;
      else hi = u;
      u = (lo + hi) / 2;
    }
    return u;
  };
  return (t) => t <= 0 ? 0 : t >= 1 ? 1 : sy(solve(t));
};
var EASE = {
  snappy: bezier(0.16, 1, 0.3, 1),
  out: bezier(0.22, 1, 0.36, 1),
  smooth: bezier(0.65, 0, 0.35, 1),
  swift: bezier(0.4, 0, 0.2, 1),
  exit: bezier(0.7, 0, 0.84, 0),
  overshoot: bezier(0.34, 1.45, 0.64, 1),
  linear: (t) => clamp01(t)
};
var ramp = (frame, start, dur, ease = EASE.snappy) => ease(clamp01((frame - start) / Math.max(1e-6, dur)));
var velocity = (f, frame) => f(frame + 0.5) - f(frame - 0.5);
var hash01 = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
var mulberry32 = (seed) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
var grainCache = /* @__PURE__ */ new Map();
var grainTile = (variant, tile, freq) => {
  const key = `${variant}|${tile}|${freq}`;
  const hit = grainCache.get(key);
  if (hit) return hit;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${tile}' height='${tile}'><filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='2' seed='${variant * 17 + 3}' stitchTiles='stitch'/><feColorMatrix type='matrix' values='0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1'/><feComponentTransfer><feFuncR type='linear' slope='2.4' intercept='-0.7'/><feFuncG type='linear' slope='2.4' intercept='-0.7'/><feFuncB type='linear' slope='2.4' intercept='-0.7'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>`;
  const url = `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
  grainCache.set(key, url);
  return url;
};
var Grain = ({ opacity = 0.06, step = 2, scale = 1, freq = 0.85, blend = "overlay", style }) => {
  const frame = (0, import_remotion.useCurrentFrame)();
  const k = Math.floor(frame / Math.max(1, step));
  const tile = 256;
  const ox = Math.floor(hash01(k * 3 + 1) * tile);
  const oy = Math.floor(hash01(k * 7 + 2) * tile);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        mixBlendMode: blend,
        backgroundImage: grainTile(k % 6, tile, freq),
        backgroundSize: `${tile * scale}px ${tile * scale}px`,
        backgroundPosition: `${ox}px ${oy}px`,
        ...style
      }
    }
  );
};
var SpeedBlur = ({ vx, vy = 0, amount = 0.45, max = 36, children, style }) => {
  const rid = import_react.default.useId().replace(/[^a-zA-Z0-9]/g, "");
  const speed = Math.hypot(vx, vy);
  const sd = Math.min(max, speed * amount);
  const fill = { position: "absolute", inset: 0 };
  if (sd < 0.35) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...fill, ...style }, children });
  const deg = Math.atan2(vy, vx) * 180 / Math.PI;
  const id = `speedblur-${rid}`;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { ...fill, ...style }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: 0, height: 0, style: { position: "absolute" }, "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", { id, x: "-50%", y: "-50%", width: "200%", height: "200%", colorInterpolationFilters: "sRGB", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feGaussianBlur", { stdDeviation: `${sd.toFixed(2)} 0`, edgeMode: "none" }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...fill, transform: `rotate(${deg}deg)`, filter: `url(#${id})` }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { ...fill, transform: `rotate(${-deg}deg)` }, children }) })
  ] });
};

// src/lib/bits.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var BrandMark = ({ size, style }) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { width: size, height: size, viewBox: "0 0 40 40", fill: "none", style: { display: "block", ...style }, children: [
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("linearGradient", { id: "promoBrandGrad", x1: "7", y1: "6", x2: "33", y2: "34", gradientUnits: "userSpaceOnUse", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { stopColor: "#FDE68A" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { offset: "0.5", stopColor: "#F59E0B" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("stop", { offset: "1", stopColor: "#EF4444" })
  ] }) }),
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "20", cy: "20", r: "16.5", stroke: "url(#promoBrandGrad)", strokeWidth: "1.3", strokeDasharray: "2.5 4.5", opacity: "0.8" }),
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M20 7.5l11.5 23h-5.2L20 17.2 13.7 30.5H8.5L20 7.5z", fill: "url(#promoBrandGrad)" }),
  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "20", cy: "21.5", r: "2.1", fill: "#090B10", stroke: "#FDE68A", strokeWidth: "1" })
] });
var BrandMarkTile = ({
  size,
  glow = 1,
  style,
  children
}) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
  "div",
  {
    style: {
      width: size,
      height: size,
      borderRadius: size * 0.325,
      flex: "none",
      display: "grid",
      placeItems: "center",
      background: "linear-gradient(145deg, rgba(245,158,11,0.2), rgba(239,68,68,0.11))",
      border: "1px solid rgba(255,255,255,0.12)",
      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.16), 0 0 ${size * 0.55}px rgba(245,158,11,${0.2 * glow})`,
      ...style
    },
    children: children ?? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandMark, { size: size * 0.775 })
  }
);
var Cursor = ({
  x,
  y,
  zoom,
  opacity,
  press = 1
}) => {
  if (opacity <= 1e-3) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "svg",
    {
      width: 28,
      height: 28,
      viewBox: "0 0 28 28",
      style: {
        position: "absolute",
        left: x - 2,
        top: y - 1,
        zIndex: 50,
        opacity,
        overflow: "visible",
        transformOrigin: "2px 1px",
        transform: `scale(${(press * 1.6 / zoom).toFixed(4)})`,
        filter: "drop-shadow(0 0.6px 0.6px rgba(0,0,0,0.4)) drop-shadow(0 3px 5px rgba(0,0,0,0.35))",
        pointerEvents: "none"
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M2 1 L2 23 L8 17.5 L11.5 25 L15.5 23.2 L12 15.8 L20 15 Z", fill: "#F8FAFC", stroke: "#0B0F18", strokeWidth: 1.5, strokeLinejoin: "round" })
    }
  );
};
var Ripple = ({ x, y, lf, start, color = C.goldBar, rgb = "251,191,36", spread = 1 }) => {
  if (lf < start || lf > start + 12) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: [0, 1].map((r) => {
    const s = start + r * 3;
    if (lf < s || lf > s + 10) return null;
    const t = ramp(lf, s, 10, EASE.out);
    const rad = (14 + ((r === 0 ? 54 : 80) - 14) * t) * spread;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "div",
      {
        style: {
          position: "absolute",
          left: x - rad,
          top: y - rad,
          width: rad * 2,
          height: rad * 2,
          borderRadius: "50%",
          boxSizing: "border-box",
          border: `${(r === 0 ? 2 : 1.5) / spread}px solid ${color}`,
          background: r === 0 ? `radial-gradient(circle, rgba(${rgb},0) 55%, rgba(${rgb},0.12) 100%)` : void 0,
          opacity: 1 - t,
          pointerEvents: "none",
          zIndex: 49
        }
      },
      r
    );
  }) });
};
var CapLineView = ({ line }) => {
  if (!line.accent || !line.text.includes(line.accent)) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: line.text });
  const [pre, post] = line.text.split(line.accent);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
    pre,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { color: C.goldBar }, children: line.accent }),
    post
  ] });
};
var Caption = ({ lines, lf, from, fontSize = 58, opacity = 1, bottom = 44, left = 64 }) => {
  const t = ramp(lf, from, 10, EASE.out);
  if (t <= 1e-3) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      style: {
        position: "absolute",
        left,
        bottom,
        padding: "24px 130px 26px 38px",
        background: "linear-gradient(90deg, rgba(8,10,15,0.95) 0%, rgba(8,10,15,0.91) 62%, rgba(8,10,15,0.6) 84%, rgba(8,10,15,0) 100%)",
        borderRadius: "18px 0 0 18px",
        opacity: t * opacity,
        transform: `translateY(${((1 - t) * 18).toFixed(2)}px)`,
        zIndex: 60,
        pointerEvents: "none"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { position: "absolute", left: 14, top: 20, bottom: 22, width: 4, borderRadius: 2, background: C.gold } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "div",
          {
            style: {
              fontFamily: FONT_SANS,
              fontSize,
              fontWeight: 800,
              lineHeight: 1.26,
              color: C.textBright,
              letterSpacing: "-0.005em",
              whiteSpace: "nowrap",
              textShadow: "0 2px 12px rgba(0,0,0,0.55)"
            },
            children: lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CapLineView, { line: l }, i))
          }
        )
      ]
    }
  );
};
var Motes = ({ count, seed, box, lf, rise = 0.35, rgb = "255,236,200", opacity = 0.6, sizeMin = 1.6, sizeMax = 4.2 }) => {
  const rnd = mulberry32(seed);
  const motes = Array.from({ length: count }, () => ({
    x: box.x + rnd() * box.w,
    y: rnd() * box.h,
    spd: 0.35 + rnd() * 0.65,
    size: sizeMin + rnd() * (sizeMax - sizeMin),
    ph: rnd() * Math.PI * 2,
    sway: 6 + rnd() * 14,
    op: 0.35 + rnd() * 0.65
  }));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: motes.map((m, i) => {
    const y = box.y + ((m.y - lf * rise * m.spd) % box.h + box.h) % box.h;
    const x = m.x + Math.sin(lf * 0.03 * m.spd + m.ph) * m.sway;
    const tw = 0.65 + 0.35 * Math.sin(lf * 0.18 + m.ph * 3);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "div",
      {
        style: {
          position: "absolute",
          left: x,
          top: y,
          width: m.size,
          height: m.size,
          borderRadius: "50%",
          background: `rgba(${rgb},0.95)`,
          opacity: opacity * m.op * tw,
          boxShadow: `0 0 ${m.size * 2.4}px ${m.size * 0.5}px rgba(${rgb},0.5)`
        }
      },
      i
    );
  }) });
};

// src/lib/fonts.ts
var import_react2 = require("react");
var import_remotion2 = require("remotion");
var fontsPromise = null;
var loadAll = () => {
  if (fontsPromise) return fontsPromise;
  fontsPromise = (async () => {
    const defs = [
      ["Noto Sans SC", "fonts/NotoSansSC-VF.ttf", { weight: "100 900", style: "normal" }],
      ["Promo Mono", "fonts/consola.ttf", { weight: "400", style: "normal" }],
      ["Promo Mono", "fonts/consolab.ttf", { weight: "700", style: "normal" }]
    ];
    await Promise.all(
      defs.map(async ([family, file, desc]) => {
        const face = new FontFace(family, `url("${(0, import_remotion2.staticFile)(file)}") format("truetype")`, desc);
        await face.load();
        document.fonts.add(face);
      })
    );
    const probe = "\u590D\u80545 \u4EBA\u7269\u5173\u7CFB\u56FE\u8C31 \u94A2\u94C1\u4FA0 \u6BC1\u706D\u535A\u58EB \u51A4\u79CD\u5144\u5F1F \u5F00\u753B\u524D\uFF0C\u5148\u628A\u4EBA\u8BA4\u5168\u3002";
    await Promise.all([
      document.fonts.load('900 112px "Noto Sans SC"', probe),
      document.fonts.load('800 60px "Noto Sans SC"', probe),
      document.fonts.load('700 48px "Noto Sans SC"', probe),
      document.fonts.load('500 40px "Noto Sans SC"', probe),
      document.fonts.load('700 32px "Promo Mono"', "AVENGERS: DOOMSDAY 0123456789"),
      document.fonts.load('400 32px "Promo Mono"', "AVENGERS: DOOMSDAY 0123456789")
    ]);
  })();
  return fontsPromise;
};
var usePromoFonts = () => {
  const [handle] = (0, import_react2.useState)(() => (0, import_remotion2.delayRender)("Loading promo fonts"));
  (0, import_react2.useEffect)(() => {
    let alive = true;
    loadAll().then(() => {
      if (alive) (0, import_remotion2.continueRender)(handle);
    }).catch((e) => {
      console.error("font load failed", e);
      (0, import_remotion2.continueRender)(handle);
    });
    return () => {
      alive = false;
    };
  }, [handle]);
};

// src/scenes/S0Open.tsx
var import_remotion3 = require("remotion");
var import_jsx_runtime3 = require("react/jsx-runtime");
var SCENE_OPEN_DEFAULTS = {
  wordmark: "\u590D\u80545 \u4EBA\u7269\u5173\u7CFB\u56FE\u8C31",
  kicker: "AVENGERS: DOOMSDAY \xB7 \u5F00\u753B\u524D\u901F\u901A",
  wordmarkSize: 132,
  kickerSize: 36,
  gold: "#F59E0B"
};
var GLINT_EASE = bezier(0.2, 0.7, 0.25, 1);
var KICK_START = 22;
var PER_CHAR = 0.9;
var SceneOpen = ({ wordmark = SCENE_OPEN_DEFAULTS.wordmark, kicker = SCENE_OPEN_DEFAULTS.kicker, wordmarkSize = 132, kickerSize = SCENE_OPEN_DEFAULTS.kickerSize }) => {
  usePromoFonts();
  const lf = (0, import_remotion3.useCurrentFrame)();
  const lampIn = ramp(lf, 0, 14, bezier(0.3, 0, 0.2, 1));
  const exit = ramp(lf, 82, 12, bezier(0.7, 0, 0.84, 0));
  const groupOpacity = 1 - exit;
  const groupY = -exit * 30;
  const groupScale = 1 - exit * 0.05;
  const groupBlur = exit * 6;
  const tileIn = ramp(lf, 0, 9, bezier(0.2, 0.75, 0.3, 1));
  const orbitIn = ramp(lf, 2, 8, bezier(0.2, 0.75, 0.3, 1));
  const orbitRot = -150 * (1 - ramp(lf, 2, 26, bezier(0.16, 1, 0.3, 1)));
  const aIn = ramp(lf, 5, 11, bezier(0.2, 0.75, 0.3, 1));
  const aScale = 1.5 - 0.5 * aIn;
  const dotIn = ramp(lf, 14, 9, bezier(0.34, 1.45, 0.64, 1));
  const dotPulse = ramp(lf, 17, 16, bezier(0.16, 1, 0.3, 1));
  const chars = wordmark.split("");
  let gi = -1;
  const kickChars = Math.max(0, Math.floor((lf - KICK_START) / PER_CHAR));
  const kickDone = KICK_START + kicker.length * PER_CHAR;
  const cursorOn = lf >= KICK_START && (lf < kickDone || lf <= 80 && Math.floor((lf - kickDone) / 4) % 2 === 0);
  const kickOpacity = ramp(lf, KICK_START - 2, 6, bezier(0.22, 1, 0.36, 1));
  const tileSize = 170;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_remotion3.AbsoluteFill, { style: { backgroundColor: C.bg0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_remotion3.Img, { src: (0, import_remotion3.staticFile)("textures/bg-empty.png"), style: { position: "absolute", inset: 0, width: 1920, height: 1080, objectFit: "cover" } }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      import_remotion3.AbsoluteFill,
      {
        style: {
          background: "radial-gradient(1000px 560px at 50% 43%, rgba(245,158,11,0.13) 0%, rgba(245,158,11,0.05) 42%, rgba(245,158,11,0) 72%)",
          opacity: 0.35 + 0.65 * lampIn
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      import_remotion3.AbsoluteFill,
      {
        style: {
          background: "radial-gradient(ellipse 78% 78% at 50% 46%, rgba(9,11,16,0) 0%, rgba(9,11,16,0.22) 55%, rgba(9,11,16,0.8) 100%)"
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_remotion3.AbsoluteFill, { style: { justifyContent: "center", alignItems: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "div",
      {
        style: {
          textAlign: "center",
          opacity: groupOpacity,
          transform: `translateY(${groupY.toFixed(2)}px) scale(${groupScale.toFixed(4)})`,
          filter: groupBlur > 0.02 ? `blur(${groupBlur.toFixed(2)}px)` : void 0
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "div",
            {
              style: {
                display: "inline-block",
                opacity: tileIn,
                transform: `translateY(${((1 - tileIn) * 18).toFixed(2)}px) scale(${(1.14 - 0.14 * tileIn).toFixed(4)})`,
                filter: tileIn < 0.995 ? `blur(${((1 - tileIn) * 8).toFixed(2)}px)` : void 0,
                marginBottom: 46
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(BrandMarkTile, { size: tileSize, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { width: tileSize * 0.78, height: tileSize * 0.78, viewBox: "0 0 40 40", fill: "none", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("linearGradient", { id: "openBrandGrad", x1: "7", y1: "6", x2: "33", y2: "34", gradientUnits: "userSpaceOnUse", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { stopColor: "#FDE68A" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "0.5", stopColor: "#F59E0B" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "1", stopColor: "#EF4444" })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("g", { transform: `rotate(${orbitRot.toFixed(2)} 20 20)`, opacity: 0.8 * orbitIn, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "20", cy: "20", r: "16.5", stroke: "url(#openBrandGrad)", strokeWidth: "1.3", strokeDasharray: "2.5 4.5" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("g", { transform: `translate(20 23) scale(${aScale.toFixed(4)}) translate(-20 -23)`, opacity: Math.min(1, aIn * 1.4), style: { filter: aIn < 0.99 ? `blur(${((1 - aIn) * 5).toFixed(2)}px)` : void 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M20 7.5l11.5 23h-5.2L20 17.2 13.7 30.5H8.5L20 7.5z", fill: "url(#openBrandGrad)" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "20", cy: "21.5", r: 2.1 * Math.max(0, dotIn), fill: "#090B10", stroke: "#FDE68A", strokeWidth: "1", opacity: Math.min(1, dotIn * 2) }),
                dotPulse > 0 && dotPulse < 1 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "20", cy: "21.5", r: 2.1 + 7 * dotPulse, fill: "none", stroke: "#FDE68A", strokeWidth: "0.6", opacity: 0.55 * (1 - dotPulse) }) : null
              ] }) })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "div",
            {
              style: {
                fontFamily: FONT_SANS,
                fontSize: wordmarkSize,
                fontWeight: 900,
                color: C.textBright,
                letterSpacing: "0.012em",
                lineHeight: 1,
                whiteSpace: "pre",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                filter: "drop-shadow(0 12px 34px rgba(0,0,0,0.5))"
              },
              children: chars.map((ch, idx) => {
                if (ch === " ") {
                  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { display: "inline-block", width: "0.3em" } }, idx);
                }
                gi += 1;
                const delay = 6 + gi * 2.2;
                const p = ramp(lf, delay, 10, GLINT_EASE);
                const isFive = ch === "5";
                const glint = isFive ? (0, import_remotion3.interpolate)(lf, [delay + 6, delay + 11, delay + 18], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
                return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                  "span",
                  {
                    style: {
                      position: "relative",
                      display: "inline-block",
                      opacity: p,
                      transform: `translateY(${((1 - p) * 0.42 * wordmarkSize).toFixed(2)}px) scale(${(1.45 - 0.45 * p).toFixed(4)})`,
                      transformOrigin: "center bottom",
                      filter: p < 0.995 ? `blur(${((1 - p) * 8).toFixed(2)}px)` : void 0
                    },
                    children: [
                      isFive ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        "span",
                        {
                          style: {
                            display: "inline-block",
                            background: "linear-gradient(180deg, #FDE68A 0%, #FBBF24 46%, #F59E0B 100%)",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent",
                            paddingRight: "0.03em"
                          },
                          children: ch
                        }
                      ) : ch,
                      isFive && glint > 0.01 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        "span",
                        {
                          style: {
                            position: "absolute",
                            left: "-8%",
                            right: "-8%",
                            bottom: "0.02em",
                            height: Math.max(6, wordmarkSize * 0.06),
                            borderRadius: 99,
                            background: "linear-gradient(90deg, rgba(253,230,138,0) 0%, #FDE68A 50%, rgba(253,230,138,0) 100%)",
                            opacity: glint,
                            transform: `scaleX(${(0.55 + 0.45 * glint).toFixed(3)})`
                          }
                        }
                      ) : null
                    ]
                  },
                  idx
                );
              })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "div",
            {
              style: {
                fontFamily: FONT_MONO,
                fontSize: kickerSize,
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: C.text2,
                marginTop: 40,
                height: kickerSize * 1.3,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                opacity: kickOpacity
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { whiteSpace: "pre" }, children: kicker.slice(0, kickChars) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "span",
                  {
                    style: {
                      display: "inline-block",
                      width: 14,
                      height: kickerSize * 0.96,
                      marginLeft: 8,
                      background: C.goldBar,
                      opacity: cursorOn ? 0.9 : 0
                    }
                  }
                )
              ]
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Grain, { opacity: 0.06, blend: "soft-light" })
  ] });
};

// src/scenes/S1Hero.tsx
var import_remotion5 = require("remotion");

// src/lib/PageCam.tsx
var import_remotion4 = require("remotion");
var import_jsx_runtime4 = require("react/jsx-runtime");
var lerp = (a, b, t) => a + (b - a) * t;
var DEFAULT_EASE = import_remotion4.Easing.bezier(0.33, 0, 0.15, 1);
var camAt = (keys, frame, ease = DEFAULT_EASE) => {
  let a = keys[0];
  let b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (frame >= keys[i].frame && frame <= keys[i + 1].frame) {
      a = keys[i];
      b = keys[i + 1];
      break;
    }
  }
  const t = a.frame === b.frame ? 1 : (0, import_remotion4.interpolate)(frame, [a.frame, b.frame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease
  });
  const m = (x, y) => (x ?? 0) + ((y ?? 0) - (x ?? 0)) * t;
  return {
    cx: lerp(a.cx, b.cx, t),
    cy: lerp(a.cy, b.cy, t),
    zoom: lerp(a.zoom, b.zoom, t),
    rotX: m(a.rotX, 0),
    rotY: m(a.rotY, 0),
    rotZ: m(a.rotZ, 0),
    persp: m(a.persp, 1400)
  };
};
var PageCam = ({ src, pageH = 1080, keys, children, blur = 0, saturate = 1, ease = DEFAULT_EASE, frame: frameProp, bg = C.bg0 }) => {
  const ownFrame = (0, import_remotion4.useCurrentFrame)();
  const frame = frameProp ?? ownFrame;
  const c = camAt(keys, frame, ease);
  const { cx, cy, zoom } = c;
  const filters = [];
  if (blur > 0) filters.push(`blur(${blur}px)`);
  if (saturate !== 1) filters.push(`saturate(${saturate})`);
  const filter = filters.length ? filters.join(" ") : void 0;
  const has3D = keys.some((k) => k.rotX !== void 0 || k.rotY !== void 0 || k.rotZ !== void 0 || k.persp !== void 0);
  if (!has3D) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_remotion4.AbsoluteFill, { style: { overflow: "hidden", backgroundColor: bg }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      "div",
      {
        style: {
          position: "absolute",
          width: 1920,
          height: pageH,
          transform: `translate(${960 - cx * zoom}px, ${540 - cy * zoom}px) scale(${zoom})`,
          transformOrigin: "0 0",
          filter
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_remotion4.Img, { src: (0, import_remotion4.staticFile)(src), style: { position: "absolute", left: 0, top: 0, width: 1920, height: pageH, display: "block" } }),
          children
        ]
      }
    ) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_remotion4.AbsoluteFill, { style: { overflow: "hidden", backgroundColor: bg }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { position: "absolute", inset: 0, perspective: `${c.persp * zoom}px`, perspectiveOrigin: "960px 540px" }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
    "div",
    {
      style: {
        position: "absolute",
        width: 1920,
        height: pageH,
        zoom,
        transform: `translate(${960 / zoom - cx}px, ${540 / zoom - cy}px) rotateY(${c.rotY}deg) rotateX(${c.rotX}deg) rotateZ(${c.rotZ}deg)`,
        transformOrigin: `${cx}px ${cy}px`,
        transformStyle: "preserve-3d",
        filter
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_remotion4.Img, { src: (0, import_remotion4.staticFile)(src), style: { position: "absolute", left: 0, top: 0, width: 1920, height: pageH, display: "block" } }),
        children
      ]
    }
  ) }) });
};

// src/scenes/S1Hero.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var HERO_DURATION = 116;
var SCENE_HERO_DEFAULTS = {
  noteLine1: "\u6BC1\u706D\u535A\u58EB\u4E00\u4E2A\u4EBA\uFF0C",
  noteLine2: "\u8FDE\u7740 13 \u6761\u5173\u7CFB\u3002",
  noteSize: 42
};
var N = layoutData.default.nodes;
var DOOM = N.doom;
var LAMP = "255,238,212";
var WARM_BG = "9,11,16";
var PUSH0 = 25;
var PUSH1 = 39;
var RISE0 = 38;
var RISE1 = 48;
var RESEAT0 = 70;
var LAND = 86;
var PUSH_EASE = bezier(0.35, 0, 0.2, 1);
var POP_EASE = bezier(0.2, 1.25, 0.3, 1);
var RESEAT_EASE = bezier(0.4, 0, 0.3, 1.05);
var FOCUS_DX = 150;
var CAM = [
  { frame: 0, cx: 960, cy: 540, zoom: 1, rotX: 0, rotY: 0, rotZ: 0, persp: 1200 },
  { frame: PUSH0, cx: 960, cy: 540, zoom: 1, rotX: 0, rotY: 0, rotZ: 0, persp: 1200 },
  { frame: PUSH1, cx: DOOM.cx - FOCUS_DX, cy: DOOM.cy - 10, zoom: 2.15, rotX: 7, rotY: 30, rotZ: 1.5, persp: 1200 },
  { frame: HERO_DURATION, cx: DOOM.cx - FOCUS_DX, cy: DOOM.cy - 10, zoom: 2.15, rotX: 7, rotY: 30, rotZ: 1.5, persp: 1200 }
];
var PUSHED_SPOT = { x: 67.4, y: 54.5 };
var LOCK_SPOT = { x: DOOM.cx / 1920 * 100, y: DOOM.cy / 1080 * 100 };
var NoteCam = ({ frame, children }) => {
  const c = camAt(CAM, frame, PUSH_EASE);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_remotion5.AbsoluteFill, { style: { overflow: "hidden", pointerEvents: "none" }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { position: "absolute", inset: 0, perspective: `${c.persp * c.zoom}px`, perspectiveOrigin: "960px 540px" }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "div",
    {
      style: {
        position: "absolute",
        width: 1920,
        height: 1080,
        zoom: c.zoom,
        transform: `translate(${960 / c.zoom - c.cx}px, ${540 / c.zoom - c.cy}px) rotateY(${c.rotY}deg) rotateX(${c.rotX}deg) rotateZ(${c.rotZ}deg)`,
        transformOrigin: `${c.cx}px ${c.cy}px`,
        transformStyle: "preserve-3d"
      },
      children
    }
  ) }) });
};
var SceneHero = ({
  noteLine1 = SCENE_HERO_DEFAULTS.noteLine1,
  noteLine2 = SCENE_HERO_DEFAULTS.noteLine2,
  noteSize = SCENE_HERO_DEFAULTS.noteSize
}) => {
  usePromoFonts();
  const lf = (0, import_remotion5.useCurrentFrame)();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
  const lamp = (0, import_remotion5.interpolate)(lf, [1, 3, 4, 6], [0, 1, 0.62, 1], clamp);
  const pushT = ramp(lf, PUSH0, PUSH1 - PUSH0, PUSH_EASE);
  const ST = [3, 8, 12, 15, 19, PUSH0, PUSH1, HERO_DURATION];
  const spotX = (0, import_remotion5.interpolate)(lf, ST, [22, 22, 72, 72, 34, 34, LOCK_SPOT.x, PUSHED_SPOT.x], { ...clamp, easing: EASE.smooth });
  const spotY = (0, import_remotion5.interpolate)(lf, ST, [28, 28, 34, 34, 64, 64, LOCK_SPOT.y, PUSHED_SPOT.y], { ...clamp, easing: EASE.smooth });
  const poolBase = (0, import_remotion5.interpolate)(lf, [19, PUSH0, PUSH1], [430, 310, 370], { ...clamp, easing: EASE.swift });
  const pulse = (0, import_remotion5.interpolate)(lf, [PUSH0, PUSH0 + 4, PUSH0 + 10], [0, 0.07, 0], clamp);
  const breathe = 1 + 0.012 * Math.sin((lf - LAND) / 14) * ramp(lf, LAND, 20, EASE.out);
  const poolRx = poolBase * (1 + pulse) * breathe;
  const poolRy = poolBase * (0, import_remotion5.interpolate)(lf, [PUSH0, PUSH1], [0.8, 0.96], clamp) * (1 + pulse) * breathe;
  const dark = (0, import_remotion5.interpolate)(lf, [0, PUSH0, PUSH1], [0.9, 0.92, 0.94], clamp);
  const px = spotX / 100 * 1920;
  const py = spotY / 100 * 1080;
  const rise = (0, import_remotion5.interpolate)(lf, [RISE0, RISE1], [0, 1], { ...clamp, easing: POP_EASE });
  const reseat = (0, import_remotion5.interpolate)(lf, [RESEAT0, LAND], [0, 1], { ...clamp, easing: RESEAT_EASE });
  const lift = rise * (1 - reseat);
  const bob = Math.sin((lf - RISE1) / 40 * Math.PI * 2) * 3 * lift;
  const z = 4 + 44 * lift + bob;
  const press = (0, import_remotion5.interpolate)(lf, [LAND - 4, LAND - 1, LAND], [1, 0.994, 1], clamp);
  const landed = lf >= LAND;
  const landPulse = (0, import_remotion5.interpolate)(lf, [LAND - 4, LAND, LAND + 14], [0, 1, 0], clamp);
  const beam1Prog = (0, import_remotion5.interpolate)(lf, [50, 62], [0, 1], { ...clamp, easing: EASE.linear });
  const beam1On = lf >= 49 && lf <= 63;
  const beam2Prog = ramp(lf, 66, 16, EASE.swift);
  const beam2On = lf >= 65 && lf <= 83;
  const beamTrail = (0, import_remotion5.interpolate)(lf, [82, 93], [0.4, 0], clamp);
  const noteIn = ramp(lf, 50, 14, EASE.out);
  const noteSettle = (0, import_remotion5.interpolate)(lf, [RESEAT0 - 4, LAND], [0, 1], { ...clamp, easing: RESEAT_EASE });
  const noteZ = 4 + (72 + Math.sin((lf - 50) / 44 * Math.PI * 2) * 3) * (1 - noteSettle);
  const hl = ramp(lf, 62, 12, EASE.swift);
  const R = DOOM.r * 1.06;
  const heroScale = (1 + 0.08 * lift) * press;
  const NOTE_LEFT = DOOM.cx - 408;
  const NOTE_TOP = DOOM.cy - 98;
  const sx = px + 400;
  const sy = -700;
  const coneW = poolRx * 0.58;
  const cone = `${sx - 24}px ${sy}px, ${sx + 24}px ${sy}px, ${px + coneW}px ${py}px, ${px - coneW}px ${py}px`;
  const coneOn = lamp * (1 - 0.5 * ramp(lf, PUSH0, 18, EASE.smooth));
  const bw = 2 * R + 30;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_remotion5.AbsoluteFill, { style: { backgroundColor: C.bg0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(PageCam, { src: "textures/hi-graph-default.png", keys: CAM, ease: PUSH_EASE, bg: C.bg1, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "div",
        {
          style: {
            position: "absolute",
            left: DOOM.cx - 78,
            top: DOOM.cy - 78,
            width: 156,
            height: 196,
            borderRadius: "50%",
            background: "#0B0F18",
            boxShadow: "0 0 30px 24px #0B0F18",
            transform: "translateZ(1px)"
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "div",
        {
          style: {
            position: "absolute",
            left: DOOM.cx - 70 - 14 * lift,
            top: DOOM.cy - 70 + 20 * lift,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0) 72%)",
            filter: "blur(8px)",
            opacity: 0.65 * lift,
            transform: "translateZ(1.5px)"
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "div",
        {
          style: {
            position: "absolute",
            left: DOOM.cx - 54,
            top: DOOM.cy - 54,
            width: 108,
            height: 108,
            borderRadius: "50%",
            boxSizing: "border-box",
            border: `1.5px solid ${C.goldBar}`,
            opacity: Math.min(1, 0.42 * lift + landPulse * 0.75),
            boxShadow: landPulse > 0.02 ? `0 0 ${(30 * landPulse).toFixed(1)}px rgba(251,191,36,0.85)` : void 0,
            transform: `translateZ(1.5px) scale(${(1 + 0.35 * landPulse).toFixed(3)})`,
            transformOrigin: "center center"
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { position: "absolute", left: DOOM.cx, top: DOOM.cy, width: 0, height: 0, transformStyle: "preserve-3d" }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          style: {
            position: "absolute",
            left: -R,
            top: -R,
            width: 2 * R,
            height: 2 * R,
            transformStyle: "preserve-3d",
            transform: `translateZ(${z.toFixed(2)}px) scale(${heroScale.toFixed(4)})`
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  position: "absolute",
                  left: -R * 0.95,
                  top: -R * 0.95,
                  width: R * 3.9,
                  height: R * 3.9,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(239,68,68,0.5) 0%, rgba(239,68,68,0.24) 38%, rgba(239,68,68,0) 70%)",
                  opacity: 0.42 + 0.58 * lift
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  overflow: "hidden",
                  boxShadow: "0 0 0 2.5px #EF4444, 0 0 26px 4px rgba(239,68,68,0.65), inset 0 0 0 1px rgba(255,255,255,0.25)"
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_remotion5.Img, { src: (0, import_remotion5.staticFile)("textures/avatars/doom.jpeg"), style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,0.3), inset 0 -16px 18px -10px rgba(0,0,0,0.55)",
                  pointerEvents: "none"
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: `linear-gradient(210deg, rgba(${LAMP},0.32) 0%, rgba(${LAMP},0) 42%, rgba(10,8,6,0.12) 100%)`,
                  opacity: lift,
                  pointerEvents: "none"
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  position: "absolute",
                  left: "50%",
                  top: 2 * R + 2,
                  width: 172,
                  height: 44,
                  transform: "translateX(-50%)",
                  background: "radial-gradient(ellipse at 50% 50%, rgba(9,11,16,0.96) 0%, rgba(9,11,16,0.86) 55%, rgba(9,11,16,0) 100%)",
                  opacity: rise
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  position: "absolute",
                  left: "50%",
                  top: 2 * R + 8,
                  transform: "translateX(-50%)",
                  whiteSpace: "nowrap",
                  fontFamily: FONT_SANS,
                  fontSize: 17.5,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  color: C.textBright,
                  textShadow: "0 1px 6px rgba(0,0,0,0.9), 0 0 12px rgba(0,0,0,0.75)",
                  opacity: rise
                },
                children: "\u6BC1\u706D\u535A\u58EB"
              }
            ),
            beam1On || beam2On ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "svg",
              {
                width: bw,
                height: bw,
                viewBox: `0 0 ${bw} ${bw}`,
                style: {
                  position: "absolute",
                  left: -15,
                  top: -15,
                  overflow: "visible",
                  pointerEvents: "none",
                  opacity: beam1On ? 1 : 0.62,
                  filter: "drop-shadow(0 0 6px rgba(251,191,36,0.9)) drop-shadow(0 0 18px rgba(255,236,200,0.55))"
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                    "circle",
                    {
                      cx: bw / 2,
                      cy: bw / 2,
                      r: R + 6,
                      fill: "none",
                      stroke: C.goldBar,
                      strokeWidth: beam1On ? 5 : 3.5,
                      strokeLinecap: "round",
                      pathLength: 1,
                      strokeDasharray: "0.16 1",
                      strokeDashoffset: -(beam1On ? beam1Prog : beam2Prog)
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                    "circle",
                    {
                      cx: bw / 2,
                      cy: bw / 2,
                      r: R + 6,
                      fill: "none",
                      stroke: "#FFFAEE",
                      strokeWidth: beam1On ? 2.5 : 1.75,
                      strokeLinecap: "round",
                      pathLength: 1,
                      strokeDasharray: "0.16 1",
                      strokeDashoffset: -(beam1On ? beam1Prog : beam2Prog)
                    }
                  )
                ]
              }
            ) : null,
            beamTrail > 0.01 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  position: "absolute",
                  left: -9,
                  top: -9,
                  right: -9,
                  bottom: -9,
                  borderRadius: "50%",
                  border: `1.5px solid ${C.goldBar}`,
                  opacity: beamTrail,
                  pointerEvents: "none"
                }
              }
            ) : null
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      import_remotion5.AbsoluteFill,
      {
        style: {
          background: `radial-gradient(${(poolRx * 1.35).toFixed(1)}px ${(poolRy * 1.35).toFixed(1)}px at ${spotX.toFixed(2)}% ${spotY.toFixed(2)}%, rgba(${WARM_BG},0) 0%, rgba(${WARM_BG},0) 26%, rgba(${WARM_BG},${(dark * 0.25).toFixed(3)}) 44%, rgba(${WARM_BG},${(dark * 0.62).toFixed(3)}) 62%, rgba(${WARM_BG},${(dark * 0.9).toFixed(3)}) 80%, rgba(${WARM_BG},${dark.toFixed(3)}) 100%)`,
          mixBlendMode: "multiply",
          pointerEvents: "none",
          opacity: lamp
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_remotion5.AbsoluteFill, { style: { background: `rgba(${WARM_BG},1)`, mixBlendMode: "multiply", opacity: 0.86 * (1 - lamp), pointerEvents: "none" } }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      import_remotion5.AbsoluteFill,
      {
        style: {
          background: `radial-gradient(${(poolRx * 1.15).toFixed(1)}px ${(poolRy * 1.15).toFixed(1)}px at ${spotX.toFixed(2)}% ${spotY.toFixed(2)}%, rgba(${LAMP},0.26) 0%, rgba(${LAMP},0.12) 50%, rgba(${LAMP},0) 80%)`,
          mixBlendMode: "soft-light",
          pointerEvents: "none",
          opacity: lamp
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      import_remotion5.AbsoluteFill,
      {
        style: {
          background: `radial-gradient(${(poolRx * 0.95).toFixed(1)}px ${(poolRy * 0.95).toFixed(1)}px at ${spotX.toFixed(2)}% ${spotY.toFixed(2)}%, rgba(239,68,68,0.26) 0%, rgba(239,68,68,0.1) 45%, rgba(239,68,68,0) 72%)`,
          mixBlendMode: "screen",
          pointerEvents: "none",
          opacity: lamp * ramp(lf, PUSH0, 12, EASE.smooth)
        }
      }
    ),
    coneOn > 0.01 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_remotion5.AbsoluteFill, { style: { mixBlendMode: "screen", pointerEvents: "none", opacity: coneOn * lamp }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { position: "absolute", inset: 0, filter: "blur(26px)" }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "div",
        {
          style: {
            position: "absolute",
            inset: 0,
            clipPath: `polygon(${cone})`,
            background: `linear-gradient(${(Math.atan2(py - sy, px - sx) * 180 / Math.PI - 90).toFixed(1)}deg, rgba(${LAMP},0.34) 0%, rgba(${LAMP},0.16) 60%, rgba(${LAMP},0.06) 100%)`
          }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { position: "absolute", inset: 0, clipPath: `polygon(${cone})` }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Motes, { count: 30, seed: 11, box: { x: px - 560, y: 0, w: 1120, h: Math.max(120, py + 40) }, lf, rgb: LAMP, opacity: 0.55 }) })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NoteCam, { frame: lf, children: lf >= 49 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { transformStyle: "preserve-3d", pointerEvents: "none" }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        style: {
          position: "absolute",
          left: NOTE_LEFT,
          top: NOTE_TOP,
          width: "max-content",
          whiteSpace: "nowrap",
          transform: `translateZ(${noteZ.toFixed(2)}px) translateY(${((1 - noteIn) * 26).toFixed(2)}px)`,
          opacity: noteIn,
          filter: noteIn < 1 ? `blur(${((1 - noteIn) * 4).toFixed(2)}px)` : void 0,
          fontFamily: FONT_SANS,
          fontWeight: 900,
          fontSize: noteSize,
          lineHeight: 1.22,
          letterSpacing: "-0.02em"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { color: "#F8FAFC", textShadow: "0 2px 18px rgba(0,0,0,0.65)" }, children: noteLine1 }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { position: "relative", display: "inline-block", marginTop: 4 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                style: {
                  position: "absolute",
                  left: -9,
                  top: "12%",
                  bottom: "4%",
                  width: `calc(${hl.toFixed(4)} * (100% + 18px))`,
                  background: C.goldBar,
                  borderRadius: 7
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { position: "relative", color: hl > 0.55 ? C.ink : "#F8FAFC", textShadow: hl > 0.55 ? "none" : "0 2px 18px rgba(0,0,0,0.65)" }, children: noteLine2 })
          ] })
        ]
      }
    ) }) : null }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Grain, { opacity: 0.07, blend: "soft-light" }),
    landed ? null : null
  ] });
};

// src/scenes/TitleCard.tsx
var import_remotion6 = require("remotion");
var import_jsx_runtime6 = require("react/jsx-runtime");
var SCENE_CARD_DEFAULTS = {
  eyebrow: "01 \xB7 \u5168\u666F\u603B\u89C8",
  line1: "35 \u4F4D\u4EBA\u7269\uFF0C86 \u6BB5\u5173\u7CFB",
  line2: "\u8C01\u8DDF\u8C01\u6709\u8FC7\u8282\uFF0C*\u4E00\u5F20\u56FE*\u770B\u6E05\u3002",
  fontSize: 118,
  gold: "#FBBF24"
};
var parseLine = (line) => {
  const out = [];
  const parts = line.split("*");
  parts.forEach((part, pi) => {
    if (!part) return;
    const accent = pi % 2 === 1;
    if (accent) {
      out.push({ text: part, accent: true });
      return;
    }
    let buf = "";
    for (const ch of part) {
      buf += ch;
      if (ch === "\uFF0C" || ch === "\uFF1B") {
        out.push({ text: buf, accent: false });
        buf = "";
      }
    }
    if (buf) out.push({ text: buf, accent: false });
  });
  return out;
};
var GAP = 3;
var DUR = 14;
var DUR_ACCENT = 16;
var LINE_PAUSE = 4;
var START = 2;
var TitleCard = ({
  eyebrow = SCENE_CARD_DEFAULTS.eyebrow,
  line1 = SCENE_CARD_DEFAULTS.line1,
  line2 = SCENE_CARD_DEFAULTS.line2,
  fontSize = SCENE_CARD_DEFAULTS.fontSize,
  gold = SCENE_CARD_DEFAULTS.gold,
  duration = 58
}) => {
  usePromoFonts();
  const lf = (0, import_remotion6.useCurrentFrame)();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
  const spans1 = parseLine(line1);
  const spans2 = parseLine(line2);
  let cursor = START;
  const s1 = spans1.map((sp) => {
    const start = cursor;
    cursor += GAP;
    return { ...sp, start, dur: sp.accent ? DUR_ACCENT : DUR };
  });
  cursor = Math.max(cursor - GAP, 0) + LINE_PAUSE;
  const s2 = spans2.map((sp) => {
    const start = cursor;
    cursor += GAP;
    return { ...sp, start, dur: sp.accent ? DUR_ACCENT : DUR };
  });
  const accentSpan = s2.find((s) => s.accent);
  const underline = accentSpan ? ramp(lf, accentSpan.start + accentSpan.dur - 4, 12, bezier(0.3, 0, 0.2, 1)) : 0;
  const fadeOut = (0, import_remotion6.interpolate)(lf, [duration - 8, duration], [1, 0], clamp);
  const push = 1 + 0.018 * ramp(lf, 0, duration, EASE.smooth);
  const eyeT = ramp(lf, 0, 8, EASE.out);
  const dy = 0.37 * fontSize;
  const blurMax = 0.112 * fontSize;
  const renderLine = (spans) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { display: "flex", justifyContent: "center", alignItems: "baseline", whiteSpace: "pre", lineHeight: 1.2 }, children: spans.map((sp, i) => {
    const p = ramp(lf, sp.start, sp.dur, EASE.out);
    const common = {
      display: "inline-block",
      opacity: p,
      transform: `translateY(${((1 - p) * dy).toFixed(2)}px)`,
      filter: p >= 0.999 ? void 0 : `blur(${((1 - p) * blurMax).toFixed(2)}px)`,
      whiteSpace: "pre"
    };
    if (!sp.accent) return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: common, children: sp.text }, i);
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { style: { position: "relative", display: "inline-block" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "span",
        {
          style: {
            ...common,
            background: "linear-gradient(180deg, #FDE68A 0%, #FBBF24 46%, #F59E0B 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent"
          },
          children: sp.text
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "span",
        {
          style: {
            position: "absolute",
            left: "2%",
            right: "2%",
            bottom: "-0.07em",
            height: Math.max(6, fontSize * 0.06),
            borderRadius: 99,
            background: gold,
            transform: `scaleX(${underline.toFixed(4)})`,
            transformOrigin: "left center",
            boxShadow: "0 0 18px rgba(251,191,36,0.45)"
          }
        }
      )
    ] }, i);
  }) });
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_remotion6.AbsoluteFill, { style: { backgroundColor: C.bg0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_remotion6.Img, { src: (0, import_remotion6.staticFile)("textures/bg-empty.png"), style: { position: "absolute", inset: 0, width: 1920, height: 1080, objectFit: "cover" } }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      import_remotion6.AbsoluteFill,
      {
        style: {
          background: "radial-gradient(1050px 560px at 50% 46%, rgba(245,158,11,0.11) 0%, rgba(245,158,11,0.04) 44%, rgba(245,158,11,0) 72%)"
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      import_remotion6.AbsoluteFill,
      {
        style: {
          background: "radial-gradient(ellipse 80% 80% at 50% 46%, rgba(9,11,16,0) 0%, rgba(9,11,16,0.25) 55%, rgba(9,11,16,0.82) 100%)"
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_remotion6.AbsoluteFill, { style: { justifyContent: "center", alignItems: "center", opacity: fadeOut }, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { textAlign: "center", transform: `scale(${push.toFixed(4)})`, filter: "drop-shadow(0 14px 36px rgba(0,0,0,0.5))" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "div",
        {
          style: {
            fontFamily: FONT_MONO,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: gold,
            marginBottom: 36,
            opacity: eyeT,
            transform: `translateY(${((1 - eyeT) * 12).toFixed(2)}px)`
          },
          children: eyebrow
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "div",
        {
          style: {
            fontFamily: FONT_SANS,
            fontSize,
            fontWeight: 900,
            color: C.textBright,
            letterSpacing: "-0.01em"
          },
          children: [
            renderLine(s1),
            renderLine(s2)
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Grain, { opacity: 0.06, blend: "soft-light" })
  ] });
};

// src/scenes/S3Overview.tsx
var import_remotion7 = require("remotion");
var import_jsx_runtime7 = require("react/jsx-runtime");
var OVERVIEW_DURATION = 116;
var SCENE_OVERVIEW_DEFAULTS = {
  chipText: "X\u6218\u8B66 \xB7 7 \u4EBA"
};
var PULL_EASE = bezier(0.2, 0, 0.25, 1);
var TIGHT = { cx: 1368, cy: 760, zoom: 1.72 };
var CAM2 = [
  { frame: 0, ...TIGHT },
  { frame: 14, ...TIGHT },
  { frame: 74, cx: 960, cy: 540, zoom: 1 },
  { frame: OVERVIEW_DURATION, cx: 960, cy: 540, zoom: 1 }
];
var SceneOverview = ({ chipText = SCENE_OVERVIEW_DEFAULTS.chipText }) => {
  usePromoFonts();
  const lf = (0, import_remotion7.useCurrentFrame)();
  const chipIn = ramp(lf, 1, 7, EASE.out);
  const chipOut = ramp(lf, 14, 8, EASE.swift);
  const chipOpacity = chipIn * (1 - chipOut);
  const chipY = (1 - chipIn) * 16 - chipOut * 12;
  const vignette = ramp(lf, 56, 16, EASE.smooth);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_remotion7.AbsoluteFill, { style: { backgroundColor: C.bg0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PageCam, { src: "textures/hi-graph-default.png", keys: CAM2, ease: PULL_EASE, bg: C.bg0 }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      "div",
      {
        style: {
          position: "absolute",
          left: 470,
          top: 366,
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          padding: "13px 30px 13px 24px",
          borderRadius: 999,
          background: "rgba(11,15,24,0.86)",
          border: `1.5px solid rgba(59,130,246,0.62)`,
          boxShadow: "0 0 36px rgba(59,130,246,0.28), 0 12px 30px rgba(0,0,0,0.45)",
          opacity: chipOpacity,
          transform: `translateY(${chipY.toFixed(2)}px)`
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "span",
            {
              style: {
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: C.xmen,
                boxShadow: "0 0 14px 2px rgba(59,130,246,0.85)",
                flex: "none"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "span",
            {
              style: {
                fontFamily: FONT_SANS,
                fontSize: 42,
                fontWeight: 800,
                letterSpacing: "0.01em",
                color: C.textBright,
                whiteSpace: "nowrap",
                lineHeight: 1.2
              },
              children: chipText
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      import_remotion7.AbsoluteFill,
      {
        style: {
          background: "radial-gradient(ellipse 88% 88% at 50% 50%, rgba(9,11,16,0) 58%, rgba(9,11,16,0.5) 100%)",
          opacity: vignette,
          pointerEvents: "none"
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Grain, { opacity: 0.05, blend: "soft-light" })
  ] });
};

// src/scenes/S4Search.tsx
var import_remotion8 = require("remotion");
var import_jsx_runtime8 = require("react/jsx-runtime");
var SEARCH_DURATION = 116;
var SCENE_SEARCH_DEFAULTS = {
  query: "\u94A2\u94C1\u4FA0"
};
var B = layoutData.searchbase.boxes.searchInput;
var ROW = layoutData.search.searchMatches[0].box;
var RES = layoutData.search.boxes.searchResults;
var DRAWER = layoutData.tony.boxes.drawer;
var CLICK_PT = { x: ROW.x + ROW.w / 2 + 60, y: ROW.y + ROW.h / 2 };
var ZOOMED = { cx: 915, cy: 215, zoom: 2.6 };
var FLAT = { cx: 960, cy: 540, zoom: 1 };
var CAM3 = [
  { frame: 0, ...FLAT },
  { frame: 2, ...FLAT },
  { frame: 13, ...ZOOMED },
  { frame: 42, ...ZOOMED },
  { frame: 60, ...FLAT },
  { frame: 66, ...FLAT },
  { frame: 92, cx: 1192, cy: 420, zoom: 1.35 },
  { frame: SEARCH_DURATION, cx: 1230, cy: 420, zoom: 1.4 }
];
var TYPE_START = 15;
var CHAR_F = 6;
var CLICK = 44;
var P0 = { x: 1150, y: 150 };
var SceneSearch = ({ query = SCENE_SEARCH_DEFAULTS.query }) => {
  usePromoFonts();
  const lf = (0, import_remotion8.useCurrentFrame)();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
  const chars = query.split("");
  const typedCount = lf < TYPE_START ? 0 : Math.min(chars.length, Math.floor((lf - TYPE_START) / CHAR_F) + 1);
  const typeDone = TYPE_START + chars.length * CHAR_F;
  const caretOn = lf >= TYPE_START - 2 && lf <= 46 && (lf <= typeDone || Math.floor((lf - typeDone) / 5) % 2 === 0);
  const ddT = ramp(lf, 31, 6, EASE.out);
  const cam = camAt(CAM3, lf);
  const mv = ramp(lf, 33, 10, EASE.swift);
  const ptr = {
    x: P0.x + (CLICK_PT.x - P0.x) * mv,
    y: P0.y + (CLICK_PT.y - P0.y) * mv + Math.sin(mv * Math.PI) * 24
  };
  const ptrO = (0, import_remotion8.interpolate)(lf, [31, 33, 44.5, 47], [0, 1, 1, 0], clamp);
  const press = (0, import_remotion8.interpolate)(lf, [CLICK - 1, CLICK + 1, CLICK + 5], [1, 0.84, 1], clamp);
  const irisT = ramp(lf, CLICK + 1, 12, EASE.swift);
  const irisRPage = 1560 * irisT / Math.max(cam.zoom, 0.01);
  const irisDone = irisT >= 0.999;
  const irisFeather = 80 / Math.max(cam.zoom, 0.01);
  const irisMask = `radial-gradient(circle at ${CLICK_PT.x}px ${CLICK_PT.y}px, #000 ${Math.max(0, irisRPage - irisFeather).toFixed(2)}px, transparent ${Math.max(0.01, irisRPage).toFixed(2)}px)`;
  const ringO = lf >= CLICK + 1 ? 1 - ramp(lf, 50, 9, EASE.smooth) : 0;
  const slideT = ramp(lf, 47, 18, EASE.snappy);
  const drawerX = 1942 - (1942 - DRAWER.x) * slideT;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_remotion8.AbsoluteFill, { style: { backgroundColor: C.bg0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(PageCam, { src: "textures/hi-searchbase-focus.png", keys: CAM3, bg: C.bg0, children: [
      !irisDone ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, zIndex: 1, pointerEvents: "none" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "div",
          {
            style: {
              position: "absolute",
              left: B.x + 16,
              top: B.y,
              height: B.h,
              display: "flex",
              alignItems: "center",
              fontFamily: FONT_SANS,
              fontSize: 16.5,
              fontWeight: 500,
              letterSpacing: "0.02em",
              color: C.textBright,
              whiteSpace: "pre",
              pointerEvents: "none"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: chars.slice(0, typedCount).join("") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                "span",
                {
                  style: {
                    display: "inline-block",
                    width: 1.9,
                    height: 21,
                    marginLeft: 2,
                    borderRadius: 1,
                    background: C.goldBar,
                    opacity: caretOn && lf < CLICK ? 1 : 0
                  }
                }
              )
            ]
          }
        ),
        lf >= 31 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          import_remotion8.Img,
          {
            src: (0, import_remotion8.staticFile)("textures/hi-search-results-tony.png"),
            style: {
              position: "absolute",
              left: RES.x,
              top: RES.y,
              width: RES.w,
              height: RES.h,
              display: "block",
              opacity: ddT,
              transform: `translateY(${((1 - ddT) * 10).toFixed(2)}px) scale(${(0.985 + 0.015 * ddT).toFixed(4)})`,
              transformOrigin: "50% 0%",
              filter: "drop-shadow(0 14px 26px rgba(0,0,0,0.5))",
              zIndex: 5
            }
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Ripple, { x: CLICK_PT.x, y: CLICK_PT.y, lf, start: CLICK, color: C.goldBar, rgb: "251,191,36" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Cursor, { x: ptr.x, y: ptr.y, zoom: cam.zoom, opacity: ptrO, press })
      ] }) : null,
      lf >= CLICK ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        import_remotion8.Img,
        {
          src: (0, import_remotion8.staticFile)("textures/hi-tony-focus-bg.png"),
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            display: "block",
            zIndex: 2,
            ...irisDone ? {} : { maskImage: irisMask, WebkitMaskImage: irisMask }
          }
        }
      ) : null,
      ringO > 1e-3 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "div",
        {
          style: {
            position: "absolute",
            left: CLICK_PT.x - irisRPage,
            top: CLICK_PT.y - irisRPage,
            width: irisRPage * 2,
            height: irisRPage * 2,
            borderRadius: "50%",
            boxSizing: "border-box",
            border: `${(4 / cam.zoom).toFixed(2)}px solid rgba(253,230,138,0.92)`,
            boxShadow: `0 0 ${(24 / cam.zoom).toFixed(2)}px rgba(253,230,138,0.8), inset 0 0 ${(18 / cam.zoom).toFixed(2)}px rgba(253,230,138,0.45)`,
            opacity: ringO,
            zIndex: 6,
            pointerEvents: "none"
          }
        }
      ) : null
    ] }),
    lf >= 48 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "div",
      {
        style: {
          position: "absolute",
          left: drawerX,
          top: DRAWER.y,
          width: DRAWER.w,
          height: DRAWER.h,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 34px 90px rgba(0,0,0,0.65)",
          zIndex: 40
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_remotion8.Img, { src: (0, import_remotion8.staticFile)("textures/hi-drawer-tony.png"), style: { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" } })
      }
    ) : null,
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Grain, { opacity: 0.05, blend: "soft-light" })
  ] });
};

// src/scenes/S5Filter.tsx
var import_remotion9 = require("remotion");
var import_jsx_runtime9 = require("react/jsx-runtime");
var FILTER_DURATION = 116;
var MORE = layoutData.filterOpen.boxes.filterMore;
var PANEL = layoutData.filterOpen.boxes.filterPanel;
var DONE = layoutData.filterOpen.boxes.filterDone;
var CHIP = layoutData.filterXmenPanel.chips.find((c) => c.facet === "factions" && c.value === "xmen").box;
var MORE_PT = { x: MORE.x + MORE.w / 2, y: MORE.y + MORE.h / 2 };
var CHIP_PT = { x: CHIP.x + CHIP.w / 2, y: CHIP.y + CHIP.h / 2 };
var DONE_PT = { x: DONE.x + DONE.w / 2, y: DONE.y + DONE.h / 2 };
var FLAT2 = { cx: 960, cy: 540, zoom: 1 };
var FRAME_A = { cx: 1212, cy: 506, zoom: 1.4 };
var FRAME_B = { cx: 1520, cy: 745, zoom: 2.4 };
var CAM4 = [
  { frame: 0, ...FLAT2 },
  { frame: 8, ...FLAT2 },
  { frame: 24, ...FRAME_A },
  { frame: 35, ...FRAME_A },
  { frame: 47, ...FRAME_B },
  { frame: 58, ...FRAME_B },
  { frame: 73, ...FLAT2 },
  { frame: FILTER_DURATION, ...FLAT2 }
];
var CLICK_MORE = 8;
var CLICK_CHIP = 29;
var CLICK_DONE = 58;
var SceneFilter = () => {
  usePromoFonts();
  const lf = (0, import_remotion9.useCurrentFrame)();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
  const cam = camAt(CAM4, lf);
  const inT = ramp(lf, 8, 12, EASE.snappy);
  const outT = ramp(lf, 58, 8, EASE.exit);
  const panelVisible = lf >= 8 && lf <= 66;
  const panelDx = (1 - inT) * 90 + outT * 110;
  const panelOpacity = ramp(lf, 8, 8, EASE.out) * (1 - ramp(lf, 58, 6, EASE.smooth));
  const panelScale = 0.975 + 0.025 * inT;
  const xmenOn = lf >= 32;
  const filtO = ramp(lf, 61, 10, EASE.smooth);
  const m1 = ramp(lf, 0, 7, EASE.swift);
  const p1 = { x: 1240 + (MORE_PT.x - 1240) * m1, y: 600 + (MORE_PT.y - 600) * m1 + Math.sin(m1 * Math.PI) * 42 };
  const o1 = Math.min(ramp(lf, 0, 2, EASE.linear), 1) * (1 - ramp(lf, 9, 4, EASE.smooth));
  const m2 = ramp(lf, 20, 8, EASE.swift);
  const p2 = { x: 1470 + (CHIP_PT.x - 1470) * m2, y: 245 + (CHIP_PT.y - 245) * m2 + Math.sin(m2 * Math.PI) * 16 };
  const o2 = ramp(lf, 19, 2, EASE.linear) * (1 - ramp(lf, 36, 4, EASE.smooth));
  const m3 = ramp(lf, 47, 8, EASE.swift);
  const p3 = { x: 1790 + (DONE_PT.x - 1790) * m3, y: 892 + (DONE_PT.y - 892) * m3 + Math.sin(m3 * Math.PI) * 12 };
  const o3 = ramp(lf, 46, 2, EASE.linear) * (1 - ramp(lf, 58, 3, EASE.smooth));
  const press = (t) => (0, import_remotion9.interpolate)(lf, [t - 1, t + 1, t + 4], [1, 0.84, 1], clamp);
  const ptr = lf < 16 ? { ...p1, o: o1, press: press(CLICK_MORE) } : lf < 44 ? { ...p2, o: o2, press: press(CLICK_CHIP) } : { ...p3, o: o3, press: press(CLICK_DONE) };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_remotion9.AbsoluteFill, { style: { backgroundColor: C.bg0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(PageCam, { src: "textures/hi-graph-default.png", keys: CAM4, bg: C.bg0, children: [
      filtO > 1e-3 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        import_remotion9.Img,
        {
          src: (0, import_remotion9.staticFile)("textures/hi-filtered-xmen.png"),
          style: { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, display: "block", opacity: filtO }
        }
      ) : null,
      panelVisible ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "div",
        {
          style: {
            position: "absolute",
            left: PANEL.x,
            top: PANEL.y,
            width: PANEL.w,
            height: PANEL.h,
            zIndex: 20,
            opacity: panelOpacity,
            transform: `translate(${panelDx.toFixed(2)}px, 0px) scale(${panelScale.toFixed(4)})`,
            transformOrigin: "100% 0%",
            filter: "drop-shadow(0 26px 60px rgba(0,0,0,0.6))"
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            import_remotion9.Img,
            {
              src: (0, import_remotion9.staticFile)(xmenOn ? "textures/hi-filter-panel-xmen.png" : "textures/hi-filter-panel-open.png"),
              style: { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }
            }
          )
        }
      ) : null,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Ripple, { x: MORE_PT.x, y: MORE_PT.y, lf, start: CLICK_MORE }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Ripple, { x: CHIP_PT.x, y: CHIP_PT.y, lf, start: CLICK_CHIP }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Ripple, { x: DONE_PT.x, y: DONE_PT.y, lf, start: CLICK_DONE }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Cursor, { x: ptr.x, y: ptr.y, zoom: cam.zoom, opacity: ptr.o, press: ptr.press })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Grain, { opacity: 0.05, blend: "soft-light" })
  ] });
};

// src/scenes/S6Edge.tsx
var import_remotion10 = require("remotion");
var import_jsx_runtime10 = require("react/jsx-runtime");
var EDGE_DURATION = 102;
var D = layoutData.default;
var PTS = D.edge10.pts;
var THOR = D.nodes.thor;
var LOKI = D.nodes.loki;
var DRAWER2 = layoutData.edge.boxes.drawer;
var MID = PTS[30];
var LABEL_W = 107.52;
var LABEL_H = 30.72;
var LABEL_C = { x: MID[0] - 3.67, y: MID[1] - 13.15 };
var CUM = [0];
for (let i = 1; i < PTS.length; i++) {
  CUM.push(CUM[i - 1] + Math.hypot(PTS[i][0] - PTS[i - 1][0], PTS[i][1] - PTS[i - 1][1]));
}
var TOTAL_LEN = CUM[CUM.length - 1];
var pointAt = (u) => {
  const d = clamp01(u) * TOTAL_LEN;
  let i = 1;
  while (i < CUM.length - 1 && CUM[i] < d) i += 1;
  const seg = CUM[i] - CUM[i - 1];
  const t = seg <= 1e-6 ? 1 : (d - CUM[i - 1]) / seg;
  return { x: PTS[i - 1][0] + (PTS[i][0] - PTS[i - 1][0]) * t, y: PTS[i - 1][1] + (PTS[i][1] - PTS[i - 1][1]) * t };
};
var PATH_D = PTS.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]} ${p[1]}`).join(" ");
var FLAT3 = { cx: 960, cy: 540, zoom: 1 };
var ZOOMED2 = { cx: 708, cy: 255, zoom: 2.2 };
var CAM5 = [
  { frame: 0, ...FLAT3 },
  { frame: 1, ...FLAT3 },
  { frame: 10, ...ZOOMED2 },
  { frame: 34, ...ZOOMED2 },
  { frame: 50, ...FLAT3 },
  { frame: 56, ...FLAT3 },
  { frame: 78, cx: 1234, cy: 404, zoom: 1.4 },
  { frame: EDGE_DURATION, cx: 1230, cy: 404, zoom: 1.4 }
];
var LINE0 = 12;
var LINE1 = 28;
var CLICK2 = 36;
var SceneEdge = () => {
  usePromoFonts();
  const lf = (0, import_remotion10.useCurrentFrame)();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
  const cam = camAt(CAM5, lf);
  const veilOn = ramp(lf, 5, 8, EASE.out);
  const p = ramp(lf, LINE0, LINE1 - LINE0, EASE.swift);
  const head = pointAt(p);
  const headO = lf >= LINE0 && lf <= LINE1 + 2 ? 1 - ramp(lf, LINE1, 5, EASE.out) : 0;
  const tailLen = Math.min(p, 0.13);
  const startT = ramp(lf, LINE0, 12, EASE.out);
  const arrRings = [0, 1].map((r) => {
    const s = LINE1 + r * 3;
    if (lf < s || lf > s + 13) return null;
    const t = ramp(lf, s, 12, EASE.out);
    return { r: 46 + (60 + r * 28) * t, o: (1 - t) * 0.95, w: r === 0 ? 3.5 : 2.2 };
  });
  const pillPop = ramp(lf, 26, 6, EASE.overshoot);
  const pillO = (0, import_remotion10.interpolate)(lf, [26, 28], [0, 1], clamp);
  const pillScale = 0.5 + 0.5 * pillPop;
  const mv = ramp(lf, 30, 6, EASE.swift);
  const ptr = {
    x: 618 + (LABEL_C.x - 618) * mv,
    y: 302 + (LABEL_C.y - 302) * mv + Math.sin(mv * Math.PI) * 18
  };
  const ptrO = ramp(lf, 29, 2, EASE.linear) * (1 - ramp(lf, 36.5, 2, EASE.linear));
  const press = (0, import_remotion10.interpolate)(lf, [CLICK2 - 1, CLICK2 + 1, CLICK2 + 4], [1, 0.84, 1], clamp);
  const irisT = ramp(lf, CLICK2 + 1, 12, EASE.swift);
  const irisRPage = 1560 * irisT / Math.max(cam.zoom, 0.01);
  const irisDone = irisT >= 0.999;
  const irisFeather = 80 / Math.max(cam.zoom, 0.01);
  const irisMask = `radial-gradient(circle at ${LABEL_C.x}px ${LABEL_C.y}px, #000 ${Math.max(0, irisRPage - irisFeather).toFixed(2)}px, transparent ${Math.max(0.01, irisRPage).toFixed(2)}px)`;
  const ringO = lf >= CLICK2 + 1 ? 1 - ramp(lf, 42, 9, EASE.smooth) : 0;
  const slideT = ramp(lf, 38, 18, EASE.snappy);
  const drawerX = 1942 - (1942 - DRAWER2.x) * slideT;
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_remotion10.AbsoluteFill, { style: { backgroundColor: C.bg0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(PageCam, { src: "textures/hi-graph-default.png", keys: CAM5, bg: C.bg0, children: [
      !irisDone ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        veilOn > 1e-3 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("svg", { width: 1920, height: 1080, style: { position: "absolute", left: 0, top: 0, opacity: veilOn, pointerEvents: "none" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("defs", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("filter", { id: "edgeCorridorBlur", x: "-30%", y: "-60%", width: "160%", height: "220%", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("feGaussianBlur", { stdDeviation: "40" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("mask", { id: "edgeCorridorMask", maskUnits: "userSpaceOnUse", x: 0, y: 0, width: 1920, height: 1080, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: "white" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("g", { filter: "url(#edgeCorridorBlur)", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("line", { x1: THOR.cx, y1: THOR.cy, x2: LOKI.cx, y2: LOKI.cy, stroke: "black", strokeWidth: 200, strokeLinecap: "round" }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: THOR.cx, cy: THOR.cy, r: 126, fill: "black" }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: LOKI.cx, cy: LOKI.cy, r: 126, fill: "black" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: "rgb(9,11,16)", opacity: 0.88, mask: "url(#edgeCorridorMask)" })
        ] }) : null,
        lf >= LINE0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("svg", { width: 1920, height: 1080, viewBox: "0 0 1920 1080", style: { position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("defs", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("linearGradient", { id: "edgeGrad", gradientUnits: "userSpaceOnUse", x1: THOR.cx, y1: THOR.cy, x2: LOKI.cx, y2: LOKI.cy, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("stop", { stopColor: "#FBBF24" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("stop", { offset: "0.45", stopColor: "#F59E0B" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("stop", { offset: "1", stopColor: "#22D3EE" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("filter", { id: "edgeGlowBlur", x: "-20%", y: "-80%", width: "140%", height: "260%", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("feGaussianBlur", { stdDeviation: "7" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("radialGradient", { id: "edgeHeadGlow", cx: "0.5", cy: "0.5", r: "0.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("stop", { stopColor: "#FFFFFF", stopOpacity: "0.95" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("stop", { offset: "0.35", stopColor: "#FDE68A", stopOpacity: "0.65" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("stop", { offset: "1", stopColor: "#FDE68A", stopOpacity: "0" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: PATH_D, fill: "none", stroke: "url(#edgeGrad)", strokeWidth: 18, strokeLinecap: "round", opacity: 0.6, filter: "url(#edgeGlowBlur)", pathLength: 1, strokeDasharray: `${p} 1` }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: PATH_D, fill: "none", stroke: "url(#edgeGrad)", strokeWidth: 7.5, strokeLinecap: "round", opacity: 0.95, pathLength: 1, strokeDasharray: `${p} 1` }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("path", { d: PATH_D, fill: "none", stroke: "#FFF8E1", strokeWidth: 2.8, strokeLinecap: "round", opacity: 0.95, pathLength: 1, strokeDasharray: `${p} 1` }),
          p > 0.02 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            "path",
            {
              d: PATH_D,
              fill: "none",
              stroke: "#FFFFFF",
              strokeWidth: 5.5,
              strokeLinecap: "round",
              opacity: 0.95,
              pathLength: 1,
              strokeDasharray: `${tailLen} 1`,
              strokeDashoffset: -(p - tailLen)
            }
          ) : null,
          startT < 1 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: THOR.cx, cy: THOR.cy, r: 46 + 54 * startT, fill: "none", stroke: "#FBBF24", strokeWidth: 3, opacity: (1 - startT) * 0.95 }) : null,
          arrRings.map(
            (a, i) => a ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: LOKI.cx, cy: LOKI.cy, r: a.r, fill: "none", stroke: "#22D3EE", strokeWidth: a.w, opacity: a.o }, i) : null
          ),
          headO > 1e-3 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: head.x, cy: head.y, r: 26, fill: "url(#edgeHeadGlow)", opacity: headO }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", { cx: head.x, cy: head.y, r: 6, fill: "#FFFFFF", opacity: headO })
          ] }) : null
        ] }) : null,
        lf >= 26 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          import_remotion10.Img,
          {
            src: (0, import_remotion10.staticFile)("textures/cut-edge-label.png"),
            style: {
              position: "absolute",
              left: LABEL_C.x - LABEL_W / 2,
              top: LABEL_C.y - LABEL_H / 2,
              width: LABEL_W,
              height: LABEL_H,
              display: "block",
              borderRadius: 999,
              opacity: pillO,
              transform: `scale(${pillScale.toFixed(4)})`,
              transformOrigin: "50% 50%",
              filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.6)) drop-shadow(0 0 10px rgba(253,230,138,0.4))",
              zIndex: 30
            }
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Ripple, { x: LABEL_C.x, y: LABEL_C.y, lf, start: CLICK2, color: C.goldBar, rgb: "251,191,36" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Cursor, { x: ptr.x, y: ptr.y, zoom: cam.zoom, opacity: ptrO, press })
      ] }) : null,
      lf >= CLICK2 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        import_remotion10.Img,
        {
          src: (0, import_remotion10.staticFile)("textures/hi-edge-focus-bg.png"),
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            width: 1920,
            height: 1080,
            display: "block",
            zIndex: 60,
            ...irisDone ? {} : { maskImage: irisMask, WebkitMaskImage: irisMask }
          }
        }
      ) : null,
      ringO > 1e-3 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "div",
        {
          style: {
            position: "absolute",
            left: LABEL_C.x - irisRPage,
            top: LABEL_C.y - irisRPage,
            width: irisRPage * 2,
            height: irisRPage * 2,
            borderRadius: "50%",
            boxSizing: "border-box",
            border: `${(4 / cam.zoom).toFixed(2)}px solid rgba(253,230,138,0.92)`,
            boxShadow: `0 0 ${(24 / cam.zoom).toFixed(2)}px rgba(253,230,138,0.8), inset 0 0 ${(18 / cam.zoom).toFixed(2)}px rgba(253,230,138,0.45)`,
            opacity: ringO,
            zIndex: 70,
            pointerEvents: "none"
          }
        }
      ) : null
    ] }),
    lf >= 39 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "div",
      {
        style: {
          position: "absolute",
          left: drawerX,
          top: DRAWER2.y,
          width: DRAWER2.w,
          height: DRAWER2.h,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 34px 90px rgba(0,0,0,0.65)",
          zIndex: 40
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_remotion10.Img, { src: (0, import_remotion10.staticFile)("textures/hi-drawer-edge.png"), style: { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" } })
      }
    ) : null,
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Grain, { opacity: 0.05, blend: "soft-light" })
  ] });
};

// src/scenes/S7Outro.tsx
var import_remotion11 = require("remotion");
var import_jsx_runtime11 = require("react/jsx-runtime");
var OUTRO_DURATION = 124;
var SCENE_OUTRO_DEFAULTS = {
  wordmark: "\u590D\u80545 \u4EBA\u7269\u5173\u7CFB\u56FE\u8C31",
  tagline: "\u5F00\u753B\u524D\uFF0C\u5148\u628A\u4EBA\u8BA4\u5168\u3002",
  micro: `AVENGERS: DOOMSDAY \xB7 ${layoutData.counts.nodes} \u4EBA\u7269 \xB7 ${layoutData.counts.edges} \u5173\u7CFB \xB7 ${layoutData.counts.factions} \u9635\u8425`,
  wordmarkSize: 112,
  taglineSize: 46,
  microSize: 36
};
var FLY_EASE = bezier(0.34, 1.4, 0.44, 1);
var CRANE_EASE = bezier(0.3, 0, 0.2, 1);
var GLYPH_EASE = bezier(0.2, 0.75, 0.3, 1);
var ELS = [
  { key: "brand", kind: "img", src: "textures/cut-brand.png", w: 253, h: 51.5, cx: 960, cy: 150, rot: 0, dx: 0, dy: -300, radius: 18, cue: 2 },
  { key: "search", kind: "img", src: "textures/cut-search-pill.png", w: 360, h: 34.6, cx: 360, cy: 268, rot: -3, dx: -560, dy: -180, radius: 18, cue: 4 },
  { key: "stats", kind: "img", src: "textures/cut-stats.png", w: 168, h: 46, cx: 1565, cy: 262, rot: 2.5, dx: 520, dy: -200, radius: 23, cue: 6 },
  { key: "drawer", kind: "img", src: "textures/crop-drawer-tony-top.png", w: 232, h: 177.2, cx: 190, cy: 566, rot: -4.5, dx: -540, dy: 60, radius: 20, cue: 8 },
  { key: "panel", kind: "img", src: "textures/hi-filter-panel-xmen.png", w: 150, h: 248.5, cx: 1738, cy: 560, rot: 3.5, dx: 520, dy: 40, radius: 18, cue: 10 },
  { key: "doom", kind: "doom", w: 150, h: 150, cx: 258, cy: 882, rot: 0, dx: -420, dy: 300, radius: 999, cue: 12 },
  { key: "edge", kind: "img", src: "textures/crop-edge-snapshot.png", w: 250, h: 109, cx: 632, cy: 926, rot: -2, dx: -120, dy: 320, radius: 16, cue: 14 },
  { key: "mobile", kind: "img", src: "textures/mobile.png", w: 96, h: 207.8, cx: 1642, cy: 884, rot: 4, dx: 420, dy: 280, radius: 18, cue: 16 },
  { key: "rail", kind: "img", src: "textures/cut-filter-rail.png", w: 330, h: 26.9, cx: 1228, cy: 952, rot: 1.5, dx: 160, dy: 320, radius: 14, cue: 18 }
];
var DUST = Array.from({ length: 20 }, (_, i) => ({
  x: (i * 439 + 137) % 1920,
  y0: (i * 613 + 271) % 1080,
  rise: 0.3 + i % 5 * 0.11,
  swayAmp: 9 + i % 4 * 5,
  swayFreq: 0.022 + i % 3 * 8e-3,
  phase: i * 0.83 % (Math.PI * 2),
  size: 2.4 + i % 3 * 0.9,
  opacity: 0.32 + i * 7 % 5 * 0.08
}));
var BOKEH = Array.from({ length: 6 }, (_, i) => ({
  x: (i * 701 + 260) % 1920,
  y0: (i * 389 + 640) % 1080,
  rise: 0.55 + i % 3 * 0.2,
  size: 14 + i % 3 * 7,
  opacity: 0.1 + i % 2 * 0.06
}));
var SceneOutro = ({
  wordmark = SCENE_OUTRO_DEFAULTS.wordmark,
  tagline = SCENE_OUTRO_DEFAULTS.tagline,
  micro = SCENE_OUTRO_DEFAULTS.micro,
  wordmarkSize = 112,
  taglineSize = 46,
  microSize = SCENE_OUTRO_DEFAULTS.microSize
}) => {
  usePromoFonts();
  const lf = (0, import_remotion11.useCurrentFrame)();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
  const fadeOut = 1 - ramp(lf, OUTRO_DURATION - 10, 10, EASE.exit);
  const blurBack = (0, import_remotion11.interpolate)(lf, [0, 24], [10, 22], { ...clamp, easing: bezier(0.4, 0, 0.4, 1) });
  const bgIn = ramp(lf, 0, 18, EASE.out);
  const recede = (0, import_remotion11.interpolate)(lf, [44, 54], [0, 1], clamp);
  const craneT = (0, import_remotion11.interpolate)(lf, [0, 40], [0, 1], { ...clamp, easing: CRANE_EASE });
  const pushT = ramp(lf, 36, OUTRO_DURATION - 36, EASE.smooth);
  const camScale = 1.06 - 0.06 * craneT + 0.035 * pushT;
  const camTilt = 4 * (1 - craneT);
  const sweepX = (0, import_remotion11.interpolate)(lf, [2, 14], [-700, 2020], { ...clamp, easing: bezier(0.4, 0, 0.6, 1) });
  const sweepOpacity = (0, import_remotion11.interpolate)(lf, [2, 5, 11, 14], [0, 0.12, 0.12, 0], clamp);
  const stageLight = (0, import_remotion11.interpolate)(lf, [28, 36, 46], [0, 0.75, 0.5], clamp);
  const markT = ramp(lf, 28, 9, GLYPH_EASE);
  const glyphs = wordmark.split("");
  let gi = -1;
  const rule = ramp(lf, 46, 12, bezier(0.3, 0, 0.2, 1));
  const ruleExt = (0, import_remotion11.interpolate)(lf, [46, 54], [0, 1], { ...clamp, easing: bezier(0.3, 0, 0.2, 1) });
  const ruleExtFade = (0, import_remotion11.interpolate)(lf, [54, 60], [1, 0], clamp);
  const tagT = ramp(lf, 54, 12, EASE.out);
  const microT = ramp(lf, 60, 12, EASE.out);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_remotion11.AbsoluteFill, { style: { background: "#05070B" }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_remotion11.AbsoluteFill, { style: { opacity: fadeOut, background: C.bg0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_remotion11.AbsoluteFill, { style: { transform: `perspective(1400px) rotateX(${camTilt.toFixed(3)}deg) scale(${camScale.toFixed(4)})`, transformOrigin: "50% 45%" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_remotion11.AbsoluteFill, { style: { opacity: bgIn }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_remotion11.Img, { src: (0, import_remotion11.staticFile)("textures/bg-empty.png"), style: { position: "absolute", inset: 0, width: 1920, height: 1080, objectFit: "cover" } }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          import_remotion11.Img,
          {
            src: (0, import_remotion11.staticFile)("textures/graph-default.png"),
            style: {
              position: "absolute",
              inset: 0,
              width: 1920,
              height: 1080,
              objectFit: "cover",
              filter: `blur(${blurBack.toFixed(2)}px) saturate(1.15)`,
              transform: "scale(1.08)",
              opacity: 0.62
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          import_remotion11.AbsoluteFill,
          {
            style: {
              background: "radial-gradient(ellipse 72% 68% at 50% 47%, rgba(9,11,16,0.5) 0%, rgba(9,11,16,0.76) 58%, rgba(9,11,16,0.94) 100%)"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_remotion11.AbsoluteFill, { style: { background: "radial-gradient(700px 520px at 8% 88%, rgba(59,130,246,0.16) 0%, rgba(59,130,246,0) 70%)" } }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_remotion11.AbsoluteFill, { style: { background: "radial-gradient(700px 520px at 92% 86%, rgba(239,68,68,0.13) 0%, rgba(239,68,68,0) 70%)" } })
      ] }),
      ELS.map((el) => {
        if (lf < el.cue) return null;
        const t = (0, import_remotion11.interpolate)(lf, [el.cue, el.cue + 12], [0, 1], { ...clamp, easing: FLY_EASE });
        const opacity = (0, import_remotion11.interpolate)(lf, [el.cue, el.cue + 3], [0, 1], clamp);
        const x = el.dx * (1 - t);
        const y = el.dy * (1 - t);
        const rot = el.rot * (2 - t);
        const scale = 1.12 - 0.12 * t;
        const air = Math.max(0, 1 - t);
        const shadow = air > 0.01 ? `0 ${10 + 26 * air}px ${24 + 46 * air}px rgba(0,0,0,${0.34 + 0.24 * air}), 0 2px 6px rgba(0,0,0,0.3)` : "0 14px 30px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)";
        const posAt = (fr) => {
          const tt = (0, import_remotion11.interpolate)(fr, [el.cue, el.cue + 12], [0, 1], { ...clamp, easing: FLY_EASE });
          return [el.dx * (1 - tt), el.dy * (1 - tt)];
        };
        const vx = velocity((fr) => posAt(fr)[0], lf);
        const vy = velocity((fr) => posAt(fr)[1], lf);
        const land = (0, import_remotion11.interpolate)(lf, [el.cue + 9, el.cue + 12, el.cue + 16], [0, 1, 0], clamp);
        const isDoom = el.kind === "doom";
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(SpeedBlur, { vx, vy, amount: 0.3, max: 22, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "div",
          {
            style: {
              position: "absolute",
              left: el.cx - el.w / 2,
              top: el.cy - el.h / 2,
              width: el.w,
              height: el.h,
              transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${(scale * (1 - 0.015 * land)).toFixed(4)})`,
              transformOrigin: "center center",
              borderRadius: el.radius,
              overflow: "hidden",
              background: isDoom ? "#111625" : "#0B0F18",
              boxShadow: isDoom ? `0 0 0 3px ${C.red}, 0 0 42px 6px rgba(239,68,68,0.55), ${shadow}` : shadow,
              opacity: opacity * (1 - 0.12 * recede),
              filter: `saturate(${(1 - 0.08 * recede).toFixed(3)})`
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              import_remotion11.Img,
              {
                src: (0, import_remotion11.staticFile)(isDoom ? "textures/avatars/doom.jpeg" : el.src),
                style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }
              }
            )
          }
        ) }, el.key);
      })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_remotion11.AbsoluteFill, { style: { pointerEvents: "none" }, children: [
      DUST.map((d, i) => {
        const y = ((d.y0 - lf * d.rise) % 1080 + 1080) % 1080;
        const x = d.x + Math.sin(lf * d.swayFreq + d.phase) * d.swayAmp;
        const twinkle = 0.7 + 0.3 * Math.sin(lf * 0.21 + d.phase * 3);
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "div",
          {
            style: {
              position: "absolute",
              left: x,
              top: y,
              width: d.size,
              height: d.size,
              borderRadius: "50%",
              background: "rgba(253,224,150,0.95)",
              opacity: d.opacity * twinkle * ramp(lf, 4, 16, EASE.out),
              boxShadow: `0 0 ${d.size * 2.5}px ${d.size * 0.6}px rgba(251,191,36,0.55)`
            }
          },
          i
        );
      }),
      BOKEH.map((b, i) => {
        const y = ((b.y0 - lf * b.rise) % 1180 + 1180) % 1180 - 50;
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "div",
          {
            style: {
              position: "absolute",
              left: b.x,
              top: y,
              width: b.size,
              height: b.size,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(253,230,138,0.9) 0%, rgba(253,230,138,0.35) 55%, rgba(253,230,138,0) 72%)",
              opacity: b.opacity * ramp(lf, 8, 20, EASE.out),
              filter: "blur(2px)"
            }
          },
          `b${i}`
        );
      })
    ] }),
    sweepOpacity > 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_remotion11.AbsoluteFill, { style: { pointerEvents: "none", mixBlendMode: "overlay" }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "div",
      {
        style: {
          position: "absolute",
          top: 0,
          bottom: 0,
          left: sweepX - 300,
          width: 600,
          background: "linear-gradient(90deg, rgba(255,244,224,0), rgba(255,244,224,1) 50%, rgba(255,244,224,0))",
          opacity: sweepOpacity
        }
      }
    ) }) : null,
    stageLight > 1e-3 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      import_remotion11.AbsoluteFill,
      {
        style: {
          pointerEvents: "none",
          background: "radial-gradient(820px 400px at 960px 498px, rgba(253,230,138,0.26) 0%, rgba(245,158,11,0.13) 45%, rgba(245,158,11,0) 75%)",
          opacity: stageLight,
          mixBlendMode: "screen"
        }
      }
    ) : null,
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { position: "absolute", left: 0, right: 0, top: 0, paddingTop: 400, textAlign: "center", pointerEvents: "none" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            fontFamily: FONT_SANS,
            fontSize: wordmarkSize,
            fontWeight: 900,
            lineHeight: 1.1,
            color: "#F8FAFC",
            letterSpacing: "0.012em",
            textShadow: "0 2px 0 rgba(255,255,255,0.06), 0 18px 44px rgba(0,0,0,0.6)"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "div",
              {
                style: {
                  opacity: markT,
                  transform: `translateY(${((1 - markT) * 28).toFixed(2)}px) scale(${(1.35 - 0.35 * markT).toFixed(4)})`,
                  filter: markT < 0.995 ? `blur(${((1 - markT) * 8).toFixed(2)}px)` : void 0,
                  display: "flex"
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(BrandMarkTile, { size: 104, glow: 1.3 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: { display: "flex", alignItems: "center" }, children: glyphs.map((ch, idx) => {
              if (ch === " ") return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { style: { display: "inline-block", width: "0.28em" } }, idx);
              gi += 1;
              const delay = Math.round(30 + gi * 1.8);
              const t = ramp(lf, delay, 8, GLYPH_EASE);
              const isFive = ch === "5";
              return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                "span",
                {
                  style: {
                    display: "inline-block",
                    whiteSpace: "pre",
                    opacity: t,
                    transform: `translateY(${((1 - t) * 28).toFixed(2)}px) scale(${(1.35 - 0.35 * t).toFixed(4)})`,
                    filter: t < 0.995 ? `blur(${((1 - t) * 8).toFixed(2)}px)` : void 0
                  },
                  children: isFive ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                    "span",
                    {
                      style: {
                        display: "inline-block",
                        background: "linear-gradient(180deg, #FDE68A 0%, #FBBF24 46%, #F59E0B 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                        paddingRight: "0.03em",
                        textShadow: "none"
                      },
                      children: ch
                    }
                  ) : ch
                },
                idx
              );
            }) })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { position: "relative", height: 6, width: 240, margin: "32px auto 0" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "div",
          {
            style: {
              position: "absolute",
              inset: 0,
              borderRadius: 3,
              background: "linear-gradient(90deg, #FDE68A 0%, #F59E0B 100%)",
              transform: `scaleX(${rule.toFixed(4)})`,
              boxShadow: "0 0 20px rgba(251,191,36,0.5)"
            }
          }
        ),
        ruleExt > 0 && ruleExtFade > 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: { position: "absolute", top: 2.5, height: 1, right: "100%", width: 190 * ruleExt, background: "rgba(253,230,138,0.75)", opacity: ruleExtFade } }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: { position: "absolute", top: 2.5, height: 1, left: "100%", width: 190 * ruleExt, background: "rgba(253,230,138,0.75)", opacity: ruleExtFade } })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        "div",
        {
          style: {
            fontFamily: FONT_SANS,
            fontSize: taglineSize,
            fontWeight: 700,
            letterSpacing: "0.02em",
            color: C.text,
            marginTop: 30,
            opacity: tagT,
            transform: `translateY(${((1 - tagT) * 8).toFixed(2)}px)`,
            textShadow: "0 2px 16px rgba(0,0,0,0.6)"
          },
          children: tagline
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        "div",
        {
          style: {
            fontFamily: FONT_MONO,
            fontSize: microSize,
            fontWeight: 400,
            letterSpacing: "0.14em",
            color: C.text2,
            marginTop: 22,
            opacity: microT,
            transform: `translateY(${((1 - microT) * 6).toFixed(2)}px)`,
            whiteSpace: "pre"
          },
          children: micro
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Grain, { opacity: 0.07, blend: "soft-light" })
  ] }) });
};

// src/Main.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var FPS = 30;
var SOURCE_BEAT0 = 0.2532584099311014;
var BEAT_INT = 0.4838003547587633;
var OUTPUT_AUDIO_OFFSET_F = 1.28;
var BGM_SOURCE_START_F = 28;
var BGM_START = Math.round(BGM_SOURCE_START_F - OUTPUT_AUDIO_OFFSET_F);
var beatF = (n) => Math.round(BGM_START + OUTPUT_AUDIO_OFFSET_F + (SOURCE_BEAT0 + n * BEAT_INT) * FPS);
var SHOTS = {
  open: { from: 0, duration: beatF(4) },
  // 0-94    b4
  hero: { from: beatF(4), duration: beatF(12) - beatF(4) },
  // 94-210  b12
  cardA: { from: beatF(12), duration: beatF(16) - beatF(12) },
  // 210-268 b16
  overview: { from: beatF(16), duration: beatF(24) - beatF(16) },
  // 268-384 b24
  search: { from: beatF(24), duration: beatF(32) - beatF(24) },
  // 384-500 b32 (music drop)
  cardB: { from: beatF(32), duration: beatF(36) - beatF(32) },
  // 500-558 b36
  filter: { from: beatF(36), duration: beatF(44) - beatF(36) },
  // 558-674 b44
  edge: { from: beatF(44), duration: beatF(51) - beatF(44) },
  // 674-776 b51
  outro: { from: beatF(51), duration: TOTAL - beatF(51) }
  // 776-900
};
var TITLE_CARDS = {
  cardA: {
    eyebrow: "01 \xB7 \u5168\u666F\u603B\u89C8",
    line1: "35 \u4F4D\u4EBA\u7269\uFF0C86 \u6BB5\u5173\u7CFB",
    line2: "\u8C01\u8DDF\u8C01\u6709\u8FC7\u8282\uFF0C*\u4E00\u5F20\u56FE*\u770B\u6E05\u3002"
  },
  cardB: {
    eyebrow: "02 \xB7 \u7B5B\u9009\u4EBA\u7269",
    line1: "\u60F3\u53EA\u770B X \u6218\u8B66\uFF1F",
    line2: "\u7528\u300C*\u7B5B\u9009\u4EBA\u7269*\u300D\uFF0C\u6309\u9635\u8425\u6311\u4EBA\u3002"
  }
};
var CAPTIONS = [
  {
    id: "cap-overview",
    label: "\u5B57\u5E55 \xB7 11 \u4E2A\u9635\u8425",
    from: SHOTS.overview.from + 28,
    duration: SHOTS.overview.duration - 28,
    text: "*11 \u4E2A\u9635\u8425*\uFF0C\u6309\u989C\u8272\u5206\u533A\uFF0C\u4E00\u773C\u770B\u6E05\u8C01\u8DDF\u8C01\u4E00\u4F19\u3002",
    fontSize: 58
  },
  {
    id: "cap-search",
    label: "\u5B57\u5E55 \xB7 \u94A2\u94C1\u4FA0\u6CA1\u590D\u6D3B",
    from: SHOTS.search.from + 40,
    duration: SHOTS.search.duration - 40,
    text: "\u94A2\u94C1\u4FA0\u6CA1\u590D\u6D3B\u3002\n\u957F\u7740\u540C\u4E00\u5F20\u8138\u7684\uFF0C\u662F*\u6BC1\u706D\u535A\u58EB*\u3002",
    fontSize: 58
  },
  {
    id: "cap-filter",
    label: "\u5B57\u5E55 \xB7 \u9009 X \u6218\u8B66",
    from: SHOTS.filter.from + 31,
    duration: SHOTS.filter.duration - 31,
    text: "\u9009\u300CX\u6218\u8B66\u300D\uFF0C\u5168\u56FE\u53EA\u5269 *7 \u4E2A\u4EBA\u300113 \u6761\u5173\u7CFB*\u3002",
    fontSize: 58
  },
  {
    id: "cap-edge",
    label: "\u5B57\u5E55 \xB7 \u70B9\u5F00\u8FDE\u7EBF",
    from: SHOTS.edge.from + 40,
    duration: SHOTS.edge.duration - 40,
    text: "\u70B9\u5F00\u8FDE\u7EBF\uFF0C*\u5927\u767D\u8BDD*\u8BB2\u6E05\u8FD9\u6BB5\u5173\u7CFB\u3002",
    fontSize: 58
  }
];
var parseCaption = (text) => text.split("\n").map((line) => {
  const m = line.match(/^(.*?)\*(.+?)\*(.*)$/);
  if (!m) return { text: line };
  return { text: m[1] + m[2] + m[3], accent: m[2] };
});
var CaptionUnit = ({ text = "", fontSize = 58 }) => {
  usePromoFonts();
  const lf = (0, import_remotion12.useCurrentFrame)();
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Caption, { lines: parseCaption(text), lf, from: 0, fontSize });
};
CaptionUnit.displayName = "Caption";
var TitleCardUnit = ({ duration = 58, ...style }) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TitleCard, { duration, ...style });
TitleCardUnit.displayName = "TitleCard";
var SOURCE_PEAK_LAG_F = {
  "sfx/fs-653910.mp3": 0.45,
  // soft-hit: 0.015s
  "sfx/fs-879272.mp3": 0.45,
  // Low Thud: 0.015s
  "sfx/fs-842480.mp3": 0.15,
  // Switch-090: 0.005s
  "sfx/fs-812688.mp3": 6.45,
  // Whoosh 051: 0.215s
  "sfx/fs-648729.mp3": 19.05,
  // Cinematic Woosh 010: 0.635s
  "sfx/fs-648732.mp3": 31.35,
  // Cinematic Woosh 011: 1.045s
  "sfx/fs-812681.mp3": 4.95,
  // Whoosh 044: 0.165s
  "sfx/fs-812682.mp3": 4.65,
  // Whoosh 045: 0.155s
  "sfx/fs-511865.mp3": 24.15,
  // Riser Hit 019: 0.805s (the hit at the end of the riser)
  "sfx/fs-558238.mp3": 4.35,
  // Distorted Impact Short: 0.145s
  "sfx/fs-879797.mp3": 6.15,
  // Shine Chime: 0.205s
  "sfx/fs-880771.mp3": 3.15,
  // Sparkle Burst: 0.105s
  "sfx/fs-348238.mp3": 0.45,
  // Mech keyboard 02: 0.015s
  "sfx/fs-348239.mp3": 0.45,
  // Mech keyboard 01: 0.015s
  "sfx/fs-678248.mp3": 14.55,
  // Mouse Click: 0.485s (single click inside 1.24s file)
  "sfx/fs-632763.mp3": 2.25,
  // Transition Swoosh: 0.075s
  "sfx/fs-428073.mp3": 14.85
  // Sub Drop Smooth: 0.495s
};
var sfxFrom = (targetPeakF, src) => Math.max(0, Math.round(targetPeakF - (SOURCE_PEAK_LAG_F[src] ?? 0) - OUTPUT_AUDIO_OFFSET_F));
var S = SHOTS;
var cue = (targetPeakF, src, volume, durationInFrames, label) => ({
  from: sfxFrom(targetPeakF, src),
  src,
  volume,
  durationInFrames,
  label
});
var SFX = [
  // ── S0 open ──
  cue(S.open.from + 10, "sfx/fs-653910.mp3", 0.5, 12, "S0 \u54C1\u724C\u6807\u843D\u5730 soft-hit"),
  cue(S.open.from + 34, "sfx/fs-879797.mp3", 0.8, 72, "S0 \u5B57\u6807\u5B8C\u6210 / \u300C5\u300Dglint Shine Chime"),
  // ── S1 hero ──
  cue(S.hero.from + 1, "sfx/fs-842480.mp3", 0.9, 10, "S1 \u821E\u53F0\u706F\u63A8\u95F8 Switch"),
  cue(S.hero.from + 11, "sfx/fs-812688.mp3", 0.3, 40, "S1 \u5149\u6C60\u6E38\u8D70 Whoosh"),
  cue(S.hero.from + 25, "sfx/fs-879272.mp3", 0.5, 18, "S1 \u5149\u6C60\u9501\u5B9A\u6BC1\u706D\u535A\u58EB Low Thud"),
  cue(S.hero.from + 39, "sfx/fs-648729.mp3", 0.46, 52, "S1 3D \u63A8\u8FD1 Cinematic Woosh"),
  cue(S.hero.from + 52, "sfx/fs-879797.mp3", 0.8, 60, "S1 \u8F6E\u5ED3\u5149\u675F\u7B2C\u4E00\u5708 Shine Chime"),
  cue(S.hero.from + 56, "sfx/fs-812682.mp3", 0.26, 40, "S1 \u6CE8\u8BB0\u6D6E\u8D77 Whoosh"),
  cue(S.hero.from + 70, "sfx/fs-653910.mp3", 0.4, 12, "S1 \u9A6C\u514B\u7B14\u9AD8\u4EAE soft-hit"),
  cue(S.hero.from + 86, "sfx/fs-558238.mp3", 0.5, 60, "S1 \u4E3B\u89D2\u8282\u70B9\u5F52\u4F4D Impact"),
  // ── card A ──
  cue(S.cardA.from + 1, "sfx/fs-632763.mp3", 0.42, 24, "\u5B57\u5361 A \u5165\u573A Transition Swoosh"),
  cue(S.cardA.from + 30, "sfx/fs-653910.mp3", 0.32, 12, "\u5B57\u5361 A \u5F3A\u8C03\u4E0B\u5212\u7EBF soft-hit"),
  // ── S3 overview ──
  cue(S.overview.from + 1, "sfx/fs-879272.mp3", 0.42, 18, "S3 \u5207\u5165 X\u6218\u8B66 \u7279\u5199 Low Thud"),
  cue(S.overview.from + 42, "sfx/fs-648732.mp3", 0.42, 70, "S3 \u62C9\u8FDC\u770B\u5168\u56FE Cinematic Woosh 011"),
  cue(S.overview.from + 76, "sfx/fs-879797.mp3", 0.85, 60, "S3 \u5168\u56FE\u843D\u5B9A Shine Chime"),
  // ── S4 search ──
  cue(S.search.from + 1, "sfx/fs-653910.mp3", 0.4, 12, "S4 \u5207\u5165 soft-hit"),
  cue(S.search.from + 8, "sfx/fs-812681.mp3", 0.34, 40, "S4 \u63A8\u8FD1\u641C\u7D22\u6846 Whoosh"),
  cue(S.search.from + 15, "sfx/fs-348239.mp3", 0.6, 12, "S4 \u6253\u5B57\u300C\u94A2\u300DMECH-KEYBOARD-01"),
  cue(S.search.from + 21, "sfx/fs-348238.mp3", 0.52, 12, "S4 \u6253\u5B57\u300C\u94C1\u300DMECH-KEYBOARD-02"),
  cue(S.search.from + 27, "sfx/fs-348239.mp3", 0.52, 12, "S4 \u6253\u5B57\u300C\u4FA0\u300DMECH-KEYBOARD-01"),
  cue(S.search.from + 32, "sfx/fs-842480.mp3", 1, 10, "S4 \u7ED3\u679C\u884C\u5C55\u5F00 Switch"),
  cue(S.search.from + 44, "sfx/fs-678248.mp3", 0.34, 24, "S4 \u70B9\u51FB\u7ED3\u679C\u884C Mouse Click"),
  cue(S.search.from + 46, "sfx/fs-632763.mp3", 0.5, 24, "S4 \u5207\u6362\u6863\u6848\u9875 Transition Swoosh"),
  cue(S.search.from + 55, "sfx/fs-879797.mp3", 0.85, 60, "S4 \u6863\u6848\u62BD\u5C49\u6ED1\u5165 Shine Chime"),
  cue(S.search.from + 80, "sfx/fs-812682.mp3", 0.34, 40, "S4 \u7F13\u63A8\u6863\u6848 Whoosh"),
  // ── card B (music drop at b32) ──
  cue(S.cardB.from, "sfx/fs-428073.mp3", 0.1, 100, "\u5B57\u5361 B \u97F3\u4E50 drop \u57AB\u5E95 Sub Drop"),
  cue(S.cardB.from + 1, "sfx/fs-632763.mp3", 0.44, 24, "\u5B57\u5361 B \u5165\u573A Transition Swoosh"),
  cue(S.cardB.from + 27, "sfx/fs-653910.mp3", 0.32, 12, "\u5B57\u5361 B \u5F3A\u8C03\u4E0B\u5212\u7EBF soft-hit"),
  // ── S5 filter ──
  cue(S.filter.from + 1, "sfx/fs-653910.mp3", 0.42, 12, "S5 \u5207\u5165 soft-hit"),
  cue(S.filter.from + 8, "sfx/fs-678248.mp3", 0.34, 24, "S5 \u70B9\u51FB\u300C\u7B5B\u9009\u4EBA\u7269\u300DMouse Click"),
  cue(S.filter.from + 11, "sfx/fs-632763.mp3", 0.5, 24, "S5 \u7B5B\u9009\u9762\u677F\u5C55\u5F00 Transition Swoosh"),
  cue(S.filter.from + 29, "sfx/fs-678248.mp3", 0.34, 24, "S5 \u70B9\u51FB\u300CX\u6218\u8B66\u300Dchip Mouse Click (b38)"),
  cue(S.filter.from + 29, "sfx/fs-653910.mp3", 0.42, 12, "S5 chip \u9009\u4E2D soft-hit"),
  cue(S.filter.from + 41, "sfx/fs-812688.mp3", 0.5, 40, "S5 \u955C\u5934\u4E0B\u79FB\u5230\u547D\u4E2D\u6570 Whoosh"),
  cue(S.filter.from + 58, "sfx/fs-678248.mp3", 0.34, 24, "S5 \u70B9\u51FB\u300C\u5B8C\u6210\u300DMouse Click (b40)"),
  cue(S.filter.from + 66, "sfx/fs-648729.mp3", 0.54, 52, "S5 \u9762\u677F\u6536\u8D77 / \u62C9\u56DE\u5168\u56FE Cinematic Woosh"),
  cue(S.filter.from + 74, "sfx/fs-879797.mp3", 0.85, 60, "S5 7 \u4EBA\u91CD\u6392\u843D\u5B9A Shine Chime (b41)"),
  // ── S6 edge ──
  cue(S.edge.from + 1, "sfx/fs-879272.mp3", 0.42, 18, "S6 \u5207\u5165\u8F6F\u808B\u7279\u5199 Low Thud"),
  cue(S.edge.from + 5, "sfx/fs-812682.mp3", 0.44, 40, "S6 \u63A8\u8FD1\u8FDE\u7EBF Whoosh"),
  cue(S.edge.from + 27, "sfx/fs-812688.mp3", 0.46, 40, "S6 \u5149\u7EBF\u753B\u51FA Whoosh"),
  cue(S.edge.from + 28, "sfx/fs-879797.mp3", 0.85, 60, "S6 \u5149\u7EBF\u62B5\u8FBE\u6D1B\u57FA Shine Chime"),
  cue(S.edge.from + 36, "sfx/fs-678248.mp3", 0.34, 24, "S6 \u70B9\u51FB\u300C\u51A4\u79CD\u5144\u5F1F\u300D\u6807\u7B7E Mouse Click"),
  cue(S.edge.from + 36, "sfx/fs-653910.mp3", 0.4, 12, "S6 \u6807\u7B7E\u70B9\u51FB soft-hit"),
  cue(S.edge.from + 37, "sfx/fs-632763.mp3", 0.5, 24, "S6 \u5207\u6362\u5173\u7CFB\u6863\u6848 Transition Swoosh"),
  cue(S.edge.from + 42, "sfx/fs-879797.mp3", 0.85, 60, "S6 \u5173\u7CFB\u62BD\u5C49\u6ED1\u5165 Shine Chime"),
  cue(S.edge.from + 68, "sfx/fs-812681.mp3", 0.44, 40, "S6 \u7F13\u63A8\u5173\u7CFB\u62BD\u5C49 Whoosh"),
  // ── S7 outro ──
  cue(S.outro.from + 10, "sfx/fs-648729.mp3", 0.5, 52, "S7 \u5408\u5F71\u5143\u7D20\u56DB\u65B9\u98DE\u5165 Cinematic Woosh"),
  cue(S.outro.from + 29, "sfx/fs-511865.mp3", 0.42, 108, "S7 riser\u2192impact \u5B57\u6807\u843D\u5B9A (b53)"),
  cue(S.outro.from + 29, "sfx/fs-879272.mp3", 0.38, 18, "S7 \u843D\u5B9A\u4F4E\u9891\u57AB\u5C42 Low Thud"),
  cue(S.outro.from + 58, "sfx/fs-880771.mp3", 0.9, 68, "S7 \u91D1\u7EBF\u6536\u675F Sparkle Burst (b55)")
];
var BGM_VOLUME = { quiet: 0.3, groove: 0.34, outro: 0.38 };
var bgmVolume = (t) => {
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
  const fadeIn = (0, import_remotion12.interpolate)(t, [0, 14], [0, 1], { ...clamp, easing: EASE.smooth });
  const level = (0, import_remotion12.interpolate)(t, [448, 470], [BGM_VOLUME.quiet, BGM_VOLUME.groove], clamp);
  const outro = (0, import_remotion12.interpolate)(t, [738, 758], [1, BGM_VOLUME.outro / BGM_VOLUME.groove], clamp);
  const fadeOut = (0, import_remotion12.interpolate)(t, [846, TOTAL - BGM_START], [1, 0], { ...clamp, easing: bezier(0.4, 0, 0.6, 1) });
  return fadeIn * level * outro * fadeOut;
};
var Main = ({ bgm = true }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_remotion12.AbsoluteFill, { style: { backgroundColor: C.bg0, fontFamily: FONT_SANS }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.open.from, durationInFrames: SHOTS.open.duration, name: "S0 \u5F00\u573A\u5B57\u6807", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SceneOpen, { ...SCENE_OPEN_DEFAULTS }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.hero.from, durationInFrames: SHOTS.hero.duration, name: "S1 \u805A\u5149\u9501\u5B9A", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SceneHero, { ...SCENE_HERO_DEFAULTS }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.cardA.from, durationInFrames: SHOTS.cardA.duration, name: "\u5B57\u5361 A", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TitleCard, { ...SCENE_CARD_DEFAULTS, ...TITLE_CARDS.cardA, duration: SHOTS.cardA.duration }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.overview.from, durationInFrames: SHOTS.overview.duration, name: "S3 \u62C9\u8FDC\u770B\u5168\u56FE", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SceneOverview, { ...SCENE_OVERVIEW_DEFAULTS }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.search.from, durationInFrames: SHOTS.search.duration, name: "S4 \u641C\u7D22\u6863\u6848", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SceneSearch, { ...SCENE_SEARCH_DEFAULTS }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.cardB.from, durationInFrames: SHOTS.cardB.duration, name: "\u5B57\u5361 B", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TitleCard, { ...SCENE_CARD_DEFAULTS, ...TITLE_CARDS.cardB, duration: SHOTS.cardB.duration }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.filter.from, durationInFrames: SHOTS.filter.duration, name: "S5 \u7B5B\u9009\u4EBA\u7269", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SceneFilter, {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.edge.from, durationInFrames: SHOTS.edge.duration, name: "S6 \u70B9\u5F00\u8FDE\u7EBF", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SceneEdge, {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: SHOTS.outro.from, durationInFrames: SHOTS.outro.duration, name: "S7 \u5408\u5F71\u6536\u5C3E", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SceneOutro, { ...SCENE_OUTRO_DEFAULTS }) }),
    CAPTIONS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: c.from, durationInFrames: c.duration, name: c.label, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(CaptionUnit, { text: c.text, fontSize: c.fontSize }) }, c.id)),
    SFX.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: s.from, durationInFrames: s.durationInFrames, name: `SFX \xB7 ${s.label}`, layout: "none", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Audio, { src: (0, import_remotion12.staticFile)(`audio/${s.src}`), volume: s.volume }) }, `sfx-${i}`)),
    bgm ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Sequence, { from: BGM_START, durationInFrames: TOTAL - BGM_START, name: "BGM \xB7 tech-house", layout: "none", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_remotion12.Audio, { src: (0, import_remotion12.staticFile)("audio/bgm.mp3"), volume: bgmVolume }) }) : null
  ] });
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BEAT_INT,
  BGM_SOURCE_START_F,
  BGM_START,
  BGM_VOLUME,
  CAPTIONS,
  CaptionUnit,
  FPS,
  Main,
  OUTPUT_AUDIO_OFFSET_F,
  SFX,
  SHOTS,
  SOURCE_BEAT0,
  SOURCE_PEAK_LAG_F,
  TITLE_CARDS,
  TitleCardUnit,
  beatF,
  bgmVolume,
  parseCaption,
  sfxFrom
});
