const monthNames = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

function getMonthName(month) {
	if (!Number.isInteger(month) || month < 1 || month > monthNames.length) {
		return "Invalid Month";
	}

	return monthNames[month - 1];
}

module.exports = getMonthName;
