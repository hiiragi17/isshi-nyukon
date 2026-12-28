import type { Question } from "@/types";

/** q256 建物の明渡し猶予と同居者の承継(○1つ) */
export const shakka3: Question = {
  id: "q256",
  topicId: "q71",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #862)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにする」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q256",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2023-06-14",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。この版は借地借家法のもの。民法395条は基準日版(129AC0000000089_20260401_506AC0000000033)で照合した。",
  },
  category: "権利関係(民法)",
  topic: "借地借家法(借家の終了)",
  law: "民法395条・借地借家法36条",
  scenario: "建物の賃借人に関する次の記述を判定せよ。",
  lesson: [
    "抵当権に対抗できない賃借人でも、競売の手続開始前から使っていれば、買受けの時から6か月は明け渡さなくてよい。",
    "猶予中の使用の対価を、相当の期間を定めて1か月分以上催告され、その期間内に払わないと、猶予はなくなる。",
    "居住用の建物の賃借人が相続人なしに死亡したときは、内縁の配偶者などの同居者が権利義務を承継する。",
  ],
  choices: [
    {
      segments: [
        "抵当権者に対抗できない賃貸借により、競売手続の開始前から建物を使用する者は、",
        "競売の買受けの時から6か月を経過するまでは、建物を買受人に引き渡すことを要しない。",
      ],
      correct: true,
      reasons: [
        {
          text: "抵当建物の使用者には、6か月の明渡し猶予があるから",
          correct: true,
        },
        {
          text: "対抗できない賃借人は、買受けと同時に明け渡さなければならないから",
          correct: false,
        },
        {
          text: "明渡しの猶予は、買受けの時から1年だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。買受けから6か月は、明け渡さなくてよいことになります(民法395条1項)。",
    },
    {
      segments: [
        "明渡しの猶予を受ける者が、",
        "買受け後の使用の対価を、相当の期間を定めて催告されても支払わなくても、猶予は受けられる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "1か月分以上の支払の催告に応じないと、猶予の規定は適用されないから",
          correct: true,
        },
        {
          text: "猶予の期間中は、使用の対価を支払う必要がないから",
          correct: false,
        },
        {
          text: "猶予がなくなるのは、建物を壊した場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。1か月分以上の催告に応じないと、猶予はなくなります(民法395条2項)。",
    },
    {
      segments: [
        "居住用建物の賃借人が相続人なしに死亡した場合、",
        "その当時事実上夫婦の関係にあった同居者は、賃借人の権利義務を承継することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "事実上夫婦の関係にあった同居者は、承継すると定められているから",
          correct: true,
        },
        {
          text: "承継できるのは、婚姻の届出をした配偶者だけだから",
          correct: false,
        },
        {
          text: "賃借権は、賃借人の死亡により当然に消滅するから",
          correct: false,
        },
      ],
      explanation:
        "誤り。内縁の配偶者などは、承継します(借地借家法36条1項)。",
    },
    {
      segments: [
        "相続人なしに死亡した居住用建物の賃借人の同居者は、",
        "承継を望まない場合でも、賃貸人に反対の意思を表示することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "相続人なしに死亡したことを知った後1か月以内に、反対の意思を表示できるから",
          correct: true,
        },
        {
          text: "承継は、同居者が申し出た場合にだけ生じるから",
          correct: false,
        },
        {
          text: "反対の意思は、家庭裁判所にだけ表示できるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。相続人なしに死亡したことを知った後1か月以内に反対すれば、承継しません(借地借家法36条1項ただし書)。",
    },
  ],
};
