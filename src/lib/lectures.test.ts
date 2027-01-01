import { describe, expect, it } from "vitest";
import { LECTURES, tidyCaption, withoutHashtags } from "@/lib/lectures";

/**
 * These titles come from Facebook posts, tags and all. Stripping them is a
 * display decision, so it has to be conservative: better to leave a stray tag
 * showing than to cut words out of a real lecture title.
 */

describe("withoutHashtags", () => {
  it("removes a trailing wall of tags", () => {
    expect(
      withoutHashtags(
        "SOLUTION TO ASTHMA Speaker: Imam Engr. Tirmidhi Abd'waasi #propheticmedicines #SunnahHealing #assoutudeen",
      ),
    ).toBe("SOLUTION TO ASTHMA Speaker: Imam Engr. Tirmidhi Abd'waasi");
  });

  it("removes a single trailing tag", () => {
    expect(withoutHashtags("Benefits of black seed #sunnah")).toBe(
      "Benefits of black seed",
    );
  });

  it("leaves a title that has no tags alone", () => {
    expect(withoutHashtags("Prophetic and Medicinal benefits of Garlic (At-thaom).")).toBe(
      "Prophetic and Medicinal benefits of Garlic (At-thaom).",
    );
  });

  it("keeps a hashtag that is doing work mid-sentence", () => {
    // Cutting from the first tag would lose the rest of the sentence.
    expect(withoutHashtags("Episode #3 of the series on fiqh")).toBe(
      "Episode #3 of the series on fiqh",
    );
  });

  it("leaves Arabic titles untouched", () => {
    const arabic = "دور المسلمين في تأسيس الثقافة الإسلامية";
    expect(withoutHashtags(arabic)).toBe(arabic);
  });

  it("trims the whitespace the tags leave behind", () => {
    expect(withoutHashtags("A talk   #one #two  ")).toBe("A talk");
  });
});

describe("tidyCaption", () => {
  it("corrects clear slips in the English", () => {
    expect(tidyCaption("The Caliphacy of Umar")).toBe("The Caliphate of Umar");
    expect(tidyCaption("Calamities Occuring during Trade")).toBe(
      "Calamities Occurring during Trade",
    );
    expect(tidyCaption("Imam Engr. Tirimidhi Abd'waasi 🔌 Language: _Yoruba_")).toBe(
      "Imam Engr. Tirmidhi Abd'waasi Language: Yoruba",
    );
  });

  it("drops what the export left behind", () => {
    expect(tidyCaption("🎙️: Imam Engr. Tirmidhi")).toBe("Imam Engr. Tirmidhi");
    expect(tidyCaption("Way Forward As a Muslim Youth 👳🏻♂ Guest")).toBe(
      "Way Forward As a Muslim Youth",
    );
  });

  it("never touches the Arabic, in any caption", () => {
    const arabic = (value: string) => value.match(/[\u0600-\u06ff]+/g) ?? [];
    for (const { title, lecturer } of LECTURES) {
      expect(arabic(tidyCaption(title))).toEqual(arabic(title));
      expect(arabic(tidyCaption(lecturer))).toEqual(arabic(lecturer));
      expect(tidyCaption(title)).not.toBe("");
    }
  });
});
