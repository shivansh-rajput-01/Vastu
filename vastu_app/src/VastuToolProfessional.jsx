import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Stage,
  Layer,
  Image as KonvaImage,
  Line,
  Circle,
  Text,
  Group,
  Wedge,
  Rect,
} from "react-konva";
import useImage from "use-image";

// --- CLIENT DATA (ORIGINAL RESTORED) ---
// const ZONES_DATA_32 = {
//   E1: "This Entrance Causes Fire Accidents And Unexpected Losses",
//   E2: "This Entrance Induces Wasteful Expenditure. For An Expecting Mother, It Will Increase The Probability Of Birth Of Baby.",
//   E3: "This Is An Auspicious Zone Entrance Which Brings Money, Profits And Overall Success",
//   E4: "This Entrance Helps The Inhabitants Build Beneficial And Close Association With Government Officials Or With Those In Authority",
//   E5: "This Entrance Makes People Extremely Short-tempered, Bordering On Insanity At Times.",
//   E6: "This Entrance Makes It Difficult For People To Keep Their Word Making Them Appear Unreliable.",
//   E7: "People Of Such Houses Become Insensitive Towards The Problems Of Other People.",
//   E8: "This Entrance Paves Way For Accidents, Financial Losses, Burglary And Other Such Problems.",
//   S1: "This Entrance Negatively Impacts Children, Especially The Boys Of The House. Their Actions Go Against Their Parents Expectations.",
//   S2: "This Entrance Increase The Tendency To Work For Others. It Is Good For People Working In M Or Similar Setups.",
//   S3: "This Entrance Brings Immense Prosperity. The Occupants Of Such A House Become Smarter And Their Work Gets Done Easily",
//   S4: "Industries In Such Plots Are Highly Successful. The Family Residing In Such A Space Is Bless With More Sons.",
//   S5: "The People In Such Houses Are Rarely Free From Debts. They Feel Incapable Of Making Good Use Of Their Intellect.",
//   S6: "A Door Inducing Abysmal Poverty",
//   S7: "People Residing In Such Houses Suffer, As Their Efforts Towards A Profession Or Relationship Keep Going Waste.",
//   S8: "The Most Ominous Entrance, Gradually Disconnects The Family From The Rest Of The World.",
//   W1: "This Entrance IS NEGATIVE FOT THE RESIDENTS Financial Position And Life Span",
//   W2: "Creates Instability In Career. Lack Clarity Of Thought.",
//   W3: "This Entrance Brings Astounding Growth And Prosperity.",
//   W4: "Overall It Is Good Entrance. Generally Smooth Life.",
//   W5: "Entrance Makes One A Perfectionist To The Extent Of Becoming Delusional.",
//   W6: "This Entrance Makes People Prone To Mental Depression.",
//   W7: "Causes Loss Of General Happiness. Resorts To Drugs And Alcohol.",
//   W8: "Do Not Mind Adopting Unfair And Unlawful Means.",
//   N1: "Harm Caused By Bad Intentions Of Other People.",
//   N2: "A Fear Of Enemies Stalks People Living In Such Houses.",
//   N3: "Bring Lots Of Money And Male Progeny.",
//   N4: "Abundance Of Money, Inherited And / Or Earned.",
//   N5: "Makes People Religious, Non-aggressive And Calm.",
//   N6: "Residents Behave In A Manner That People Generally Disapprove Of.",
//   N7: "Instigates Rebellious Attitude Among Young Girls.",
//   N8: "Higher Bank Balance For Its Occupants.",
// };

// const ZONES_DATA_16 = {
//   N: {
//     name: "North",
//     color: "#0000FF",
//     attr: "Money and Opportunities",
//     element: "Water",
//     covers:
//       "BHALLAT (spread over 2 padas of Pishach Vithi & Manushya Vithi N4), SOMA (spread over 2 padas of Pishach Vithi & Manushya Vithi N5), BHUDHAR (occupies Dev Vithi)",
//   },
//   NNE: {
//     name: "North-North-East",
//     color: "#0000FF",
//     attr: "Health and Immunity",
//     element: "Water",
//     covers:
//       "BHUJANG (spread over 2 padas of Pishach Vithi & Manushya Vithi N6), ADITI (spread over 1 pada of Pishach Vithi N7), APA (occupies Manushya Vithi), BHUDHAR (occupies Dev Vithi)",
//   },
//   NE: {
//     name: "North-East",
//     color: "#0000FF",
//     attr: "Clarity of Mind",
//     element: "Water",
//     covers:
//       "DITI (spread over 1 pada of Pishach Vithi N8), APA (occupies Manushya Vithi), BHUDHAR (occupies Dev Vithi), SHIKHI (spread over 1 pada of Pishach Vithi E1), APAVATSA (occupies Manushya Vithi), ARYAMA (occupies Dev Vithi)",
//   },
//   ENE: {
//     name: "East-North-East",
//     color: "#008000",
//     attr: "Recreation and Fun",
//     element: "Air",
//     covers:
//       "PARJANYA (spread over 1 pada of Pishach Vithi E2), APAVATSA (occupies Manushya Vithi), ARYAMA (occupies Dev Vithi), JAYANTA (spread over 2 padas of Pishach Vithi & Manushya Vithi E3), ARYAMA (occupies Dev Vithi)",
//   },
//   E: {
//     name: "East",
//     color: "#008000",
//     attr: "Social Association",
//     element: "Air",
//     covers:
//       "INDRA (spread over 2 padas of Pishach Vithi & Manushya Vithi E4), RAVI (spread over 2 padas of Pishach Vithi & Manushya Vithi E5), ARYAMA (occupies Dev Vithi)",
//   },
//   ESE: {
//     name: "East-South-East",
//     color: "#008000",
//     attr: "Anxiety and Analysis",
//     element: "Air",
//     covers:
//       "SATYA (spread over 2 padas of Pishach Vithi E6), BHRISH (spread over 1 pada of Pishach Vithi E7), SAVITA (occupies Manushya Vithi), ARYAMA (occupies Dev Vithi)",
//   },
//   SE: {
//     name: "South-East",
//     color: "#FF0000",
//     attr: "Cash Flow",
//     element: "Fire",
//     covers:
//       "AKASH (spread over 1 pada of Pishach Vithi E8), SAVITA (occupies Manushya Vithi), ARYAMA (occupies Dev Vithi), ANIL (spread over 1 pada of Pishach Vithi S1), SOSHA (occupies Manushya Vithi), VIVASVAN (occupies Dev Vithi)",
//   },
//   SSE: {
//     name: "South-South-East",
//     color: "#FF0000",
//     attr: "Power and Confidence",
//     element: "Fire",
//     covers:
//       "PUSHA (spread over 1 pada of Pishach Vithi S2), SOSHA (occupies Manushya Vithi), VIVASVAN (occupies Dev Vithi), VITHATHA (spread over 2 padas of Pishach Vithi & Manushya Vithi S3), VIVASVAN (occupies Dev Vithi)",
//   },
//   S: {
//     name: "South",
//     color: "#FF0000",
//     attr: "Rest, Relaxation and Fame",
//     element: "Fire",
//     covers:
//       "GRIHAKSHAT (spread over 2 padas of Pishach Vithi & Manushya Vithi S4), YAMA (spread over 2 padas of Pishach Vithi & Manushya Vithi S5), VIVASVAN (occupies Dev Vithi)",
//   },
//   SSW: {
//     name: "South-South-West",
//     color: "#FFFF00",
//     attr: "Expenditure and Wastage",
//     element: "Earth",
//     covers:
//       "GANDHARVA (spread over 2 padas of Pishach Vithi & Manushya Vithi S6), BHRINGARAJ (spread over 1 pada of Pishach Vithi S7), INDRA (occupies Manushya Vithi), VIVASVAN (occupies Dev Vithi)",
//   },
//   SW: {
//     name: "South-West",
//     color: "#FFFF00",
//     attr: "Relationship and Skills",
//     element: "Earth",
//     covers:
//       "MRIGA (spread over 1 pada of Pishach Vithi S8), INDRA occupies Manushya Vithi, VIVASVAN occupies Dev Vithi, PITRI (spread over 1 pada of Pishach Vithi W1), JAYA occupies Manushya Vithi, MITRA in Dev Vithi",
//   },
//   WSW: {
//     name: "West-South-West",
//     color: "#A9A9A9",
//     attr: "Educations and Savings",
//     element: "Space",
//     covers:
//       "DAUVARIK (spread over 1 pada of Pishach Vithi W2), JAYA occupies Manushya Vithi, MITRA in Dev Vithi, SUGRIVA (spread over 2 padas of Pishach Vithi & Manushya Vithi W3), MITRA in Dev Vithi",
//   },
//   W: {
//     name: "West",
//     color: "#A9A9A9",
//     attr: "Gains and Profits",
//     element: "Space",
//     covers:
//       "PUSHPADANT (spread over 2 padas of Pishach Vithi & Manushya Vithi W4), VARUN (spread over 2 padas of Pishach Vithi & Mathushya Vithi W5), MITRA in Dev Vithi",
//   },
//   WNW: {
//     name: "West-North-West",
//     color: "#A9A9A9",
//     attr: "Depression",
//     element: "Space",
//     covers:
//       "ASURA (spread over 2 padas of Pishach Vithi & Manushya Vithi W6), SOSHA (spread over 1 pada of Pishach Vithi W7), RUDRA occupies Manushya Vithi, MITRA in Dev Vithi",
//   },
//   NW: {
//     name: "North-West",
//     color: "#A9A9A9",
//     attr: "Support and Banking",
//     element: "Earth",
//     covers:
//       "PAPA YAKSHMA (spread over 1 pada of Pishach Vithi W8), RUDRA occupies Manushya Vithi, MITRA occupies Dev Vithi, ROGA (spread over 1 pada of Pishach Vithi N1), RAJYAKSHAMA occupies Manushya Vithi, BHUDHAR in Dev Vithi",
//   },
//   NNW: {
//     name: "North-North-West",
//     color: "#0000FF",
//     attr: "Attraction and Sex",
//     element: "Water",
//     covers:
//       "NAGA (spread over 1 pada of Pishach Vithi N2), RAJYAKSHAMA occupies Manushya Vithi, BHUDHAR in Dev Vithi, MUKHYA (spread over 2 padas of Pishach Vithi & Manushya Vithi N3), BHUDHAR in Dev Vithi",
//   },
// };

// const ZONES_DATA_8 = {
//   N: {
//     name: "North",
//     color: "#0000FF",
//     desc: "DISHA RULING PLANET : MERCURY DISHA PALAK DIETY : KUBER DISHA PALAK VEHICLE : WHITE HORSE DISHA PALAK WEAPON : GADA ASTHLAKSHMI : DHANLAKSHMI COLOUR : GREEN North direction represent Money or Treasure and New opportunities.",
//   },
//   NE: {
//     name: "North-East",
//     color: "#0000FF",
//     desc: "DISHA RULING PLANET : JUPITER DISHA PALAK DIETY : SHIVA / ISHAAN DISHA PALAK VEHICLE : VRASHABH DISHA PALAK WEAPON : TRISHUL ASTHLAKSHMI : SANTAAN LAKSHAMI COLOUR : YELLOW It is the Zone of Wisdom, Meditation and Inspiration.",
//   },
//   E: {
//     name: "East",
//     color: "#008000",
//     desc: "DISHA RULING PLANET : SUN DISHA PALAK DIETY : INDRA DISHA PALAK VEHICLE : DISHA PALAK WEAPON : VAJRAYUDH ASTHLAKSHMI : AISHWARYA LAKSHMI COLOUR : WHITE The energy generated by East Zone facilitates the Social Connectivity.",
//   },
//   SE: {
//     name: "South-East",
//     color: "#FF0000",
//     desc: "DISHA RULING PLANET : VENUS DISHA PALAK DIETY : AGNIDEV DISHA PALAK VEHICLE : BAKRA DISHA PALAK WEAPON : SHAKTI ASTHLAKSHMI : DHANLAKSHMI COLOUR : BROWN, MULTI COLOUR South East Direction is responsible for good health and healthy finanace.",
//   },
//   S: {
//     name: "South",
//     color: "#FF0000",
//     desc: "DISHA RULING PLANET : MARS DISHA PALAK DIETY : YAM DISHA PALAK VEHICLE : MAHISH DISHA PALAK WEAPON : KAALPAASH ASTHLAKSHMI : AADILAKSHMI COLOUR : RED Most importantly, this is the Zone of Fame, Recognition and Social Reputation.",
//   },
//   SW: {
//     name: "South-West",
//     color: "#FFFF00",
//     desc: "DISHA RULING PLANET : RAHU DISHA PALAK DIETY : NAIRUTI DISHA PALAK VEHICLE : NAR (MANUSHAYA) DISHA PALAK WEAPON : SWORD ASTHLAKSHMI : DHAIRYA LAKSHAMI COLOUR : SMOOKY It is the direction of Skill, Marriage, Family Harmony, Bonding, Stability in life and Relationships.",
//   },
//   W: {
//     name: "West",
//     color: "#A9A9A9",
//     desc: "DISHA RULING PLANET : SATURN DISHA PALAK DIETY : VARUN DEV DISHA PALAK VEHICLE : CROCODILE (MAGAR) DISHA PALAK WEAPON : PAASH ASTHLAKSHMI : GAJ LAKSHMI COLOUR : BLACK The West direction is capable of giving success, glory, fame and fortune.",
//   },
//   NW: {
//     name: "North-West",
//     color: "#A9A9A9",
//     desc: "DISHA RULING PLANET : MOON DISHA PALAK DIETY : VAAYU DEV DISHA PALAK VEHICLE : HIRAN ( DEER) DISHA PALAK WEAPON : ANKUSH ASTHLAKSHMI : VIJAY LAKSHMI COLOUR : WHITE The North West is responsible for relationsships, friends, enemies and support system.",
//   },
// };

const ZONES_DATA_32 = {
  E1: "This entrance is linked to potential fire hazards and unforeseen financial setbacks.",
  E2: "This entry may lead to unnecessary spending. It is also believed to increase the chances of male childbirth for expectant mothers.",
  E3: "A highly positive entrance that attracts wealth, business gains, and overall prosperity.",
  E4: "This door fosters strong connections with government authorities and influential people in power.",
  E5: "This entrance can trigger extreme anger issues and unstable mental states among residents.",
  E6: "This entry causes people to falter on their commitments, leading to a loss of social trust.",
  E7: "Inhabitants of such homes may develop a lack of empathy towards others' struggles.",
  E8: "This path is prone to accidents, theft, and significant monetary drains.",
  S1: "Negatively affects children, particularly boys, making them more likely to disregard parental guidance.",
  S2: "This entrance promotes a mindset of service; ideal for those working in multi-national companies or similar corporate roles.",
  S3: "Brings great wealth and success. Occupants tend to work more efficiently and intelligently.",
  S4: "Extremely beneficial for industrial success and is associated with the birth of more male children in the family.",
  S5: "Residents often find themselves trapped in debt and struggle to utilize their mental potential effectively.",
  S6: "A doorway that is traditionally associated with extreme financial hardship and poverty.",
  S7: "Efforts in both career and personal relationships often fail to yield results for people in this house.",
  S8: "A highly unfavorable entrance that gradually leads to the social isolation of the family.",
  W1: "This entry has a detrimental impact on the residents' financial health and overall longevity.",
  W2: "Leads to a lack of mental clarity and creates frequent hurdles in career growth.",
  W3: "A powerful entrance that invites massive financial expansion and abundance.",
  W4: "A generally auspicious entrance that ensures a balanced and hassle-free lifestyle.",
  W5: "This door may turn residents into obsessive perfectionists, sometimes leading to irrational behavior.",
  W6: "People residing here may become susceptible to low moods and mental depression.",
  W7: "Often leads to a loss of inner peace and may drive residents toward addictive habits.",
  W8: "Occupants might become inclined toward unethical practices or unlawful activities for personal gain.",
  N1: "Residents may face trouble due to the ill-will or negative intentions of outsiders.",
  N2: "Creates a constant sense of insecurity or fear regarding enemies and competitors.",
  N3: "A very lucky entrance that brings financial growth and the blessing of male progeny.",
  N4: "Ensures a steady flow of wealth, whether through inheritance or personal hard work.",
  N5: "Promotes a peaceful, non-confrontational, and spiritually inclined nature in people.",
  N6: "Inhabitants may adopt behaviors that lead to social disapproval or criticism.",
  N7: "This entrance can spark a highly rebellious nature among the younger women of the house.",
  N8: "Consistently helps the residents in accumulating wealth and maintaining a high bank balance.",
};


const ZONES_DATA_16 = {
  N: {
    name: "North",
    color: "#0000FF",
    attr: "Money and Opportunities",
    element: "Water",
    covers:
      "Includes BHALLAT (positioned in N4 sectors of Pishach & Manushya Vithi), SOMA (covering 2 padas in N5), and BHUDHAR (aligned with Dev Vithi)",
  },
  NNE: {
    name: "North-North-East",
    color: "#0000FF",
    attr: "Health and Immunity",
    element: "Water",
    covers:
      "Incorporates BHUJANG (spanning N6 sectors), ADITI (occupying 1 pada in N7), along with APA (Manushya Vithi) and BHUDHAR (situated in Dev Vithi)",
  },
  NE: {
    name: "North-East",
    color: "#0000FF",
    attr: "Clarity of Mind",
    element: "Water",
    covers:
      "Encompasses DITI (N8 sector), APA, and BHUDHAR. Also features SHIKHI (E1 sector), APAVATSA, and ARYAMA within the inner vithis.",
  },
  ENE: {
    name: "East-North-East",
    color: "#008000",
    attr: "Recreation and Fun",
    element: "Air",
    covers:
      "Governed by PARJANYA (E2 sector), APAVATSA, and JAYANTA (E3 sector), with ARYAMA occupying the Dev Vithi area.",
  },
  E: {
    name: "East",
    color: "#008000",
    attr: "Social Association",
    element: "Air",
    covers:
      "This zone features INDRA (E4 sector) and RAVI (E5 sector), supported by ARYAMA in the central Dev Vithi.",
  },
  ESE: {
    name: "East-South-East",
    color: "#008000",
    attr: "Anxiety and Analysis",
    element: "Air",
    covers:
      "Managed by SATYA (E6 sector) and BHRISH (E7 sector), incorporating SAVITA and ARYAMA's zonal influence.",
  },
  SE: {
    name: "South-East",
    color: "#FF0000",
    attr: "Cash Flow",
    element: "Fire",
    covers:
      "Contains AKASH (E8 sector), SAVITA, and ARYAMA. Also includes ANIL (S1 sector), SOSHA, and VIVASVAN.",
  },
  SSE: {
    name: "South-South-East",
    color: "#FF0000",
    attr: "Power and Confidence",
    element: "Fire",
    covers:
      "Includes PUSHA (S2 sector), SOSHA, and VIVASVAN. The VITHATHA energy (S3 sector) also resides here.",
  },
  S: {
    name: "South",
    color: "#FF0000",
    attr: "Rest, Relaxation and Fame",
    element: "Fire",
    covers:
      "Features the presence of GRIHAKSHAT (S4 sector) and YAMA (S5 sector), with VIVASVAN in the Dev Vithi.",
  },
  SSW: {
    name: "South-South-West",
    color: "#FFFF00",
    attr: "Expenditure and Wastage",
    element: "Earth",
    covers:
      "Governed by GANDHARVA (S6 sector) and BHRINGARAJ (S7 sector), alongside INDRA and VIVASVAN.",
  },
  SW: {
    name: "South-West",
    color: "#FFFF00",
    attr: "Relationship and Skills",
    element: "Earth",
    covers:
      "Core influence of MRIGA (S8 sector) and PITRI (W1 sector). Managed by INDRA, VIVASVAN, JAYA, and MITRA.",
  },
  WSW: {
    name: "West-South-West",
    color: "#A9A9A9",
    attr: "Educations and Savings",
    element: "Space",
    covers:
      "Influenced by DAUVARIK (W2 sector) and SUGRIVA (W3 sector). Incorporates JAYA and MITRA in the inner padas.",
  },
  W: {
    name: "West",
    color: "#A9A9A9",
    attr: "Gains and Profits",
    element: "Space",
    covers:
      "Features PUSHPADANT (W4 sector) and VARUN (W5 sector), with MITRA occupying the Dev Vithi.",
  },
  WNW: {
    name: "West-North-West",
    color: "#A9A9A9",
    attr: "Depression",
    element: "Space",
    covers:
      "Incorporates ASURA (W6 sector) and SOSHA (W7 sector), along with the presence of RUDRA and MITRA.",
  },
  NW: {
    name: "North-West",
    color: "#A9A9A9",
    attr: "Support and Banking",
    element: "Earth",
    covers:
      "Managed by PAPA YAKSHMA (W8 sector) and ROGA (N1 sector), including RUDRA, MITRA, and BHUDHAR.",
  },
  NNW: {
    name: "North-North-West",
    color: "#0000FF",
    attr: "Attraction and Sex",
    element: "Water",
    covers:
      "Features NAGA (N2 sector) and MUKHYA (N3 sector), with RAJYAKSHAMA and BHUDHAR in the inner layers.",
  },
};


const ZONES_DATA_8 = {
  N: {
    name: "North",
    color: "#0000FF",
    desc: "GOVERNING PLANET: MERCURY | GUARDIAN DEITY: KUBER | VEHICLE: WHITE HORSE | WEAPON: GADA | LAKSHMI ASPECT: DHANLAKSHMI | COLOR: GREEN. The North is the quadrant of wealth accumulation and professional opportunities.",
  },
  NE: {
    name: "North-East",
    color: "#0000FF",
    desc: "GOVERNING PLANET: JUPITER | GUARDIAN DEITY: SHIVA / ISHAAN | VEHICLE: VRASHABH | WEAPON: TRISHUL | LAKSHMI ASPECT: SANTAAN LAKSHAMI | COLOR: YELLOW. This is the sacred zone for spiritual wisdom, deep meditation, and creative inspiration.",
  },
  E: {
    name: "East",
    color: "#008000",
    desc: "GOVERNING PLANET: SUN | GUARDIAN DEITY: INDRA | VEHICLE: AIRAVAT | WEAPON: VAJRAYUDH | LAKSHMI ASPECT: AISHWARYA LAKSHMI | COLOR: WHITE. The East governs social expansion and helps in building influential community connections.",
  },
  SE: {
    name: "South-East",
    color: "#FF0000",
    desc: "GOVERNING PLANET: VENUS | GUARDIAN DEITY: AGNIDEV | VEHICLE: GOAT | WEAPON: SHAKTI | LAKSHMI ASPECT: DHANLAKSHMI | COLOR: MULTI-COLORED. This direction is crucial for maintaining physical vigor and stable financial growth.",
  },
  S: {
    name: "South",
    color: "#FF0000",
    desc: "GOVERNING PLANET: MARS | GUARDIAN DEITY: YAM | VEHICLE: BUFFALO | WEAPON: KAALPAASH | LAKSHMI ASPECT: AADILAKSHMI | COLOR: RED. This is the zone of public recognition, social standing, and lasting fame.",
  },
  SW: {
    name: "South-West",
    color: "#FFFF00",
    desc: "GOVERNING PLANET: RAHU | GUARDIAN DEITY: NAIRUTI | VEHICLE: MAN | WEAPON: SWORD | LAKSHMI ASPECT: DHAIRYA LAKSHAMI | COLOR: SMOKY. It influences personal skills, marital stability, family cohesion, and overall life grounding.",
  },
  W: {
    name: "West",
    color: "#A9A9A9",
    desc: "GOVERNING PLANET: SATURN | GUARDIAN DEITY: VARUN DEV | VEHICLE: CROCODILE | WEAPON: PAASH | LAKSHMI ASPECT: GAJ LAKSHMI | COLOR: BLACK. The West is the sector of fulfillment, helping one achieve success, glory, and prosperity.",
  },
  NW: {
    name: "North-West",
    color: "#A9A9A9",
    desc: "GOVERNING PLANET: MOON | GUARDIAN DEITY: VAAYU DEV | VEHICLE: DEER | WEAPON: ANKUSH | LAKSHMI ASPECT: VIJAY LAKSHMI | COLOR: WHITE. This quadrant manages external support, social relationships, and helps deal with competitors.",
  },
};
const ZONES_KEYS = Object.keys(ZONES_DATA_16);

// --- HELPERS ---
const get32ZoneName = (i) =>
  [
    "N5",
    "N6",
    "N7",
    "N8",
    "E1",
    "E2",
    "E3",
    "E4",
    "E5",
    "E6",
    "E7",
    "E8",
    "S1",
    "S2",
    "S3",
    "S4",
    "S5",
    "S6",
    "S7",
    "S8",
    "W1",
    "W2",
    "W3",
    "W4",
    "W5",
    "W6",
    "W7",
    "W8",
    "N1",
    "N2",
    "N3",
    "N4",
  ][i % 32];
const isPointInPoly = (poly, pt) => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x,
      yi = poly[i].y,
      xj = poly[j].x,
      yj = poly[j].y;
    const intersect =
      yi > pt.y !== yj > pt.y &&
      pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
};

// --- MODAL ---
const VastuBarChartModal = ({ zoneAreas, onClose, division }) => {
  const stageRef = useRef(null); // Print ke liye ref add kiya

  if (division === 32) return null;
  const activeKeys =
    division === 16 ? ZONES_KEYS : ZONES_KEYS.filter((_, i) => i % 2 === 0);

  const stats = useMemo(() => {
    const areas = activeKeys.map((k) => zoneAreas[k] || 0);
    const totalArea = areas.reduce((a, b) => a + b, 0);
    const A = totalArea / division;
    return {
      balancedArea: A,
      lowerB: A * 0.8,
      upperB: A * 1.2,
      maxA: Math.max(...areas, A * 1.5, 130),
    };
  }, [zoneAreas, division, activeKeys]);

  const chartWidth = 950;
  const chartHeight = 500;
  const pL = 70;
  const pR = 160;
  const pT = 60;
  const pB = 60;
  const iH = chartHeight - pT - pB;
  const yScale = (v) => (v / (stats.maxA || 1)) * iH;

  // --- Print Function ---
  const handlePrint = () => {
    if (!stageRef.current) return;

    // Stage ko image (dataURL) mein convert karna
    const dataUrl = stageRef.current.toDataURL({ pixelRatio: 2 }); // High quality print

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
            <html>
                <head>
                    <title>Print Bar Chart</title>
                    <style>
                        body { margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }
                        img { max-width: 100%; height: auto; }
                        @page { size: landscape; margin: 0; }
                    </style>
                </head>
                <body>
                    <img src="${dataUrl}" />
                    <script>
                        window.onload = () => {
                            window.print();
                            window.close();
                        };
                    </script>
                </body>
            </html>
        `);
    printWindow.document.close();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(8px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 5000,
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "100%",
          maxWidth: "1050px",
          borderRadius: "20px",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
          overflow: "hidden",
        }}
      >
        {/* Header with Print Button */}
        <div
          style={{
            padding: "15px 25px",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3
            style={{
              margin: 0,
              color: "#1e293b",
              fontSize: "1.1rem",
              fontWeight: "700",
            }}
          >
            BAR CHART ANALYSIS
          </h3>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={handlePrint}
              style={{
                background: "#3498db",
                color: "white",
                border: "none",
                padding: "6px 15px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "13px",
              }}
            >
              Print Chart
            </button>
            <button
              onClick={onClose}
              style={{
                background: "#fee2e2",
                color: "#ef4444",
                border: "none",
                borderRadius: "10px",
                width: "32px",
                height: "32px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ✕
            </button>
          </div>
        </div>

        <div style={{ padding: "30px", overflowX: "auto" }}>
          <Stage width={chartWidth} height={chartHeight} ref={stageRef}>
            <Layer>
              {/* Y-Axis Ticks */}
              {[0, 20, 40, 60, 80, 100, 120].map((v) => (
                <Group key={v}>
                  <Text
                    x={10}
                    y={chartHeight - pB - yScale(v) - 5}
                    text={v.toString()}
                    fontSize={11}
                    fill="#64748b"
                    width={50}
                    align="right"
                  />
                  <Line
                    points={[
                      pL - 5,
                      chartHeight - pB - yScale(v),
                      pL,
                      chartHeight - pB - yScale(v),
                    ]}
                    stroke="#cbd5e1"
                    strokeWidth={1}
                  />
                </Group>
              ))}

              <Line
                points={[pL, pT, pL, chartHeight - pB]}
                stroke="#475569"
                strokeWidth={1.5}
              />
              <Line
                points={[
                  pL,
                  chartHeight - pB,
                  chartWidth - pR,
                  chartHeight - pB,
                ]}
                stroke="#475569"
                strokeWidth={1.5}
              />

              {activeKeys.map((k, i) => {
                const area = zoneAreas[k] || 0;
                const barSpace = (chartWidth - pL - pR) / activeKeys.length;
                const h = yScale(area);
                const x = pL + i * barSpace;
                return (
                  <Group key={k}>
                    <Rect
                      x={x + 5}
                      y={chartHeight - pB - h}
                      width={barSpace - 10}
                      height={h}
                      fill={ZONES_DATA_16[k].color}
                      cornerRadius={[4, 4, 0, 0]}
                    />
                    <Text
                      x={x + barSpace / 2 - 5}
                      y={chartHeight - pB - h - 10}
                      text={(Math.round(area * 100) / 100).toString()}
                      fontSize={10}
                      fill="#475569"
                      rotation={-90}
                      align="right"
                    />
                    <Text
                      x={x}
                      y={chartHeight - pB + 10}
                      width={barSpace}
                      text={k}
                      align="center"
                      fontSize={10}
                      fontStyle="bold"
                      fill="#1e293b"
                    />
                  </Group>
                );
              })}

              <Line
                points={[
                  pL,
                  chartHeight - pB - yScale(stats.upperB),
                  chartWidth - pR,
                  chartHeight - pB - yScale(stats.upperB),
                ]}
                stroke="#ef4444"
                dash={[8, 4]}
                strokeWidth={2}
              />
              <Text
                x={chartWidth - pR + 10}
                y={chartHeight - pB - yScale(stats.upperB) - 7}
                text="Upper Balance"
                fontSize={11}
                fontStyle="bold"
                fill="#1e293b"
              />

              <Line
                points={[
                  pL,
                  chartHeight - pB - yScale(stats.balancedArea),
                  chartWidth - pR,
                  chartHeight - pB - yScale(stats.balancedArea),
                ]}
                stroke="#22c55e"
                dash={[8, 4]}
                strokeWidth={2}
              />
              <Text
                x={chartWidth - pR + 10}
                y={chartHeight - pB - yScale(stats.balancedArea) - 7}
                text="Line of Balance"
                fontSize={11}
                fontStyle="bold"
                fill="#1e293b"
              />

              <Line
                points={[
                  pL,
                  chartHeight - pB - yScale(stats.lowerB),
                  chartWidth - pR,
                  chartHeight - pB - yScale(stats.lowerB),
                ]}
                stroke="#ef4444"
                dash={[8, 4]}
                strokeWidth={2}
              />
              <Text
                x={chartWidth - pR + 10}
                y={chartHeight - pB - yScale(stats.lowerB) - 7}
                text="Lower Balance"
                fontSize={11}
                fontStyle="bold"
                fill="#1e293b"
              />
            </Layer>
          </Stage>
        </div>
      </div>
    </div>
  );
};

// --- MAIN TOOL ---
const VastuToolProfessional = () => {
  const [imageSrc, setImageSrc] = useState(null);
  const [image] = useImage(imageSrc);
  const [points, setPoints] = useState([]);
  const [isClosed, setIsClosed] = useState(false);
  const [selectedWallIndex, setSelectedWallIndex] = useState(0);
  const [wallDegree, setWallDegree] = useState(0);
  const [division, setDivision] = useState(16);
  const [northRotation, setNorthRotation] = useState(0);
  const [hoveredZone, setHoveredZone] = useState(null);
  const [clickedZone, setClickedZone] = useState(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [imgRect, setImgRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [showChart, setShowChart] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      setSize({
        width: containerRef.current.offsetWidth,
        height: containerRef.current.offsetHeight,
      });
      if (image) {
        const scale = Math.min(
          (containerRef.current.offsetWidth * 0.8) / image.width,
          (containerRef.current.offsetHeight * 0.8) / image.height,
        );
        setImgRect({
          x: (containerRef.current.offsetWidth - image.width * scale) / 2,
          y: (containerRef.current.offsetHeight - image.height * scale) / 2,
          width: image.width * scale,
          height: image.height * scale,
        });
      }
    }
  }, [image]);

  const center = useMemo(() => {
    if (!isClosed || points.length < 3) return null;
    let x = 0,
      y = 0,
      area = 0;
    for (let i = 0; i < points.length; i++) {
      let j = (i + 1) % points.length;
      let f = points[i].x * points[j].y - points[j].x * points[i].y;
      area += f;
      x += (points[i].x + points[j].x) * f;
      y += (points[i].y + points[j].y) * f;
    }
    return { x: x / (3 * area), y: y / (3 * area) };
  }, [isClosed, points]);

  const wallMid = useMemo(
    () =>
      isClosed && points.length >= 2
        ? {
            x:
              (points[selectedWallIndex].x +
                points[(selectedWallIndex + 1) % points.length].x) /
              2,
            y:
              (points[selectedWallIndex].y +
                points[(selectedWallIndex + 1) % points.length].y) /
              2,
          }
        : null,
    [isClosed, points, selectedWallIndex],
  );

  useEffect(() => {
    if (center && wallMid) {
      const calcAngle =
        Math.atan2(wallMid.y - center.y, wallMid.x - center.x) *
        (180 / Math.PI);
      setNorthRotation(calcAngle - wallDegree);
    }
  }, [wallDegree, center, wallMid]);

  const zoneAreas = useMemo(() => {
    if (!center || !isClosed) return {};
    const areas = {};
    ZONES_KEYS.forEach((k) => (areas[k] = 0));
    const minX = Math.min(...points.map((p) => p.x)),
      maxX = Math.max(...points.map((p) => p.x));
    const minY = Math.min(...points.map((p) => p.y)),
      maxY = Math.max(...points.map((p) => p.y));
    for (let x = minX; x <= maxX; x += (maxX - minX) / 35) {
      for (let y = minY; y <= maxY; y += (maxY - minY) / 35) {
        if (isPointInPoly(points, { x, y })) {
          let angle = Math.atan2(y - center.y, x - center.x) * (180 / Math.PI);
          let relAngle =
            (angle - northRotation + 360 + 360 / division / 2) % 360;
          let zIdx = Math.floor(relAngle / (360 / division));
          if (division === 16 && ZONES_KEYS[zIdx]) areas[ZONES_KEYS[zIdx]] += 1;
          else if (division === 8 && ZONES_KEYS[zIdx * 2])
            areas[ZONES_KEYS[zIdx * 2]] += 1;
        }
      }
    }
    return areas;
  }, [center, isClosed, points, northRotation, division]);

  const activeIdx = clickedZone !== null ? clickedZone : hoveredZone;

  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        fontFamily: "'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "320px",
          background: "#2c3e50",
          color: "white",
          padding: "15px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <h3
          style={{
            borderBottom: "1px solid #34495e",
            paddingBottom: "5px",
            margin: 0,
          }}
        >
          Astro Arogya Vastu
        </h3>

        {!isClosed && (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <input
              type="file"
              onChange={(e) =>
                setImageSrc(URL.createObjectURL(e.target.files[0]))
              }
            />
            <button
              onClick={() => setIsClosed(true)}
              disabled={points.length < 3}
              style={{
                padding: "10px",
                background: "#27ae60",
                color: "white",
                borderRadius: "50px",
                fontWeight: "bold",
                border: "none",
                cursor: "pointer",
              }}
            >
              Fix Boundary
            </button>
          </div>
        )}

        {isClosed && (
          <div
            style={{
              background: "#34495e",
              padding: "12px",
              borderRadius: "8px",
              fontSize: "11px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div style={{ display: "flex", gap: "8px" }}>
              <div style={{ flex: 1 }}>
                <label>WALL</label>
                <select
                  value={selectedWallIndex}
                  onChange={(e) => setSelectedWallIndex(Number(e.target.value))}
                  style={{ width: "100%", padding: "4px" }}
                >
                  {points.map((_, i) => (
                    <option key={i} value={i}>
                      P{i}-P{(i + 1) % points.length}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label>DEG</label>
                <input
                  type="number"
                  value={wallDegree}
                  onChange={(e) => setWallDegree(Number(e.target.value))}
                  style={{ width: "80%", padding: "4px" }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label>DIV</label>
                <select
                  value={division}
                  onChange={(e) => setDivision(Number(e.target.value))}
                  style={{ width: "100%", padding: "4px" }}
                >
                  <option value={8}>8</option>
                  <option value={16}>16</option>
                  <option value={32}>32</option>
                </select>
              </div>
            </div>
            {division !== 32 && (
              <button
                onClick={() => setShowChart(true)}
                style={{
                  width: "100%",
                  padding: "8px",
                  background: "#f1c40f",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Bar Chart
              </button>
            )}
          </div>
        )}

        <button
          onClick={() => {
            setPoints([]);
            setIsClosed(false);
            setImageSrc(null);
          }}
          style={{
            padding: "10px",
            background: "#e74c3c",
            color: "white",
            borderRadius: "50px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Reset
        </button>

        <div
          style={{
            background: "white",
            color: "#333",
            padding: "12px",
            borderRadius: "10px",
            flexGrow: 1,
            overflowY: "auto",
            fontSize: "12px",
          }}
        >
          <b>DESCRIPTION</b>{" "}
          {clickedZone !== null && (
            <span
              onClick={() => setClickedZone(null)}
              style={{ cursor: "pointer", color: "red" }}
            >
              ✖
            </span>
          )}
          <hr style={{ opacity: 0.2 }} />
          {activeIdx !== null ? (
            division === 32 ? (
              <div>
                <b>Zone {get32ZoneName(activeIdx)}</b>
                <p>{ZONES_DATA_32[get32ZoneName(activeIdx)]}</p>
              </div>
            ) : division === 16 ? (
              <div>
                <b
                  style={{ color: ZONES_DATA_16[ZONES_KEYS[activeIdx]]?.color }}
                >
                  {ZONES_DATA_16[ZONES_KEYS[activeIdx]]?.name}
                </b>
                <p>
                  <b>Attribute:</b> {ZONES_DATA_16[ZONES_KEYS[activeIdx]]?.attr}
                </p>
                <p>
                  <b>Element:</b>{" "}
                  {ZONES_DATA_16[ZONES_KEYS[activeIdx]]?.element}
                </p>
                <p>
                  <b>Covers:</b> {ZONES_DATA_16[ZONES_KEYS[activeIdx]]?.covers}
                </p>
              </div>
            ) : (
              <div>
                <b
                  style={{
                    color: ZONES_DATA_8[ZONES_KEYS[activeIdx * 2]]?.color,
                  }}
                >
                  {ZONES_DATA_8[ZONES_KEYS[activeIdx * 2]]?.name}
                </b>
                <p>{ZONES_DATA_8[ZONES_KEYS[activeIdx * 2]]?.desc}</p>
              </div>
            )
          ) : (
            <p>Hover on map.</p>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        style={{ flexGrow: 1, background: "#ecf0f1", position: "relative" }}
      >
        <Stage
          width={size.width}
          height={size.height}
          onMouseDown={(e) => {
            if (isClosed || !imageSrc) return;
            setPoints([...points, e.target.getStage().getPointerPosition()]);
          }}
        >
          <Layer>
            {image && (
              <KonvaImage
                image={image}
                x={imgRect.x}
                y={imgRect.y}
                width={imgRect.width}
                height={imgRect.height}
                opacity={0.6}
                listening={false}
              />
            )}
            {center && (
              <Group>
                {Array.from({ length: division }).map((_, i) => {
                  const angleStep = 360 / division;
                  const startAngle =
                    division === 32
                      ? northRotation + i * angleStep
                      : northRotation + i * angleStep - angleStep / 2;
                  const lblRad = (startAngle + angleStep / 2) * (Math.PI / 180);
                  const zoneLabel =
                    division === 32
                      ? get32ZoneName(i)
                      : division === 16
                        ? ZONES_KEYS[i]
                        : ZONES_KEYS[i * 2];
                  const wedgeColor =
                    division === 32
                      ? i % 2 === 0
                        ? "#3498db"
                        : "#2980b9"
                      : division === 16
                        ? ZONES_DATA_16[ZONES_KEYS[i]]?.color
                        : ZONES_DATA_8[ZONES_KEYS[i * 2]]?.color;
                  return (
                    <Group key={i}>
                      <Wedge
                        x={center.x}
                        y={center.y}
                        radius={2000}
                        angle={angleStep}
                        rotation={startAngle}
                        fill={
                          activeIdx === i ? wedgeColor + "66" : "transparent"
                        }
                        stroke="rgba(0,0,0,0.5)"
                        strokeWidth={1}
                        onMouseEnter={() => setHoveredZone(i)}
                        onMouseLeave={() => setHoveredZone(null)}
                        onClick={() => setClickedZone(i)}
                      />
                      {division !== 32 && (
                        <Line
                          points={[
                            center.x,
                            center.y,
                            center.x + Math.cos(lblRad) * 2000,
                            center.y + Math.sin(lblRad) * 2000,
                          ]}
                          stroke="orange"
                          dash={[5, 5]}
                          opacity={0.3}
                          listening={false}
                        />
                      )}
                      <Text
                        x={center.x + Math.cos(lblRad) * 280}
                        y={center.y + Math.sin(lblRad) * 280}
                        text={zoneLabel}
                        fontSize={14}
                        fontStyle="bold"
                        fill={zoneLabel === "N" ? "red" : "#2c3e50"}
                        listening={false}
                        offsetX={10}
                        offsetY={10}
                      />
                    </Group>
                  );
                })}

                {/* RED DOTTED REFERENCE LINE (Selected Wall Center to Map Center) */}
                {wallMid && center && (
                  <Line
                    points={[center.x, center.y, wallMid.x, wallMid.y]}
                    stroke="red"
                    dash={[10, 5]}
                    strokeWidth={2}
                    listening={false}
                  />
                )}
                <Circle
                  x={center.x}
                  y={center.y}
                  radius={8}
                  fill="gold"
                  stroke="#000"
                  listening={false}
                />
              </Group>
            )}
            <Line
              points={points.flatMap((p) => [p.x, p.y])}
              stroke="#2c3e50"
              strokeWidth={3}
              closed={isClosed}
              fill="rgba(52, 152, 219, 0.1)"
              listening={false}
            />
            {points.map((p, i) => (
              <Group key={i} listening={false}>
                <Circle
                  x={p.x}
                  y={p.y}
                  radius={6}
                  fill="#e74c3c"
                  stroke="#fff"
                  strokeWidth={2}
                />
                <Text
                  x={p.x + 10}
                  y={p.y - 20}
                  text={`P${i}`}
                  fontSize={14}
                  fontStyle="bold"
                  fill="#c0392b"
                />
              </Group>
            ))}
          </Layer>
        </Stage>
      </div>
      {showChart && (
        <VastuBarChartModal
          zoneAreas={zoneAreas}
          division={division}
          onClose={() => setShowChart(false)}
        />
      )}
    </div>
  );
};

export default VastuToolProfessional;
