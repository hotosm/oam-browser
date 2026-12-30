import { expect } from "chai";
import filterStart from "utils/filter-start";

describe("Imagery date filters", () => {
  it("clamps the day to the end of the previous month", () => {
    expect(filterStart("month", new Date(2025, 2, 31, 12))).to.eql(
      new Date(2025, 1, 28, 12)
    );
    expect(filterStart("month", new Date(2024, 2, 31, 12))).to.eql(
      new Date(2024, 1, 29, 12)
    );
  });

  it("keeps the yearly cutoff in February on leap day", () => {
    expect(filterStart("year", new Date(2024, 1, 29))).to.eql(
      new Date(2023, 1, 28)
    );
  });

  it("subtracts seven days for a week and leaves all dates unrestricted", () => {
    expect(filterStart("week", new Date(2025, 2, 3))).to.eql(
      new Date(2025, 1, 24)
    );
    expect(filterStart("all")).to.equal(null);
  });
});
