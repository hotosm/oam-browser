import moment from "moment";

export default function filterStart(period, now = new Date()) {
  if (period === "all") return null;
  return moment(now)
    .subtract(1, period)
    .toDate();
}
